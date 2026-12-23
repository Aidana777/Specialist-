import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export type IntroPhase = 'typing' | 'burst' | 'settled';

interface PromptToSphereHeroProps {
  promptText: string;
  skipLabel: string;
  skipped: boolean;
  onPhaseChange?: (phase: IntroPhase) => void;
  onSkip: () => void;
}

interface Particle {
  // Normalized sphere coordinates (unit sphere)
  sx: number;
  sy: number;
  sz: number;
  // Current 2D offset from center
  x: number;
  y: number;
  vx: number;
  vy: number;
  // Starting burst origin (relative to center)
  ox: number;
  oy: number;
  // Appearance
  size: number;
  color: string;
  alpha: number;
  twinklePhase: number;
}

function createParticles(count: number, radius: number, barWidth: number): Particle[] {
  const particles: Particle[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const palette = [
    '#22D3EE', // neon cyan
    '#38BDF8', // electric blue
    '#8B5CF6', // neon violet
    '#C084FC', // bright lavender
    '#E0F2FE', // crisp highlight
  ];

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const ringR = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const sx = Math.cos(theta) * ringR;
    const sy = y;
    const sz = Math.sin(theta) * ringR;

    const ox = ((i / Math.max(count - 1, 1)) - 0.5) * barWidth + (Math.random() - 0.5) * 14;
    const oy = (Math.random() - 0.5) * 26;

    const burstAngle = Math.atan2(oy, ox || (Math.random() - 0.5)) + (Math.random() - 0.5) * 0.9;
    const burstSpeed = 4 + Math.random() * 8;

    particles.push({
      sx,
      sy,
      sz,
      x: sx * radius,
      y: sy * radius,
      vx: Math.cos(burstAngle) * burstSpeed,
      vy: Math.sin(burstAngle) * burstSpeed - 1.2 + Math.random() * 2.4,
      ox,
      oy,
      size: 1.15 + Math.random() * 1.9,
      color: palette[i % palette.length],
      alpha: 0.65 + Math.random() * 0.35,
      twinklePhase: Math.random() * Math.PI * 2,
    });
  }

  return particles;
}

export function PromptToSphereHero({
  promptText,
  skipLabel,
  skipped,
  onPhaseChange,
  onSkip,
}: PromptToSphereHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [typedCount, setTypedCount] = useState(0);
  const [phase, setPhase] = useState<IntroPhase>('typing');
  const phaseRef = useRef<IntroPhase>('typing');
  const burstStartRef = useRef<number>(0);

  const updatePhase = (next: IntroPhase) => {
    if (phaseRef.current === next) return;
    phaseRef.current = next;
    setPhase(next);
    onPhaseChange?.(next);
  };

  // Respect Skip or prefers-reduced-motion immediately
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (skipped || reduced) {
      setTypedCount(promptText.length);
      updatePhase('settled');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skipped, promptText]);

  // Reset typing cleanly when language changes during active typing
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (skipped || reduced || phaseRef.current === 'settled') return;

    setTypedCount(0);
    updatePhase('typing');

    const totalTypingMs = 1150;
    const stepMs = Math.max(26, Math.floor(totalTypingMs / Math.max(promptText.length, 1)));
    let current = 0;

    const timer = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= promptText.length) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          if (phaseRef.current === 'typing') {
            burstStartRef.current = performance.now();
            updatePhase('burst');
          }
        }, 180);
      }
    }, stepMs);

    return () => {
      window.clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [promptText]);

  // Lightweight Canvas 2D particle-to-sphere simulation
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedQuery.matches;

    let width = Math.max(container.clientWidth, 260);
    let height = Math.max(container.clientHeight, 240);
    let isMobile = window.innerWidth < 640;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const applySize = () => {
      width = Math.max(container.clientWidth, 260);
      height = Math.max(container.clientHeight, 240);
      isMobile = window.innerWidth < 640;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    applySize();

    const sphereRadius = () => Math.min(width, height) * (isMobile ? 0.36 : 0.38);
    const particleCount = isMobile ? 72 : 185;
    let particles = createParticles(
      particleCount,
      sphereRadius(),
      Math.min(width * 0.88, 340),
    );

    let rafId = 0;
    let inView = true;
    let tabVisible = !document.hidden;
    let rotY = 0;
    let disposed = false;

    const renderFrame = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const r = sphereRadius();
      const currentPhase = phaseRef.current;

      // Ambient neon core halo once bursting or settled
      const haloStrength =
        currentPhase === 'settled'
          ? 0.9
          : currentPhase === 'burst'
            ? Math.min(0.9, (now - burstStartRef.current) / 900)
            : 0.22;

      if (haloStrength > 0.01) {
        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r * 1.48);
        grad.addColorStop(0, `rgba(139, 92, 246, ${0.34 * haloStrength})`);
        grad.addColorStop(0.45, `rgba(34, 211, 238, ${0.14 * haloStrength})`);
        grad.addColorStop(1, 'rgba(5, 6, 13, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.48, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw subtle tilted orbital rings when forming or settled
      if (currentPhase !== 'typing') {
        const ringAlpha =
          currentPhase === 'settled'
            ? 0.42
            : Math.max(0, ((now - burstStartRef.current) / 1100 - 0.25) * 0.55);

        if (ringAlpha > 0.02) {
          ctx.save();
          ctx.translate(cx, cy);

          // Orbit 1 (cyan)
          ctx.save();
          ctx.rotate(-0.34 + Math.sin(rotY * 0.5) * 0.06);
          ctx.strokeStyle = `rgba(34, 211, 238, ${ringAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.24, r * 0.36, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Orbit 2 (violet)
          ctx.save();
          ctx.rotate(0.48 - Math.cos(rotY * 0.4) * 0.05);
          ctx.strokeStyle = `rgba(139, 92, 246, ${ringAlpha * 0.9})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.15, r * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          ctx.restore();
        }
      }

      if (currentPhase === 'typing') {
        // Minimal floating background dust behind prompt bar
        const t = now * 0.001;
        const count = Math.min(particles.length, isMobile ? 16 : 28);
        for (let i = 0; i < count; i++) {
          const p = particles[i];
          const px = cx + p.ox + Math.sin(t + p.twinklePhase) * 10;
          const py = cy + p.oy + Math.cos(t * 0.9 + p.twinklePhase) * 16;
          ctx.globalAlpha = 0.2 + 0.16 * Math.sin(t * 2 + p.twinklePhase);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        return;
      }

      // Compute burst -> morph progress (0 -> 1 over ~1.15s)
      let morphT = 1;
      let scatterWeight = 0;
      if (currentPhase === 'burst') {
        const elapsed = now - burstStartRef.current;
        if (elapsed >= 1250) {
          updatePhase('settled');
          morphT = 1;
          scatterWeight = 0;
        } else {
          const norm = Math.max(0, Math.min(1, elapsed / 1250));
          // Burst peaks around norm=0.22 then smoothly converges into sphere
          scatterWeight = Math.sin(norm * Math.PI) * (1 - norm) * 1.5;
          morphT = 1 - Math.pow(1 - norm, 3);
        }
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const tiltX = 0.24;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      // Sort-free depth shading (lightweight 60fps Canvas 2D)
      const tSec = now * 0.001;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Rotate unit sphere point
        const rx = p.sx * cosY - p.sz * sinY;
        const rz1 = p.sx * sinY + p.sz * cosY;
        const ry = p.sy * cosX - rz1 * sinX;
        const rz = p.sy * sinX + rz1 * cosX;

        const perspective = 2.6 / (2.6 - rz * 0.72);
        const targetX = rx * r * perspective;
        const targetY = ry * r * perspective;

        let drawX = targetX;
        let drawY = targetY;
        let depthAlpha = (rz + 1.25) / 2.25;

        if (currentPhase === 'burst') {
          const scatterX = p.ox + p.vx * 18 * scatterWeight;
          const scatterY = p.oy + p.vy * 18 * scatterWeight;
          drawX = scatterX + (targetX - scatterX) * morphT;
          drawY = scatterY + (targetY - scatterY) * morphT;
          depthAlpha = 0.55 + depthAlpha * 0.45;
        }

        const twinkle = 0.85 + 0.15 * Math.sin(tSec * 2.2 + p.twinklePhase);
        const dotSize = p.size * (0.72 + (rz + 1) * 0.26) * (isMobile ? 0.95 : 1);

        ctx.globalAlpha = Math.max(0.18, Math.min(1, p.alpha * depthAlpha * twinkle));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(cx + drawX, cy + drawY, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (disposed || !inView || !tabVisible) {
        rafId = 0;
        return;
      }
      if (!prefersReduced) {
        rotY += 0.0052;
      }
      renderFrame(now);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const syncLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (disposed || !inView || !tabVisible) return;
      if (prefersReduced) {
        renderFrame(performance.now());
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      particles = createParticles(
        isMobile ? 72 : 185,
        sphereRadius(),
        Math.min(width * 0.88, 340),
      );
      if (prefersReduced || !inView) {
        renderFrame(performance.now());
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const onVisibility = () => {
      tabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onMotion = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        setTypedCount(promptText.length);
        updatePhase('settled');
      }
      syncLoop();
    };
    reducedQuery.addEventListener('change', onMotion);

    syncLoop();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reducedQuery.removeEventListener('change', onMotion);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const displayedPrompt = promptText.slice(0, typedCount);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[250px] sm:h-[310px] lg:h-[380px] flex items-center justify-center overflow-hidden"
    >
      {/* Subtle luminous radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.22),rgba(34,211,238,0.08)_42%,transparent_72%)]"
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none relative z-10 block w-full h-full"
      />

      {/* Prompt typing overlay (dissolves cleanly into particle burst) */}
      {phase === 'typing' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-3 sm:inset-x-5 z-20 flex flex-col items-center gap-3"
        >
          <div className="w-full max-w-[340px] rounded-2xl border border-[#22D3EE]/50 bg-[#0A0F1F]/90 backdrop-blur-xl px-4 py-3.5 shadow-[0_0_40px_-8px_rgba(34,211,238,0.4)] flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="font-mono text-xs text-[#22D3EE] shrink-0"
            >
              &gt;
            </span>
            <p className="font-mono text-xs sm:text-sm text-[#F5F7FC] truncate min-w-0">
              <span>{displayedPrompt}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-4 ml-0.5 align-middle bg-[#22D3EE] animate-pulse"
              />
            </p>
          </div>
        </motion.div>
      )}

      {/* Subtle Skip button while intro plays */}
      {phase !== 'settled' && (
        <button
          type="button"
          onClick={() => {
            setTypedCount(promptText.length);
            updatePhase('settled');
            onSkip();
          }}
          className="absolute bottom-2 right-2 z-30 px-3 py-1.5 rounded-lg border border-white/15 bg-[#0A0F1F]/80 backdrop-blur-md text-[11px] font-medium text-[#AAB5C8] hover:text-[#F5F7FC] hover:border-[#22D3EE]/60 transition-colors cursor-pointer"
        >
          {skipLabel}
        </button>
      )}
    </div>
  );
}
