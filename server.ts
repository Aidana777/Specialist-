import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  BoundedBufferCache,
  NARRATION_SCRIPTS,
  NarrationChapter,
  REEL_SCRIPTS,
  SlidingWindowRateLimiter,
  SupportedLang,
  normalizeWavBuffer,
  parseByteRange,
  validateVoiceoverQuery,
} from './serverUtils.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TTS_TIMEOUT_MS = 15_000;
const MAX_CONCURRENT_TTS = 3;

let activeTtsRequests = 0;
const ttsCache = new BoundedBufferCache(24);
const inFlightTts = new Map<string, Promise<Buffer>>();
const apiRateLimiter = new SlidingWindowRateLimiter(20, 60_000);

function logServerEvent(
  level: 'info' | 'warn' | 'error',
  event: string,
  meta: Record<string, string | number | boolean> = {},
): void {
  const payload = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    event,
    ...meta,
  });
  if (level === 'error') {
    console.error(payload);
  } else if (level === 'warn') {
    console.warn(payload);
  } else {
    console.log(payload);
  }
}

function getTtsClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
      timeout: TTS_TIMEOUT_MS,
    },
  });
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error(`${label} timed out after ${ms}ms`));
        }, ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function requestTtsAudio(
  model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts',
  script: NarrationChapter,
): Promise<Buffer> {
  const cleanText =
    model === 'gemini-3.8-flash-lite-tts'
      ? script.text.replace(/<breath>\s*/g, '')
      : script.text;

  const ttsAi = getTtsClient();
  const response = await withTimeout(
    ttsAi.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: cleanText,
              speechMetadata: {
                style: script.style,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    }),
    TTS_TIMEOUT_MS,
    `TTS (${model})`,
  );

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error('Empty audio payload returned by TTS model.');
  }
  return normalizeWavBuffer(Buffer.from(base64Audio, 'base64'));
}

async function runSingleFlightTts(
  key: string,
  script: NarrationChapter,
): Promise<Buffer> {
  const cached = ttsCache.get(key);
  if (cached) return cached;

  const existingPromise = inFlightTts.get(key);
  if (existingPromise) return existingPromise;

  if (activeTtsRequests >= MAX_CONCURRENT_TTS) {
    const busyErr = new Error('Voiceover generator is busy. Please retry shortly.');
    (busyErr as Error & { statusCode?: number }).statusCode = 503;
    throw busyErr;
  }

  const promise = (async () => {
    activeTtsRequests += 1;
    try {
      let wavBuffer: Buffer;
      try {
        wavBuffer = await requestTtsAudio('gemini-3.8-flash-tts', script);
      } catch (primaryErr) {
        logServerEvent('warn', 'tts_primary_fallback', {
          key,
          reason: primaryErr instanceof Error ? primaryErr.message : 'unknown',
        });
        wavBuffer = await requestTtsAudio('gemini-3.8-flash-lite-tts', script);
      }

      ttsCache.set(key, wavBuffer);
      return wavBuffer;
    } finally {
      activeTtsRequests = Math.max(0, activeTtsRequests - 1);
    }
  })();

  inFlightTts.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightTts.delete(key);
  }
}

function generateChapterWav(lang: SupportedLang, chapterIdx: number): Promise<Buffer> {
  return runSingleFlightTts(`${lang}:${chapterIdx}`, NARRATION_SCRIPTS[lang][chapterIdx]);
}

function generateReelWav(lang: SupportedLang): Promise<Buffer> {
  return runSingleFlightTts(`reel:${lang}`, REEL_SCRIPTS[lang]);
}

function resolveStaticShowreelPath(fileName: string): string | null {
  const safeName = path.basename(fileName);
  if (!/^showreel-(ru|en)\.wav$/.test(safeName)) {
    return null;
  }

  const bases = [
    path.resolve(__dirname, 'public', 'audio'),
    path.resolve(__dirname, 'dist', 'audio'),
  ];

  for (const baseDir of bases) {
    const resolved = path.resolve(baseDir, safeName);
    if (resolved.startsWith(baseDir + path.sep) && fs.existsSync(resolved)) {
      return resolved;
    }
  }

  return null;
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  const port = Number(process.env.PORT) || 3000;

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const sendWavWithRange = (
    req: express.Request,
    res: express.Response,
    wavBuffer: Buffer,
  ) => {
    const totalLength = wavBuffer.length;
    const range = parseByteRange(req.headers.range, totalLength);

    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=86400');

    if (range.kind === 'invalid') {
      res.status(416).setHeader('Content-Range', `bytes */${totalLength}`).end();
      return;
    }

    if (range.kind === 'partial') {
      const chunk = wavBuffer.subarray(range.start, range.end + 1);
      res.status(206);
      res.setHeader(
        'Content-Range',
        `bytes ${range.start}-${range.end}/${totalLength}`,
      );
      res.setHeader('Content-Length', String(chunk.length));
      res.send(chunk);
      return;
    }

    res.setHeader('Content-Length', String(totalLength));
    res.send(wavBuffer);
  };

  app.get('/audio/:file', (req, res) => {
    const foundPath = resolveStaticShowreelPath(req.params.file || '');
    if (!foundPath) {
      res.status(404).end();
      return;
    }

    const wavBuffer = fs.readFileSync(foundPath);
    sendWavWithRange(req, res, wavBuffer);
  });

  app.get('/api/voiceover', async (req, res) => {
    const clientIp = getClientIp(req);
    const rate = apiRateLimiter.check(clientIp);
    res.setHeader('X-RateLimit-Remaining', String(rate.remaining));

    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.setHeader('Cache-Control', 'no-store');
      logServerEvent('warn', 'voiceover_rate_limited', { clientIp });
      res.status(429).json({ error: 'Too many voiceover requests. Please try again later.' });
      return;
    }

    const validation = validateVoiceoverQuery({
      lang: req.query.lang,
      mode: req.query.mode,
      chapter: req.query.chapter,
    });

    if (!validation.ok) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(400).json({ error: validation.error });
      return;
    }

    const { lang, mode, chapter } = validation;

    // Serve pre-generated static reel file if available for instant zero-latency playback
    if (mode === 'reel') {
      const staticPath = resolveStaticShowreelPath(`showreel-${lang}.wav`);
      if (staticPath) {
        sendWavWithRange(req, res, fs.readFileSync(staticPath));
        return;
      }
    }

    if (!process.env.GEMINI_API_KEY) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(503).json({
        error: 'Voiceover generation is unavailable because GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    try {
      const wavBuffer =
        mode === 'reel'
          ? await generateReelWav(lang)
          : await generateChapterWav(lang, chapter);
      sendWavWithRange(req, res, wavBuffer);
    } catch (err) {
      const statusCode =
        err instanceof Error && 'statusCode' in err
          ? Number((err as Error & { statusCode?: number }).statusCode) || 502
          : err instanceof Error && err.message.includes('timed out')
            ? 504
            : 502;
      const message =
        err instanceof Error ? err.message : 'Failed to generate voiceover.';
      if (statusCode === 503) {
        res.setHeader('Retry-After', '5');
      }
      res.setHeader('Cache-Control', 'no-store');
      logServerEvent('error', 'voiceover_generation_failed', {
        statusCode,
        lang,
        mode,
        error: message,
      });
      res.status(statusCode).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    logServerEvent('info', 'server_started', { port });
  });
}

void startServer();
