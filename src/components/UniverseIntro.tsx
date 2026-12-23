import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface UniverseIntroProps {
  promptText: string;
  skipLabel: string;
  onComplete: () => void;
}

interface BurstStar {
  angle: number;
  distance: number;
  speed: number;
  size: number;
  color: string;
}

export function UniverseIntro({
  promptText,
  skipLabel,
  onComplete,
}: UniverseIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [typedCount, setTypedCount] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'burst' | 'done'>('typing');
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase('done');
    onComplete();
  };

  // Respect prefers-reduced-motion immediately
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finish();
      return;
    }

    setTypedCount(0);
    setPhase('typing');

    const totalTypingMs = 1200;
    const stepMs = Math.max(26, Math.floor(totalTypingMs / Math.max(promptText.length, 1)));
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= promptText.length) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          if (!finishedRef.current) {
            setPhase('burst');
          }
        }, 160);
      }
    }, stepMs);

    return () => {
      window.clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [promptText]);

  // Burst warp animation (< 1.1s so total intro <= 2.7s)
  useEffect(() => {
    if (phase !== 'burst') return;
    const canvas = canvasRef.current;
    if (!canvas) {
      finish();
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      finish();
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const cx = w / 2;
    const cy = h / 2;
    const maxRadius = Math.hypot(cx, cy) * 1.15;
    const count = isMobile ? 65 : 150;
    const colors = ['#22D3EE', '#8B5CF6', '#C084FC', '#F5F7FC', '#38BDF8'];

    const stars: BurstStar[] = Array.from({ length: count }, (_, i) => ({
      angle: (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25,
      distance: 10 + Math.random() * 42,
      speed: 0.75 + Math.random() * 1.4,
      size: 1.4 + Math.random() * 2.2,
      color: colors[i % colors.length],
    }));

    const start = performance.now();
    const duration = 980;
    let rafId = 0;

    const frame = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - t, 3);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Soft center flash peaking early then fading cleanly
      const flash = Math.max(0, 1 - Math.abs(t - 0.16) * 2.4);
      if (flash > 0.02) {
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxRadius * 0.45);
        g.addColorStop(0, `rgba(245, 247, 252, ${0.42 * flash})`);
        g.addColorStop(0.35, `rgba(34, 211, 238, ${0.28 * flash})`);
        g.addColorStop(0.7, `rgba(139, 92, 246, ${0.18 * flash})`);
        g.addColorStop(1, 'rgba(3, 4, 10, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const dist = s.distance + maxRadius * ease * s.speed * 0.72;
        const tailDist = Math.max(0, dist - (18 + 90 * ease));
        const x1 = cx + Math.cos(s.angle) * tailDist;
        const y1 = cy + Math.sin(s.angle) * tailDist;
        const x2 = cx + Math.cos(s.angle) * dist;
        const y2 = cy + Math.sin(s.angle) * dist;

        ctx.globalAlpha = Math.max(0, (1 - t * 0.88));
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (t >= 1) {
        finish();
      } else {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          role="region"
          aria-label={promptText}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-4 ${
            phase === 'burst'
              ? 'bg-[#03040A]/55 backdrop-blur-sm pointer-events-none'
              : 'bg-[#03040A]/94 backdrop-blur-md'
          } transition-colors duration-500`}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          />

          {phase === 'typing' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#22D3EE]/50 bg-[#0A0F1F]/90 backdrop-blur-xl px-5 py-4 shadow-[0_0_50px_-10px_rgba(34,211,238,0.45)] flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="font-mono text-sm text-[#22D3EE] shrink-0"
              >
                &gt;
              </span>
              <p className="font-mono text-sm sm:text-base text-[#F5F7FC] min-w-0 truncate">
                <span>{promptText.slice(0, typedCount)}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-4 ml-1 align-middle bg-[#22D3EE] animate-pulse"
                />
              </p>
            </motion.div>
          )}

          <button
            type="button"
            onClick={finish}
            className="pointer-events-auto fixed bottom-6 right-6 z-20 px-4 py-2 rounded-xl border border-white/20 bg-[#0A0F1F]/85 backdrop-blur-md text-xs font-medium text-[#F5F7FC] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors cursor-pointer"
          >
            {skipLabel}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
