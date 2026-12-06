export type SupportedLang = 'ru' | 'en';
export type VoiceoverMode = 'reel' | 'chapter';

export interface NarrationChapter {
  text: string;
  style: string;
}

export const NARRATION_SCRIPTS: Record<SupportedLang, NarrationChapter[]> = {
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

export const REEL_SCRIPTS: Record<SupportedLang, NarrationChapter> = {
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

export type QueryValidationResult =
  | {
      ok: true;
      lang: SupportedLang;
      mode: VoiceoverMode;
      chapter: number;
    }
  | {
      ok: false;
      error: string;
    };

export function validateVoiceoverQuery(params: {
  lang?: unknown;
  mode?: unknown;
  chapter?: unknown;
}): QueryValidationResult {
  let lang: SupportedLang = 'ru';
  if (params.lang !== undefined && params.lang !== '') {
    if (params.lang !== 'ru' && params.lang !== 'en') {
      return { ok: false, error: 'Unsupported lang parameter. Expected "ru" or "en".' };
    }
    lang = params.lang;
  }

  let mode: VoiceoverMode = 'chapter';
  if (params.mode !== undefined && params.mode !== '') {
    if (params.mode !== 'reel' && params.mode !== 'chapter') {
      return { ok: false, error: 'Unsupported mode parameter. Expected "reel" or "chapter".' };
    }
    mode = params.mode;
  }

  let chapter = 0;
  if (mode === 'chapter' && params.chapter !== undefined && params.chapter !== '') {
    const parsed = Number(params.chapter);
    if (
      !Number.isInteger(parsed) ||
      parsed < 0 ||
      parsed >= NARRATION_SCRIPTS[lang].length
    ) {
      return { ok: false, error: 'Invalid chapter index.' };
    }
    chapter = parsed;
  }

  return { ok: true, lang, mode, chapter };
}

/**
 * Strips trailing non-audio RIFF chunks (such as C2PA manifests) so strict
 * browser audio decoders on iOS/iPadOS/Android parse the PCM WAV cleanly.
 */
export function normalizeWavBuffer(rawBuf: Buffer): Buffer {
  if (rawBuf.length > 44 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF') {
    let offset = 12;
    let dataStart = 44;
    let dataSize = rawBuf.length - 44;
    let foundData = false;

    while (offset + 8 <= rawBuf.length) {
      const id = rawBuf.subarray(offset, offset + 4).toString('ascii');
      const size = rawBuf.readUInt32LE(offset + 4);
      if (id === 'data') {
        dataStart = offset + 8;
        dataSize = Math.min(size, rawBuf.length - dataStart);
        foundData = true;
        break;
      }
      offset += 8 + size + (size % 2);
    }

    if (foundData && (dataStart !== 44 || dataStart + dataSize < rawBuf.length)) {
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

export type ByteRangeParseResult =
  | { kind: 'full' }
  | { kind: 'partial'; start: number; end: number }
  | { kind: 'invalid' };

export function parseByteRange(
  rangeHeader: string | undefined,
  totalLength: number,
): ByteRangeParseResult {
  if (!rangeHeader) return { kind: 'full' };
  if (totalLength <= 0) return { kind: 'invalid' };

  const trimmed = rangeHeader.trim();
  const match = /^bytes=(\d*)-(\d*)$/.exec(trimmed);
  if (!match || (!match[1] && !match[2])) {
    return { kind: 'invalid' };
  }

  let start: number;
  let end: number;

  if (!match[1] && match[2]) {
    // Suffix byte-range: bytes=-N
    const suffixLength = Number.parseInt(match[2], 10);
    if (Number.isNaN(suffixLength) || suffixLength <= 0) {
      return { kind: 'invalid' };
    }
    start = Math.max(0, totalLength - suffixLength);
    end = totalLength - 1;
  } else {
    start = Number.parseInt(match[1], 10);
    end = match[2]
      ? Math.min(Number.parseInt(match[2], 10), totalLength - 1)
      : totalLength - 1;
  }

  if (
    Number.isNaN(start) ||
    Number.isNaN(end) ||
    start < 0 ||
    start >= totalLength ||
    start > end
  ) {
    return { kind: 'invalid' };
  }

  return { kind: 'partial', start, end };
}

export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number,
  ) {}

  check(key: string, nowMs = Date.now()): {
    allowed: boolean;
    remaining: number;
    retryAfterSec: number;
  } {
    const cutoff = nowMs - this.windowMs;
    const timestamps = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);

    if (timestamps.length >= this.maxRequests) {
      const oldest = timestamps[0] ?? nowMs;
      const retryAfterMs = Math.max(1000, oldest + this.windowMs - nowMs);
      this.hits.set(key, timestamps);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSec: Math.ceil(retryAfterMs / 1000),
      };
    }

    timestamps.push(nowMs);
    this.hits.set(key, timestamps);

    // Prevent unbounded IP map growth
    if (this.hits.size > 1000) {
      const firstKey = this.hits.keys().next().value;
      if (firstKey !== undefined) {
        this.hits.delete(firstKey);
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - timestamps.length),
      retryAfterSec: 0,
    };
  }
}

export class BoundedBufferCache {
  private readonly store = new Map<string, Buffer>();

  constructor(private readonly maxEntries = 24) {}

  get(key: string): Buffer | undefined {
    const val = this.store.get(key);
    if (val) {
      this.store.delete(key);
      this.store.set(key, val);
    }
    return val;
  }

  set(key: string, value: Buffer): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxEntries) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, value);
  }

  has(key: string): boolean {
    return this.store.has(key);
  }

  get size(): number {
    return this.store.size;
  }
}
