import {
  MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language } from '../data/portfolioData';
import {
  attachReelAudioCallbacks,
  getActiveReelAudioTime,
  getCachedReelDuration,
  isReelAudioActive,
  pauseReelAudio,
  startReelAudioSync,
  stopAndResetReelAudio,
} from '../utils/reelAudio';

interface EducationalVideoPlayerProps {
  scenes: string[];
  language: Language;
}

interface ReelBeat {
  id: number;
  startFrac: number;
  endFrac: number;
  labelRu: string;
  labelEn: string;
  headlineRu: string;
  headlineEn: string;
  sublineRu: string;
  sublineEn: string;
  captionRu: string;
  captionEn: string;
  motif: 'horizon' | 'radar' | 'scanner' | 'network' | 'viewport' | 'prism';
}

const DEFAULT_REEL_DURATION = 22;

const REEL_BEATS: ReelBeat[] = [
  {
    id: 0,
    startFrac: 0.0,
    endFrac: 0.16,
    labelRu: '01 · Интро',
    labelEn: '01 · Intro',
    headlineRu: 'АЙДАНА НИЯЗАЛИЕВА',
    headlineEn: 'AIDANA NIYAZALIEVA',
    sublineRu: 'AI Specialist · Front-end Developer',
    sublineEn: 'AI Specialist · Front-end Developer',
    captionRu:
      'Привет! Я Айдана Ниязалиева — AI-специалист и фронтенд-разработчик.',
    captionEn:
      'Hi! I’m Aidana Niyazalieva, an AI Specialist and Front-end Developer.',
    motif: 'horizon',
  },
  {
    id: 1,
    startFrac: 0.16,
    endFrac: 0.34,
    labelRu: '02 · Deep Research',
    labelEn: '02 · Deep Research',
    headlineRu: 'DEEP RESEARCH',
    headlineEn: 'DEEP RESEARCH',
    sublineRu: 'Фактчекинг · Сводные матрицы',
    sublineEn: 'Fact-Checking · Decision Matrices',
    captionRu:
      'Провожу Deep Research и AI-аудит документов: нахожу ошибки в сроках и расчётах до старта.',
    captionEn:
      'I run Deep Research and AI document audits, catching contract and spec gaps early.',
    motif: 'radar',
  },
  {
    id: 2,
    startFrac: 0.34,
    endFrac: 0.5,
    labelRu: '03 · AI-Аудит',
    labelEn: '03 · Doc Audit',
    headlineRu: 'AI-АУДИТ ДОКУМЕНТОВ',
    headlineEn: 'AI DOCUMENT AUDIT',
    sublineRu: 'Договоры · ТЗ · Регламенты · Сметы',
    sublineEn: 'Contracts · Specs · Policies · Quotes',
    captionRu:
      'Провожу Deep Research и AI-аудит документов: нахожу ошибки в сроках и расчётах до старта.',
    captionEn:
      'I run Deep Research and AI document audits, catching contract and spec gaps early.',
    motif: 'scanner',
  },
  {
    id: 3,
    startFrac: 0.5,
    endFrac: 0.68,
    labelRu: '04 · AI Skills',
    labelEn: '04 · AI Skills',
    headlineRu: 'AI SKILLS & МОЗГ ИИ ОТДЕЛА',
    headlineEn: 'CUSTOM AI SKILLS & AI BRAIN',
    sublineRu: 'Точные регламенты за секунды',
    sublineEn: 'Policy-Grounded Team Workflows',
    captionRu:
      'Создаю авторские AI-скиллы, «Мозг ИИ отдела» и интерфейсы на React и Angular с 2022 года.',
    captionEn:
      'I build custom AI Skills, Department AI Brains, and interfaces in React and Angular since 2022.',
    motif: 'network',
  },
  {
    id: 4,
    startFrac: 0.68,
    endFrac: 0.84,
    labelRu: '05 · Front-end',
    labelEn: '05 · Front-end',
    headlineRu: 'REACT · ANGULAR · ADAPTIVE UI',
    headlineEn: 'REACT · ANGULAR · ADAPTIVE UI',
    sublineRu: 'Desktop · Tablet · Mobile · STA IT',
    sublineEn: 'Desktop · Tablet · Mobile · STA IT',
    captionRu:
      'Создаю авторские AI-скиллы, «Мозг ИИ отдела» и интерфейсы на React и Angular с 2022 года.',
    captionEn:
      'I build custom AI Skills, Department AI Brains, and interfaces in React and Angular since 2022.',
    motif: 'viewport',
  },
  {
    id: 5,
    startFrac: 0.84,
    endFrac: 1.01,
    labelRu: '06 · Результат',
    labelEn: '06 · Impact',
    headlineRu: 'GLOBAL IT CHALLENGE · KOREA',
    headlineEn: 'GLOBAL IT CHALLENGE · KOREA',
    sublineRu: '2-е место · Digital Skills Kyrgyzstan',
    sublineEn: '2nd Place · Digital Skills Kyrgyzstan',
    captionRu:
      'Призёр Global IT Challenge в Корее — готова к сильным проектам!',
    captionEn:
      'Global IT Challenge silver medalist in Korea — ready to power your team!',
    motif: 'prism',
  },
];

interface FloatingParticle {
  baseX: number;
  baseY: number;
  radius: number;
  speedX: number;
  speedY: number;
  phase: number;
  color: string;
}

const PARTICLES: FloatingParticle[] = Array.from({ length: 24 }, (_, i) => ({
  baseX: ((i * 67) % 100) / 100,
  baseY: ((i * 43 + 11) % 100) / 100,
  radius: 1.1 + (i % 3) * 0.85,
  speedX: 0.022 + (i % 4) * 0.008,
  speedY: 0.015 + ((i + 1) % 3) * 0.007,
  phase: i * 0.72,
  color: i % 2 === 0 ? 'rgba(84, 214, 232, 0.5)' : 'rgba(183, 161, 255, 0.48)',
}));

function easeOutExpo(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function EducationalVideoPlayer({
  scenes,
  language,
}: EducationalVideoPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(DEFAULT_REEL_DURATION);
  const [activeBeatIdx, setActiveBeatIdx] = useState(0);
  const [voiceLoading, setVoiceLoading] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const timelineRef = useRef(0);
  const durationRef = useRef(DEFAULT_REEL_DURATION);
  const globalTimeRef = useRef(0);
  const playingRef = useRef(true);
  const voiceEnabledRef = useRef(true);
  const audioReadyRef = useRef(false);
  const languageRef = useRef<Language>(language);
  const prevLanguageRef = useRef<Language>(language);

  languageRef.current = language;

  const triggerAudioPlay = useCallback(
    (lang: Language, seekSeconds: number) => {
      if (!voiceEnabledRef.current || !playingRef.current) return;

      setVoiceError(null);
      startReelAudioSync(lang, seekSeconds, {
        onLoadingChange: (loading) => setVoiceLoading(loading),
        onStarted: (dur) => {
          audioReadyRef.current = true;
          setAutoplayBlocked(false);
          setVoiceError(null);
          if (Number.isFinite(dur) && dur > 5) {
            durationRef.current = dur;
            setTotalDuration(dur);
          }
        },
        onAutoplayBlocked: () => {
          audioReadyRef.current = false;
          setAutoplayBlocked(true);
          setVoiceError(null);
        },
        onError: (msg) => {
          audioReadyRef.current = false;
          setVoiceError(msg);
        },
      });
    },
    [],
  );

  // Attach to synchronous audio started on card tap (or start if opened without gesture), and clean up on close
  useEffect(() => {
    const cachedDur = getCachedReelDuration(languageRef.current);
    if (cachedDur && cachedDur > 5) {
      durationRef.current = cachedDur;
      setTotalDuration(cachedDur);
    }

    const callbacks = {
      onLoadingChange: (loading: boolean) => setVoiceLoading(loading),
      onStarted: (dur: number) => {
        audioReadyRef.current = true;
        setAutoplayBlocked(false);
        setVoiceError(null);
        if (Number.isFinite(dur) && dur > 5) {
          durationRef.current = dur;
          setTotalDuration(dur);
        }
      },
      onAutoplayBlocked: () => {
        audioReadyRef.current = false;
        setAutoplayBlocked(true);
        setVoiceError(null);
      },
      onError: (msg: string) => {
        audioReadyRef.current = false;
        setVoiceError(msg);
      },
    };

    attachReelAudioCallbacks(callbacks);

    if (
      voiceEnabledRef.current &&
      playingRef.current &&
      !isReelAudioActive(languageRef.current)
    ) {
      startReelAudioSync(languageRef.current, timelineRef.current, callbacks);
    }

    return () => {
      audioReadyRef.current = false;
      stopAndResetReelAudio();
    };
  }, []);

  // Handle language switch while player is open
  useEffect(() => {
    if (prevLanguageRef.current === language) return;
    prevLanguageRef.current = language;

    timelineRef.current = 0;
    setCurrentTime(0);
    setActiveBeatIdx(0);
    audioReadyRef.current = false;
    pauseReelAudio();

    if (playingRef.current && voiceEnabledRef.current) {
      triggerAudioPlay(language, 0);
    }
  }, [language, triggerAudioPlay]);

  const seekToSeconds = useCallback(
    (sec: number) => {
      const dur = durationRef.current;
      const clamped = Math.max(0, Math.min(dur - 0.05, sec));
      timelineRef.current = clamped;
      setCurrentTime(clamped);

      const norm = clamped / dur;
      const beatIdx = REEL_BEATS.findIndex(
        (b) => norm >= b.startFrac && norm < b.endFrac,
      );
      if (beatIdx >= 0) setActiveBeatIdx(beatIdx);

      if (voiceEnabledRef.current && playingRef.current) {
        triggerAudioPlay(language, clamped);
      }
    },
    [language, triggerAudioPlay],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalShots = Math.max(1, scenes.length);
    const loadedImages: HTMLImageElement[] = scenes.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let rafId = 0;
    let lastTs = performance.now();
    let uiAccumulator = 0;

    const drawFrame = (
      img: HTMLImageElement | undefined,
      w: number,
      h: number,
      alpha: number,
      scale: number,
      offsetX: number,
      offsetY: number,
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.005) {
        return;
      }
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let drawW = w * scale;
      let drawH = h * scale;
      if (imgAspect > canvasAspect) {
        drawW = drawH * imgAspect;
      } else {
        drawH = drawW / imgAspect;
      }
      const dx = (w - drawW) / 2 + offsetX;
      const dy =
        (imgAspect < canvasAspect ? (h - drawH) * 0.1 : (h - drawH) / 2) +
        offsetY;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    };

    const drawMotionLayer = (
      motif: ReelBeat['motif'],
      w: number,
      h: number,
      gTime: number,
      beatProgress: number,
    ) => {
      const enter = easeOutExpo(Math.min(1, beatProgress / 0.25));
      ctx.save();
      ctx.globalAlpha = enter;

      if (motif === 'scanner') {
        const y = h * (0.18 + 0.56 * (0.5 + 0.5 * Math.sin(gTime * 2.4)));
        const scanGrad = ctx.createLinearGradient(0, y - 34, 0, y + 34);
        scanGrad.addColorStop(0, 'rgba(84, 214, 232, 0)');
        scanGrad.addColorStop(0.5, 'rgba(84, 214, 232, 0.36)');
        scanGrad.addColorStop(1, 'rgba(84, 214, 232, 0)');
        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, y - 34, w, 68);
        ctx.strokeStyle = 'rgba(84, 214, 232, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(26, y);
        ctx.lineTo(w - 26, y);
        ctx.stroke();
      } else if (motif === 'radar') {
        const cx = w * 0.8;
        const cy = h * 0.34;
        for (let r = 22; r <= 78; r += 26) {
          ctx.strokeStyle = 'rgba(84, 214, 232, 0.28)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(cx, cy, r + Math.sin(gTime * 3) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }
        const angle = gTime * 3.1;
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.85)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * 78, cy + Math.sin(angle) * 78);
        ctx.stroke();
      } else if (motif === 'network') {
        const pts = [
          [w * 0.18, h * 0.36],
          [w * 0.39, h * 0.24],
          [w * 0.62, h * 0.41],
          [w * 0.83, h * 0.27],
        ];
        ctx.strokeStyle = 'rgba(183, 161, 255, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        pts.forEach(([x, y], i) => {
          const dy = Math.sin(gTime * 3.2 + i * 1.1) * 9;
          if (i === 0) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        });
        ctx.stroke();
        pts.forEach(([x, y], i) => {
          const dy = Math.sin(gTime * 3.2 + i * 1.1) * 9;
          ctx.fillStyle = i % 2 === 0 ? '#54D6E8' : '#B7A1FF';
          ctx.beginPath();
          ctx.arc(x, y + dy, 5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (motif === 'viewport') {
        const pad = 26 + Math.sin(gTime * 2.4) * 5;
        ctx.strokeStyle = 'rgba(84, 214, 232, 0.45)';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(pad, pad + 18, w - pad * 2, h - pad * 2 - 78);
      } else if (motif === 'prism') {
        const cx = w * 0.78;
        const cy = h * 0.35;
        ctx.translate(cx, cy);
        ctx.rotate(gTime * 0.45);
        ctx.strokeStyle = 'rgba(183, 161, 255, 0.55)';
        ctx.lineWidth = 1.5;
        const r = 46 + Math.sin(gTime * 2.6) * 5;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.88, r * 0.65);
        ctx.lineTo(-r * 0.88, r * 0.65);
        ctx.closePath();
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(84, 214, 232, 0.45)';
        ctx.lineWidth = 1.2;
        const y = h * 0.66;
        ctx.beginPath();
        ctx.moveTo(24, y);
        ctx.lineTo(24 + (w - 48) * enter, y);
        ctx.stroke();
      }
      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.06);
      lastTs = now;

      if (playingRef.current) {
        globalTimeRef.current += dt;
        const activeClock = voiceEnabledRef.current
          ? getActiveReelAudioTime(languageRef.current)
          : null;

        if (activeClock && activeClock.playing && activeClock.duration > 5) {
          durationRef.current = activeClock.duration;
          timelineRef.current = activeClock.currentTime;
          audioReadyRef.current = true;
        } else {
          timelineRef.current += dt;
          if (timelineRef.current >= durationRef.current) {
            timelineRef.current = 0;
          }
        }

        uiAccumulator += dt;
        if (uiAccumulator >= 0.08) {
          uiAccumulator = 0;
          setCurrentTime(timelineRef.current);
          const normNow = timelineRef.current / durationRef.current;
          const bIdx = REEL_BEATS.findIndex(
            (b) => normNow >= b.startFrac && normNow < b.endFrac,
          );
          if (bIdx >= 0) setActiveBeatIdx(bIdx);
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#0B1020';
      ctx.fillRect(0, 0, w, h);

      const dur = durationRef.current;
      const t = timelineRef.current;
      const gTime = globalTimeRef.current;
      const norm = Math.max(0, Math.min(0.9999, t / dur));

      // Continuous shot slicing across the ~26s film (~2.15s per cut across 12 cuts!)
      const shotSpan = 1 / totalShots;
      const rawIdx = norm / shotSpan;
      const shotIdx = Math.floor(rawIdx) % totalShots;
      const nextShotIdx = (shotIdx + 1) % totalShots;
      const shotLocal = rawIdx - Math.floor(rawIdx);

      // Directional motion cut in the final 24% of each shot for true film pacing
      const cutStart = 0.76;
      const cutProgress =
        shotLocal >= cutStart
          ? easeInOutCubic((shotLocal - cutStart) / (1 - cutStart))
          : 0;

      const motionScale = reducedMotion ? 0.15 : 1;
      const dirX = shotIdx % 2 === 0 ? 1 : -1;
      const dirY = shotIdx % 3 === 0 ? -1 : 1;

      // Active outgoing camera glide
      const outScale = 1.07 + (shotLocal * 0.11 + cutProgress * 0.06) * motionScale;
      const outPanX =
        (dirX * (shotLocal - 0.5) * 34 - dirX * cutProgress * 36) * motionScale;
      const outPanY = dirY * (shotLocal - 0.5) * 18 * motionScale;

      drawFrame(
        loadedImages[shotIdx],
        w,
        h,
        1 - cutProgress,
        outScale,
        outPanX,
        outPanY,
      );

      // Optical slide-push incoming shot during cut window
      if (cutProgress > 0.005) {
        const nextDirX = nextShotIdx % 2 === 0 ? 1 : -1;
        const inScale = 1.18 - cutProgress * 0.1;
        const inPanX =
          nextDirX * (1 - cutProgress) * 42 + nextDirX * -14 * cutProgress;
        const inPanY = (1 - cutProgress) * 10;

        drawFrame(
          loadedImages[nextShotIdx],
          w,
          h,
          cutProgress,
          inScale,
          inPanX,
          inPanY,
        );

        // Anamorphic optical flare streak across transition
        ctx.save();
        const flareX = w * (0.15 + cutProgress * 0.75);
        const flareGrad = ctx.createLinearGradient(
          flareX - 90,
          0,
          flareX + 90,
          h,
        );
        flareGrad.addColorStop(0, 'rgba(84, 214, 232, 0)');
        flareGrad.addColorStop(
          0.5,
          `rgba(183, 161, 255, ${0.22 * Math.sin(cutProgress * Math.PI)})`,
        );
        flareGrad.addColorStop(1, 'rgba(84, 214, 232, 0)');
        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // Film color-grade scrim + subtle top/bottom cinema framing bars
      const scrim = ctx.createLinearGradient(0, 0, 0, h);
      scrim.addColorStop(0, 'rgba(11, 16, 32, 0.72)');
      scrim.addColorStop(0.18, 'rgba(11, 16, 32, 0.16)');
      scrim.addColorStop(0.65, 'rgba(11, 16, 32, 0.22)');
      scrim.addColorStop(1, 'rgba(11, 16, 32, 0.94)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(8, 11, 22, 0.85)';
      ctx.fillRect(0, 0, w, 14);
      ctx.fillRect(0, h - 14, w, 14);

      // Ambient drifting particles
      ctx.save();
      for (const p of PARTICLES) {
        const px =
          ((p.baseX + gTime * p.speedX + Math.sin(gTime * 0.6 + p.phase) * 0.03) %
            1) *
          w;
        const py =
          ((p.baseY + Math.cos(gTime * 0.5 + p.phase) * 0.04 + gTime * p.speedY) %
            1) *
          h;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Active narrative beat
      const beat =
        REEL_BEATS.find((b) => norm >= b.startFrac && norm < b.endFrac) ??
        REEL_BEATS[0];
      const beatProgress = Math.max(
        0,
        Math.min(1, (norm - beat.startFrac) / (beat.endFrac - beat.startFrac)),
      );

      drawMotionLayer(beat.motif, w, h, gTime, beatProgress);

      // Kinetic Broadcast Title Overlay (animates smoothly onto canvas per beat)
      const kineticSlide = easeOutExpo(Math.min(1, beatProgress / 0.22));
      const kineticAlpha =
        beatProgress > 0.88
          ? Math.max(0, 1 - (beatProgress - 0.88) / 0.12)
          : kineticSlide;

      ctx.save();
      ctx.globalAlpha = kineticAlpha;
      const slideX = 24 + (1 - kineticSlide) * 28;
      const headline = language === 'ru' ? beat.headlineRu : beat.headlineEn;
      const subline = language === 'ru' ? beat.sublineRu : beat.sublineEn;

      ctx.fillStyle = '#54D6E8';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText(language === 'ru' ? beat.labelRu : beat.labelEn, slideX, 42);

      ctx.fillStyle = '#F5F7FC';
      ctx.font = '700 20px Unbounded, Manrope, sans-serif';
      ctx.fillText(headline, slideX, 70);

      ctx.fillStyle = '#B7A1FF';
      ctx.font = '500 13px Manrope, sans-serif';
      ctx.fillText(subline, slideX, 92);
      ctx.restore();

      // Top-right dynamic film timecode & voice spectrum
      ctx.fillStyle = 'rgba(245, 247, 252, 0.85)';
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.fillText(`${formatTime(t)} / ${formatTime(dur)}`, w - 112, 42);

      const isSpeaking =
        playingRef.current && voiceEnabledRef.current && audioReadyRef.current;
      for (let i = 0; i < 8; i++) {
        const amp =
          0.5 + 0.5 * Math.sin(gTime * (isSpeaking ? 9.5 : 3.0) + i * 0.9);
        const barH = isSpeaking ? 4 + amp * 16 : 3 + amp * 4;
        ctx.fillStyle = i % 2 === 0 ? '#54D6E8' : '#8B5CF6';
        ctx.fillRect(w - 172 + i * 6, 38 - barH / 2, 3, barH);
      }

      // Bottom continuous hairline timeline inside canvas
      ctx.fillStyle = 'rgba(84, 214, 232, 0.25)';
      ctx.fillRect(0, h - 17, w, 3);
      ctx.fillStyle = '#54D6E8';
      ctx.fillRect(0, h - 17, w * norm, 3);

      if (!document.hidden) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && rafId === 0) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
      } else if (document.hidden && rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [scenes]);

  const activeBeat = REEL_BEATS[activeBeatIdx] ?? REEL_BEATS[0];
  const progressPct = Math.max(
    0,
    Math.min(100, (currentTime / Math.max(1, totalDuration)) * 100),
  );

  const handleProgressBarClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const bar = progressBarRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const clickRatio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    seekToSeconds(clickRatio * totalDuration);
  };

  const handleTogglePlay = () => {
    const next = !isPlaying;
    playingRef.current = next;
    setIsPlaying(next);

    if (!next) {
      pauseReelAudio();
      setVoiceLoading(false);
    } else if (voiceEnabledRef.current) {
      triggerAudioPlay(language, timelineRef.current);
    }
  };

  const handleToggleVoice = () => {
    // If mobile blocked autoplay while logically "on", first tap unlocks sound instead of muting
    if (voiceEnabled && autoplayBlocked) {
      playingRef.current = true;
      setIsPlaying(true);
      voiceEnabledRef.current = true;
      setAutoplayBlocked(false);
      triggerAudioPlay(language, timelineRef.current);
      return;
    }

    const next = !voiceEnabled;
    voiceEnabledRef.current = next;
    setVoiceEnabled(next);

    if (!next) {
      audioReadyRef.current = false;
      setAutoplayBlocked(false);
      setVoiceLoading(false);
      pauseReelAudio();
    } else if (playingRef.current) {
      triggerAudioPlay(language, timelineRef.current);
    }
  };

  const handleUnlockSoundOnTap = () => {
    voiceEnabledRef.current = true;
    playingRef.current = true;
    setVoiceEnabled(true);
    setIsPlaying(true);
    setAutoplayBlocked(false);
    triggerAudioPlay(language, timelineRef.current);
  };

  const handleRestart = () => {
    playingRef.current = true;
    setIsPlaying(true);
    timelineRef.current = 0;
    setCurrentTime(0);
    setActiveBeatIdx(0);
    if (voiceEnabledRef.current) {
      triggerAudioPlay(language, 0);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-[#29344A] bg-[#0B1020]">
      <div className="relative aspect-[4/3] w-full bg-[#0B1020]">
        <canvas
          ref={canvasRef}
          width={720}
          height={540}
          onClick={() => {
            if (autoplayBlocked || !voiceEnabled) {
              handleUnlockSoundOnTap();
            } else {
              handleTogglePlay();
            }
          }}
          className="w-full h-full block cursor-pointer touch-manipulation"
        />

        {/* Mobile Tap-to-Enable-Sound prompt whenever browser blocks autoplay */}
        {voiceEnabled && autoplayBlocked && (
          <button
            type="button"
            onClick={handleUnlockSoundOnTap}
            className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B1020]/35 cursor-pointer touch-manipulation"
            aria-label={
              language === 'ru'
                ? 'Включить звук ролика'
                : 'Tap to enable showreel sound'
            }
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold shadow-2xl border border-[#54D6E8]/70 hover:bg-[#7C3AED] transition-colors">
              <Volume2 className="w-5 h-5 text-[#54D6E8]" aria-hidden="true" />
              <span>
                {language === 'ru'
                  ? 'Включить звук ролика'
                  : 'Tap to Enable Sound'}
              </span>
            </span>
          </button>
        )}

        {/* Dynamic synchronized subtitle overlay */}
        <div className="absolute inset-x-0 bottom-4 px-4 sm:px-6 pt-8 pb-2 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/85 to-transparent pointer-events-none">
          <p className="text-xs sm:text-sm leading-relaxed text-[#F5F7FC] font-medium">
            {language === 'ru' ? activeBeat.captionRu : activeBeat.captionEn}
          </p>
        </div>
      </div>

      {/* Interactive Film Controls & Clickable Scrub Bar */}
      <div className="px-4 py-3 bg-[#121A2B] border-t border-[#29344A] space-y-3">
        <div
          ref={progressBarRef}
          role="slider"
          tabIndex={0}
          aria-label={language === 'ru' ? 'Перемотка ролика' : 'Seek video'}
          aria-valuemin={0}
          aria-valuemax={Math.round(totalDuration)}
          aria-valuenow={Math.round(currentTime)}
          onClick={handleProgressBarClick}
          className="py-1.5 cursor-pointer touch-manipulation"
        >
          <div className="relative h-2.5 w-full rounded-full bg-[#0B1020] border border-[#29344A] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#54D6E8]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#8B5CF6] text-[#F5F7FC] hover:bg-[#7C3AED] transition-colors shrink-0 cursor-pointer touch-manipulation"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label={
                language === 'ru' ? 'Смотреть сначала' : 'Restart video'
              }
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#29344A] bg-[#182338] text-[#AAB5C8] hover:text-[#F5F7FC] hover:border-[#54D6E8] transition-colors shrink-0 cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <span className="font-mono tabular-nums text-xs text-[#AAB5C8] whitespace-nowrap">
              {formatTime(currentTime)} / {formatTime(totalDuration)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleVoice}
            aria-pressed={voiceEnabled && !autoplayBlocked}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors shrink-0 cursor-pointer touch-manipulation ${
              autoplayBlocked && voiceEnabled
                ? 'bg-[#8B5CF6] border-[#54D6E8] text-[#F5F7FC]'
                : voiceEnabled
                  ? 'bg-[#182338] border-[#54D6E8]/70 text-[#54D6E8]'
                  : 'bg-[#0B1020] border-[#29344A] text-[#AAB5C8] hover:text-[#F5F7FC]'
            }`}
          >
            {voiceLoading ? (
              <Loader2
                className="w-3.5 h-3.5 animate-spin"
                aria-hidden="true"
              />
            ) : voiceEnabled ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {autoplayBlocked && voiceEnabled
                ? language === 'ru'
                  ? 'Включить звук'
                  : 'Tap for Sound'
                : language === 'ru'
                  ? voiceEnabled
                    ? 'Живой голос: Вкл'
                    : 'Голос: Выкл'
                  : voiceEnabled
                    ? 'Human Voice: On'
                    : 'Voice: Off'}
            </span>
          </button>
        </div>

        {voiceError && voiceEnabled && (
          <p className="text-xs text-[#B7A1FF]">
            {language === 'ru'
              ? `Озвучка: ${voiceError}`
              : `Voiceover: ${voiceError}`}
          </p>
        )}

        {/* Quick beat jump controls synced to single showreel timeline */}
        <div className="flex flex-wrap gap-1.5">
          {REEL_BEATS.map((beat, idx) => {
            const isCurrent = idx === activeBeatIdx;
            return (
              <button
                key={beat.id}
                type="button"
                onClick={() => seekToSeconds(beat.startFrac * totalDuration)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 touch-manipulation ${
                  isCurrent
                    ? 'bg-[#182338] text-[#54D6E8] border border-[#54D6E8]/60'
                    : 'bg-[#0B1020] text-[#AAB5C8] border border-[#29344A] hover:text-[#F5F7FC]'
                }`}
              >
                {language === 'ru' ? beat.labelRu : beat.labelEn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
