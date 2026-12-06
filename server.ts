import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface NarrationChapter {
  text: string;
  style: string;
}

const NARRATION_SCRIPTS: Record<'ru' | 'en', NarrationChapter[]> = {
  ru: [
    {
      text: 'Привет! <breath> Меня зовут Айда́на Ниязали́ева — я AI-специалист и фронтенд-разработчик. Мне по-настоящему нравится соединять искусственный интеллект, чистый код и живой креатив, чтобы превращать сложные идеи в понятные и полезные цифровые решения.',
      style:
        'Warm, genuine, smiling young Russian woman speaking naturally like in a friendly coffee-chat introduction. Rich conversational intonation with gentle rise on greeting and warm emphasis. Pronounce "Айда́на" clearly with stress on "да" (Ay-DAH-na) and "Ниязали́ева" with stress on "ли".',
    },
    {
      text: 'За моими плечами — лингвистическое образование в Бишкеке, <breath> подготовка во фронтенде в KSSDA, специализация по ИИ в OrleTECH и свежая практика Cheksiz AI две тысячи двадцать шестого года. С помощью Deep Research я не просто собираю ссылки, а перепроверяю факты и раскладываю всё по полочкам.',
      style:
        'Thoughtful, curious, articulate Russian female storyteller with shifting reflective cadence. Slightly lower calm tone on academic background, brighter inquisitive lift on Deep Research.',
    },
    {
      text: 'Когда дело доходит до документов, я включаю внимательный AI-аудит. <breath> Договоры, технические задания, регламенты и сметы — нахожу скрытые противоречия в сроках, ролях и расчётах ещё до того, как команда запустит проект.',
      style:
        'Focused, composed, analytical Russian woman speaking with crisp precision and deliberate micro-pauses between key document items, conveying reliability and sharp attention to detail.',
    },
    {
      text: 'А чтобы команда не тратила время на рутину, я проектирую авторские AI-скиллы и «Мозг ИИ отдела»! <breath> Задаю строгую роль, правила и структуру — и коллеги за пару секунд получают точный ответ строго по внутренним регламентам.',
      style:
        'Bright, energetic, enthusiastic Russian innovator sharing an exciting practical solution. Dynamic upward inflection and lively rhythm.',
    },
    {
      text: 'Во фронтенде я с две тысячи двадцать второго года: <breath> дорабатываю интерфейсы на HTML, CSS, JavaScript, React и Angular, делаю вёрстку адаптивной и удобной. Плюс опыт стажировки IT-специалистом в компании STA научил меня видеть систему целиком.',
      style:
        'Steady, confident, grounded Russian front-end developer tone. Smooth rhythmic flow with reassuring professional warmth.',
    },
    {
      text: 'Среди моих важных этапов — второе место на международном IT Challenge в Южной Корее и работа экспертом Digital Skills Kyrgyzstan. <breath> Я всегда открыта к сильным командам и интересным задачам — буду рада познакомиться и поработать вместе!',
      style:
        'Warm, inspired, heartfelt Russian woman closing a personal showcase. Proud yet humble on achievements, ending with a genuine, inviting smile in the voice.',
    },
  ],
  en: [
    {
      text: 'Hi there! <breath> I’m Aidana Niyazalieva, an AI Specialist and Front-end Developer. I genuinely love bringing artificial intelligence, clean code, and human creativity together to turn complex ideas into practical digital products.',
      style:
        'Warm, genuine, smiling young woman speaking naturally like a friendly personal introduction. Rich conversational melody. Pronounce "Aidana" clearly with stress on the second syllable ("eye-DAH-na") and "Niyazalieva" smoothly.',
    },
    {
      text: 'My background blends a linguistics degree <breath> with front-end training at KSSDA, AI specialization at OrleTECH, and hands-on Cheksiz AI 2026 practice. Using Deep Research, I cross-check sources and turn messy information into clear structure.',
      style:
        'Thoughtful, curious, articulate female storyteller with natural shifts in pitch — calm and grounded on education, brighter and inquisitive on Deep Research.',
    },
    {
      text: 'When working with documentation, I run careful AI audits. <breath> Contracts, technical specs, internal policies, and estimates — catching hidden conflicts in deadlines, permissions, and numbers before development even begins.',
      style:
        'Focused, sharp, analytical female specialist speaking with clear deliberate pacing and subtle emphasis on critical risk areas.',
    },
    {
      text: 'To save teams hours of repetitive work, I design custom AI Skills and Department AI Brains! <breath> By setting strict roles and grounding rules, teammates get accurate, repeatable answers from company guidelines in seconds.',
      style:
        'Bright, energetic, enthusiastic tech creator explaining an exciting workflow with lively cadence and upbeat intonation.',
    },
    {
      text: 'On the engineering side, I’ve been building and refining interfaces since 2022 <breath> with HTML, CSS, JavaScript, React, and Angular. My IT Specialist internship at STA also gave me a solid grasp of real production systems.',
      style:
        'Confident, steady, approachable software engineer voice with smooth conversational rhythm.',
    },
    {
      text: 'Along the way, I earned second place at the Global IT Challenge in South Korea and served as a Digital Skills Kyrgyzstan web expert. <breath> I’m excited for new challenges — and I’d love to bring this energy to your team!',
      style:
        'Warm, uplifting, heartfelt presenter ending on an authentic, welcoming note with a natural smile in her voice.',
    },
  ],
};

const REEL_SCRIPTS: Record<'ru' | 'en', NarrationChapter> = {
  ru: {
    text: 'Привет! <breath> Я Айда́на Ниязали́ева — AI-специалист и фронтенд-разработчик. Провожу Deep Research и AI-аудит документов: нахожу ошибки в сроках и расчётах до старта. Создаю авторские AI-скиллы, «Мозг ИИ отдела» и интерфейсы на React и Angular с две тысячи двадцать второго года. <breath> Призёр Global IT Challenge в Корее — готова к сильным проектам!',
    style:
      'Brisk, vibrant, expressive 25-second portfolio showreel voiceover by a young smiling Russian woman. Crisp energetic pace, rich vocal variety rising warmly on greeting, focused clarity on Deep Research and audit, bright enthusiasm on AI Skills and Finale. Pronounce "Айда́на" clearly with stress on "да" (Ay-DAH-na) and "Ниязали́ева" on "ли".',
  },
  en: {
    text: 'Hi! <breath> I’m Aidana Niyazalieva, an AI Specialist and Front-end Developer. I run Deep Research and AI document audits, catching contract and spec gaps early. I build custom AI Skills, Department AI Brains, and interfaces in React and Angular since 2022. <breath> Global IT Challenge silver medalist in Korea — ready to power your team!',
    style:
      'Brisk, vibrant, expressive 25-second portfolio showreel voiceover by an upbeat young woman. Crisp energetic pacing with dynamic shifts from warm welcome to sharp analytical focus and confident finale. Pronounce "Aidana" clearly with stress on the second syllable ("eye-DAH-na") and "Niyazalieva" smoothly.',
  },
};

const ttsCache = new Map<string, Buffer>();
const inFlightTts = new Map<string, Promise<Buffer>>();

async function requestTtsAudio(
  model: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts',
  script: NarrationChapter,
): Promise<Buffer> {
  const cleanText =
    model === 'gemini-3.8-flash-lite-tts'
      ? script.text.replace(/<breath>\s*/g, '')
      : script.text;

  const response = await ttsAi.models.generateContent({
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
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error('Empty audio payload returned by TTS model.');
  }
  const rawBuf = Buffer.from(base64Audio, 'base64');
  if (rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF') {
    let offset = 12;
    let dataStart = 44;
    let dataSize = rawBuf.length - 44;
    while (offset + 8 <= rawBuf.length) {
      const id = rawBuf.subarray(offset, offset + 4).toString('ascii');
      const size = rawBuf.readUInt32LE(offset + 4);
      if (id === 'data') {
        dataStart = offset + 8;
        dataSize = Math.min(size, rawBuf.length - dataStart);
        break;
      }
      offset += 8 + size + (size % 2);
    }
    if (dataStart + dataSize < rawBuf.length) {
      const cleanBuf = Buffer.alloc(44 + dataSize);
      rawBuf.copy(cleanBuf, 0, 0, 36);
      cleanBuf.writeUInt32LE(36 + dataSize, 4);
      cleanBuf.write('data', 36);
      cleanBuf.writeUInt32LE(dataSize, 40);
      rawBuf.copy(cleanBuf, 44, dataStart, dataStart + dataSize);
      return cleanBuf;
    }
  }
  return rawBuf;
}

async function generateChapterWav(
  lang: 'ru' | 'en',
  chapterIdx: number,
): Promise<Buffer> {
  const key = `${lang}:${chapterIdx}`;
  const cached = ttsCache.get(key);
  if (cached) return cached;

  const existingPromise = inFlightTts.get(key);
  if (existingPromise) return existingPromise;

  const script = NARRATION_SCRIPTS[lang][chapterIdx];
  const promise = (async () => {
    let wavBuffer: Buffer;
    try {
      wavBuffer = await requestTtsAudio('gemini-3.8-flash-tts', script);
    } catch (primaryErr) {
      console.warn(
        'Primary gemini-3.8-flash-tts failed, falling back to lite:',
        primaryErr instanceof Error ? primaryErr.message : primaryErr,
      );
      wavBuffer = await requestTtsAudio('gemini-3.8-flash-lite-tts', script);
    }

    ttsCache.set(key, wavBuffer);
    return wavBuffer;
  })();

  inFlightTts.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightTts.delete(key);
  }
}

async function generateReelWav(lang: 'ru' | 'en'): Promise<Buffer> {
  const key = `reel:${lang}`;
  const cached = ttsCache.get(key);
  if (cached) return cached;

  const existingPromise = inFlightTts.get(key);
  if (existingPromise) return existingPromise;

  const script = REEL_SCRIPTS[lang];
  const promise = (async () => {
    let wavBuffer: Buffer;
    try {
      wavBuffer = await requestTtsAudio('gemini-3.8-flash-tts', script);
    } catch (primaryErr) {
      console.warn(
        'Primary gemini-3.8-flash-tts reel failed, falling back to lite:',
        primaryErr instanceof Error ? primaryErr.message : primaryErr,
      );
      wavBuffer = await requestTtsAudio('gemini-3.8-flash-lite-tts', script);
    }

    ttsCache.set(key, wavBuffer);
    return wavBuffer;
  })();

  inFlightTts.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightTts.delete(key);
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  const sendWavWithRange = (
    req: express.Request,
    res: express.Response,
    wavBuffer: Buffer,
  ) => {
    const totalLength = wavBuffer.length;
    const rangeHeader = req.headers.range;

    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=86400');

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (!match) {
        res.status(416).setHeader('Content-Range', `bytes */${totalLength}`).end();
        return;
      }
      const start = match[1] ? Number.parseInt(match[1], 10) : 0;
      const end = match[2]
        ? Math.min(Number.parseInt(match[2], 10), totalLength - 1)
        : totalLength - 1;

      if (
        Number.isNaN(start) ||
        Number.isNaN(end) ||
        start < 0 ||
        start >= totalLength ||
        start > end
      ) {
        res.status(416).setHeader('Content-Range', `bytes */${totalLength}`).end();
        return;
      }

      const chunk = wavBuffer.subarray(start, end + 1);
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${totalLength}`);
      res.setHeader('Content-Length', String(chunk.length));
      res.send(chunk);
      return;
    }

    res.setHeader('Content-Length', String(totalLength));
    res.send(wavBuffer);
  };

  app.get('/audio/:file', (req, res) => {
    const fileName = path.basename(req.params.file || '');
    if (!/^showreel-(ru|en)\.wav$/.test(fileName)) {
      res.status(404).end();
      return;
    }

    const candidates = [
      path.resolve(__dirname, 'public', 'audio', fileName),
      path.resolve(__dirname, 'dist', 'audio', fileName),
    ];
    const foundPath = candidates.find((p) => fs.existsSync(p));
    if (!foundPath) {
      res.status(404).end();
      return;
    }

    const wavBuffer = fs.readFileSync(foundPath);
    sendWavWithRange(req, res, wavBuffer);
  });

  app.get('/api/voiceover', async (req, res) => {
    const langParam = req.query.lang === 'en' ? 'en' : 'ru';
    const modeParam = req.query.mode === 'reel' ? 'reel' : 'chapter';
    const chapterParam = Number.parseInt(String(req.query.chapter ?? '0'), 10);

    if (
      modeParam === 'chapter' &&
      (Number.isNaN(chapterParam) ||
        chapterParam < 0 ||
        chapterParam >= NARRATION_SCRIPTS[langParam].length)
    ) {
      res.status(400).json({ error: 'Invalid chapter index.' });
      return;
    }

    // Serve pre-generated static reel file if available for instant zero-latency playback
    if (modeParam === 'reel') {
      const staticCandidates = [
        path.resolve(__dirname, 'public', 'audio', `showreel-${langParam}.wav`),
        path.resolve(__dirname, 'dist', 'audio', `showreel-${langParam}.wav`),
      ];
      const staticPath = staticCandidates.find((p) => fs.existsSync(p));
      if (staticPath) {
        sendWavWithRange(req, res, fs.readFileSync(staticPath));
        return;
      }
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    try {
      const wavBuffer =
        modeParam === 'reel'
          ? await generateReelWav(langParam)
          : await generateChapterWav(langParam, chapterParam);
      sendWavWithRange(req, res, wavBuffer);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate voiceover.';
      console.error('TTS error:', message);
      res.status(502).json({ error: message });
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
    console.log(`Server listening on http://0.0.0.0:${port}`);
    if (process.env.GEMINI_API_KEY) {
      void generateReelWav('ru').catch(() => undefined);
      void generateReelWav('en').catch(() => undefined);
    }
  });
}

void startServer();
