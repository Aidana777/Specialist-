import { GoogleGenAI } from '@google/genai';
import {
  BoundedBufferCache,
  NARRATION_SCRIPTS,
  REEL_SCRIPTS,
  SlidingWindowRateLimiter,
  normalizeWavBuffer,
  validateVoiceoverQuery,
} from '../../serverUtils.ts';

const TTS_TIMEOUT_MS = 15_000;
const rateLimiter = new SlidingWindowRateLimiter(20, 60_000);
const cache = new BoundedBufferCache(12);

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed.' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }

  const clientIp =
    req.headers.get('x-nf-client-connection-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    'unknown';
  const rate = rateLimiter.check(clientIp);
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ error: 'Too many voiceover requests. Please try again later.' }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(rate.retryAfterSec),
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  const url = new URL(req.url);
  const validation = validateVoiceoverQuery({
    lang: url.searchParams.get('lang') ?? undefined,
    mode: url.searchParams.get('mode') ?? undefined,
    chapter: url.searchParams.get('chapter') ?? undefined,
  });

  if (!validation.ok) {
    return new Response(JSON.stringify({ error: validation.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }

  const { lang, mode, chapter } = validation;

  // Redirect reel mode to pre-built static WAV if present on CDN
  if (mode === 'reel') {
    const staticUrl = new URL(`/audio/showreel-${lang}.wav`, url.origin);
    return Response.redirect(staticUrl.toString(), 302);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: 'Voiceover generation is unavailable because GEMINI_API_KEY is not configured.',
      }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      },
    );
  }

  const key = `${lang}:${chapter}`;
  const cached = cache.get(key);
  if (cached) {
    return new Response(new Uint8Array(cached), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  try {
    const script = NARRATION_SCRIPTS[lang][chapter] ?? REEL_SCRIPTS[lang];
    const ai = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { timeout: TTS_TIMEOUT_MS },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: script.text,
              speechMetadata: { style: script.style },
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

    const cleanWav = normalizeWavBuffer(Buffer.from(base64Audio, 'base64'));
    cache.set(key, cleanWav);

    return new Response(new Uint8Array(cleanWav), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate voiceover.';
    return new Response(JSON.stringify({ error: message }), {
      status: 502,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }
}
