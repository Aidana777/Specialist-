import { Language } from '../data/portfolioData';

export interface ReelPlayCallbacks {
  onLoadingChange?: (loading: boolean) => void;
  onStarted?: (durationSec: number) => void;
  onAutoplayBlocked?: () => void;
  onError?: (message: string) => void;
}

let reelAudioEl: HTMLAudioElement | null = null;
let currentLang: Language = 'ru';
let usingFallbackApi = false;
let activeCallbacks: ReelPlayCallbacks = {};
let playIntentActive = false;
let pendingSeekSec: number | null = null;
let playSeqId = 0;

export function getStaticReelAudioUrl(lang: Language): string {
  return `/audio/showreel-${lang}.wav`;
}

export function getApiReelAudioUrl(lang: Language): string {
  return `/api/voiceover?lang=${encodeURIComponent(lang)}&mode=reel`;
}

function activateMediaAudioSession(): void {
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
}

function getSafeTargetTime(audio: HTMLAudioElement, sec: number): number {
  const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
  if (dur <= 0) return Math.max(0, sec);
  return ((sec % dur) + dur) % dur;
}

function ensureAudioElement(): HTMLAudioElement | null {
  if (typeof document === 'undefined') return null;
  if (reelAudioEl) return reelAudioEl;

  const audio = document.createElement('audio');
  audio.setAttribute('playsinline', '');
  audio.setAttribute('webkit-playsinline', '');
  audio.preload = 'auto';
  audio.loop = true;
  audio.muted = false;
  audio.volume = 1;

  audio.addEventListener('loadedmetadata', () => {
    if (pendingSeekSec !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
      try {
        audio.currentTime = getSafeTargetTime(audio, pendingSeekSec);
      } catch {
        // Ignore seek errors before full buffer
      }
      pendingSeekSec = null;
    }
    if (playIntentActive && !audio.paused && Number.isFinite(audio.duration) && audio.duration > 1) {
      activeCallbacks.onLoadingChange?.(false);
      activeCallbacks.onStarted?.(audio.duration);
    }
  });

  audio.addEventListener('playing', () => {
    if (!playIntentActive) return;
    activeCallbacks.onLoadingChange?.(false);
    const dur =
      Number.isFinite(audio.duration) && audio.duration > 1 ? audio.duration : 22;
    activeCallbacks.onStarted?.(dur);
  });

  audio.addEventListener('canplay', () => {
    if (playIntentActive && audio.paused) {
      activeCallbacks.onLoadingChange?.(false);
    }
  });

  audio.addEventListener('error', () => {
    if (!usingFallbackApi) {
      usingFallbackApi = true;
      const fallbackUrl = getApiReelAudioUrl(currentLang);
      audio.setAttribute('data-reel-src', fallbackUrl);
      audio.src = fallbackUrl;
      audio.load();
      if (playIntentActive) {
        void audio.play().catch((err: unknown) => {
          const name = err instanceof Error ? err.name : '';
          if (name === 'NotAllowedError') {
            activeCallbacks.onLoadingChange?.(false);
            activeCallbacks.onAutoplayBlocked?.();
          } else if (name !== 'AbortError') {
            activeCallbacks.onLoadingChange?.(false);
            activeCallbacks.onError?.(
              err instanceof Error ? err.message : 'Failed to load voiceover.',
            );
          }
        });
      }
      return;
    }

    if (playIntentActive) {
      activeCallbacks.onLoadingChange?.(false);
      activeCallbacks.onError?.('Unable to play audio stream.');
    }
  });

  // Keep element anchored in the live DOM so mobile/desktop Safari never suspends it
  audio.style.position = 'fixed';
  audio.style.width = '1px';
  audio.style.height = '1px';
  audio.style.opacity = '0';
  audio.style.pointerEvents = 'none';
  audio.setAttribute('aria-hidden', 'true');
  document.body?.appendChild(audio);

  reelAudioEl = audio;
  return audio;
}

export function isReelAudioActive(lang: Language): boolean {
  return Boolean(
    reelAudioEl &&
      currentLang === lang &&
      playIntentActive &&
      !reelAudioEl.paused,
  );
}

/**
 * Starts or seeks the HTMLAudioElement SYNCHRONOUSLY inside a user click/tap.
 * Using a real <audio> element guarantees iOS/iPadOS plays voice on the Media channel
 * even when the hardware silent switch is enabled, and avoids AudioContext unlock timing failures.
 */
export function startReelAudioSync(
  lang: Language,
  offsetSeconds = 0,
  callbacks?: ReelPlayCallbacks,
): void {
  if (callbacks) {
    activeCallbacks = callbacks;
  }

  const audio = ensureAudioElement();
  if (!audio) return;

  activateMediaAudioSession();

  const langChanged = currentLang !== lang;
  const targetPath = usingFallbackApi
    ? getApiReelAudioUrl(lang)
    : getStaticReelAudioUrl(lang);
  const currentAttr = audio.getAttribute('data-reel-src');
  const needsNewSrc = langChanged || currentAttr !== targetPath;

  // If gesture-initiated play() is already running on this exact track without an explicit seek, preserve it
  if (!needsNewSrc && playIntentActive && !audio.paused && offsetSeconds <= 0.05) {
    const dur =
      Number.isFinite(audio.duration) && audio.duration > 1 ? audio.duration : 22;
    if (audio.readyState >= 2) {
      activeCallbacks.onLoadingChange?.(false);
      activeCallbacks.onStarted?.(dur);
    }
    return;
  }

  const seq = ++playSeqId;
  playIntentActive = true;
  currentLang = lang;

  if (needsNewSrc) {
    usingFallbackApi = false;
    const staticUrl = getStaticReelAudioUrl(lang);
    audio.setAttribute('data-reel-src', staticUrl);
    audio.src = staticUrl;
    audio.load();
    pendingSeekSec = offsetSeconds > 0.05 ? offsetSeconds : null;
  } else if (Number.isFinite(audio.duration) && audio.duration > 1) {
    const targetTime = getSafeTargetTime(audio, offsetSeconds);
    if (Math.abs(audio.currentTime - targetTime) > 0.25) {
      try {
        audio.currentTime = targetTime;
      } catch {
        pendingSeekSec = targetTime;
      }
    }
  } else {
    pendingSeekSec = offsetSeconds > 0.05 ? offsetSeconds : null;
  }

  audio.muted = false;
  audio.volume = 1;
  audio.loop = true;

  if (audio.readyState < 2) {
    activeCallbacks.onLoadingChange?.(true);
  }

  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        if (seq !== playSeqId || !playIntentActive) return;
        activeCallbacks.onLoadingChange?.(false);
        const dur =
          Number.isFinite(audio.duration) && audio.duration > 1 ? audio.duration : 22;
        activeCallbacks.onStarted?.(dur);
      })
      .catch((err: unknown) => {
        if (seq !== playSeqId || !playIntentActive) return;
        const name = err instanceof Error ? err.name : '';
        if (name === 'AbortError') return;
        activeCallbacks.onLoadingChange?.(false);
        if (name === 'NotAllowedError') {
          activeCallbacks.onAutoplayBlocked?.();
        } else {
          activeCallbacks.onError?.(
            err instanceof Error ? err.message : 'Unable to start voiceover.',
          );
        }
      });
  } else if (!audio.paused) {
    activeCallbacks.onLoadingChange?.(false);
    const dur =
      Number.isFinite(audio.duration) && audio.duration > 1 ? audio.duration : 22;
    activeCallbacks.onStarted?.(dur);
  }
}

export function attachReelAudioCallbacks(callbacks: ReelPlayCallbacks): void {
  activeCallbacks = callbacks;
  const audio = reelAudioEl;
  if (!audio) return;

  if (playIntentActive && !audio.paused && audio.readyState >= 1) {
    const dur =
      Number.isFinite(audio.duration) && audio.duration > 1 ? audio.duration : 22;
    activeCallbacks.onLoadingChange?.(false);
    activeCallbacks.onStarted?.(dur);
  }
}

export function pauseReelAudio(): void {
  playSeqId += 1;
  playIntentActive = false;
  if (reelAudioEl && !reelAudioEl.paused) {
    reelAudioEl.pause();
  }
}

export function stopAndResetReelAudio(): void {
  playSeqId += 1;
  playIntentActive = false;
  pendingSeekSec = null;
  if (reelAudioEl) {
    try {
      reelAudioEl.pause();
      if (reelAudioEl.readyState >= 1) {
        reelAudioEl.currentTime = 0;
      }
    } catch {
      // Ignore reset errors
    }
  }
}

export function getActiveReelAudioTime(lang: Language): {
  playing: boolean;
  currentTime: number;
  duration: number;
} | null {
  if (!reelAudioEl || currentLang !== lang || !playIntentActive) {
    return null;
  }
  if (reelAudioEl.paused || reelAudioEl.readyState < 1) {
    return null;
  }
  const duration = reelAudioEl.duration;
  if (!Number.isFinite(duration) || duration <= 1) {
    return null;
  }
  return {
    playing: true,
    currentTime: reelAudioEl.currentTime % duration,
    duration,
  };
}

export function getCachedReelDuration(lang: Language): number | null {
  if (!reelAudioEl || currentLang !== lang) return null;
  const dur = reelAudioEl.duration;
  return Number.isFinite(dur) && dur > 1 ? dur : null;
}

export function preloadReelAudio(lang: Language): void {
  if (typeof window === 'undefined') return;
  const audio = ensureAudioElement();
  if (!audio) return;

  if (!audio.getAttribute('data-reel-src') || currentLang !== lang) {
    currentLang = lang;
    usingFallbackApi = false;
    const url = getStaticReelAudioUrl(lang);
    audio.setAttribute('data-reel-src', url);
    audio.src = url;
    audio.load();
  }
}
