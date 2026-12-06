import { Language } from '../data/portfolioData';

// 1-sample silent PCM WAV (44 bytes) used to activate iOS media playback session
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let audioCtx: AudioContext | null = null;
let gainNode: GainNode | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let silentAudioEl: HTMLAudioElement | null = null;

const rawBufferCache = new Map<Language, ArrayBuffer>();
const rawInFlight = new Map<Language, Promise<ArrayBuffer>>();
const decodedBufferCache = new Map<Language, AudioBuffer>();

let playingState = false;
let currentPlayingLang: Language | null = null;
let startCtxTime = 0;
let startOffsetSec = 0;
let playSequenceToken = 0;

export function getReelAudioUrl(lang: Language): string {
  return `/api/voiceover?lang=${encodeURIComponent(lang)}&mode=reel`;
}

function getAudioContextConstructor(): typeof AudioContext | undefined {
  if (typeof window === 'undefined') return undefined;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  );
}

function ensureAudioContext(): AudioContext | null {
  const Ctor = getAudioContextConstructor();
  if (!Ctor) return null;

  if (!audioCtx) {
    audioCtx = new Ctor();
    gainNode = audioCtx.createGain();
    gainNode.gain.value = 1;
    gainNode.connect(audioCtx.destination);
  }

  try {
    const nav = navigator as unknown as {
      audioSession?: { type: string };
    };
    if (nav.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // Ignore on browsers without navigator.audioSession
  }

  return audioCtx;
}

/**
 * Unlocks Web Audio & iOS media audio session SYNCHRONOUSLY inside a user tap/click.
 * Must be called directly in an event handler before any `await`.
 */
export function unlockAudioOnGestureSync(): boolean {
  const ctx = ensureAudioContext();
  if (!ctx) return false;

  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
    const tinyBuffer = ctx.createBuffer(1, 1, 22050);
    const tinySrc = ctx.createBufferSource();
    tinySrc.buffer = tinyBuffer;
    tinySrc.connect(ctx.destination);
    tinySrc.start(0);
  } catch {
    // Ignore unlock error
  }

  // Ping silent <audio playsinline> so iOS routes Web Audio through Media channel
  try {
    if (!silentAudioEl && typeof document !== 'undefined') {
      silentAudioEl = document.createElement('audio');
      silentAudioEl.setAttribute('playsinline', '');
      silentAudioEl.setAttribute('webkit-playsinline', '');
      silentAudioEl.preload = 'auto';
      silentAudioEl.src = SILENT_WAV_DATA_URI;
      silentAudioEl.volume = 0.01;
    }
    if (silentAudioEl) {
      silentAudioEl.currentTime = 0;
      void silentAudioEl.play().catch(() => undefined);
    }
  } catch {
    // Ignore if silent ping unavailable
  }

  return ctx.state === 'running';
}

export async function fetchReelArrayBuffer(lang: Language): Promise<ArrayBuffer> {
  const cached = rawBufferCache.get(lang);
  if (cached) return cached;

  const existing = rawInFlight.get(lang);
  if (existing) return existing;

  const promise = (async () => {
    const res = await fetch(getReelAudioUrl(lang), {
      credentials: 'same-origin',
    });
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const data = (await res.json()) as { error?: string };
        if (data.error) msg = data.error;
      } catch {
        // Keep HTTP status
      }
      throw new Error(msg);
    }
    const buf = await res.arrayBuffer();
    rawBufferCache.set(lang, buf);
    return buf;
  })();

  rawInFlight.set(lang, promise);
  try {
    return await promise;
  } finally {
    rawInFlight.delete(lang);
  }
}

async function getDecodedReelBuffer(lang: Language): Promise<AudioBuffer> {
  const cached = decodedBufferCache.get(lang);
  if (cached) return cached;

  const raw = await fetchReelArrayBuffer(lang);
  const ctx = ensureAudioContext();
  if (!ctx) {
    throw new Error('Web Audio API is not supported in this browser.');
  }

  // Clone buffer with .slice(0) because decodeAudioData detaches the input ArrayBuffer
  const decoded = await ctx.decodeAudioData(raw.slice(0));
  decodedBufferCache.set(lang, decoded);
  return decoded;
}

function stopActiveSourceNode(): void {
  if (activeSource) {
    try {
      activeSource.onended = null;
      activeSource.stop();
      activeSource.disconnect();
    } catch {
      // Source may already be stopped
    }
    activeSource = null;
  }
  playingState = false;
}

export interface ReelPlayCallbacks {
  onLoadingChange?: (loading: boolean) => void;
  onStarted?: (durationSec: number) => void;
  onAutoplayBlocked?: () => void;
  onError?: (message: string) => void;
}

export async function playReelAudio(
  lang: Language,
  offsetSeconds: number,
  callbacks: ReelPlayCallbacks = {},
): Promise<void> {
  const token = ++playSequenceToken;

  // Run synchronous unlock FIRST in the caller's gesture stack
  unlockAudioOnGestureSync();

  const alreadyDecoded = decodedBufferCache.has(lang);
  if (!alreadyDecoded) {
    callbacks.onLoadingChange?.(true);
  }

  try {
    const buffer = await getDecodedReelBuffer(lang);
    if (token !== playSequenceToken) return;

    const ctx = ensureAudioContext();
    if (!ctx || !gainNode) {
      throw new Error('AudioContext unavailable');
    }

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Check ctx.state right below
      }
    }

    if (token !== playSequenceToken) return;

    if (ctx.state !== 'running') {
      callbacks.onLoadingChange?.(false);
      callbacks.onAutoplayBlocked?.();
      return;
    }

    stopActiveSourceNode();

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = 0;
    source.loopEnd = buffer.duration;
    source.connect(gainNode);

    const safeOffset =
      buffer.duration > 0
        ? ((offsetSeconds % buffer.duration) + buffer.duration) %
          buffer.duration
        : 0;

    source.start(0, safeOffset);

    activeSource = source;
    playingState = true;
    currentPlayingLang = lang;
    startCtxTime = ctx.currentTime;
    startOffsetSec = safeOffset;

    callbacks.onLoadingChange?.(false);
    callbacks.onStarted?.(buffer.duration);
  } catch (err) {
    if (token !== playSequenceToken) return;
    const message =
      err instanceof Error ? err.message : 'Failed to load voiceover.';
    callbacks.onLoadingChange?.(false);
    callbacks.onError?.(message);
  }
}

export function pauseReelAudio(): void {
  playSequenceToken += 1;
  stopActiveSourceNode();
}

export function stopAndResetReelAudio(): void {
  playSequenceToken += 1;
  stopActiveSourceNode();
  currentPlayingLang = null;
  startOffsetSec = 0;
}

export function getActiveReelAudioTime(lang: Language): {
  playing: boolean;
  currentTime: number;
  duration: number;
} | null {
  if (!playingState || currentPlayingLang !== lang || !audioCtx) {
    return null;
  }
  const buffer = decodedBufferCache.get(lang);
  if (!buffer || buffer.duration <= 0) return null;
  if (audioCtx.state !== 'running') return null;

  const elapsed = Math.max(0, audioCtx.currentTime - startCtxTime);
  const currentTime = (startOffsetSec + elapsed) % buffer.duration;
  return {
    playing: true,
    currentTime,
    duration: buffer.duration,
  };
}

export function getCachedReelDuration(lang: Language): number | null {
  return decodedBufferCache.get(lang)?.duration ?? null;
}

export function preloadReelAudio(lang: Language): void {
  if (typeof window === 'undefined') return;
  void fetchReelArrayBuffer(lang).catch(() => undefined);
}
