import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  color: string;
}

export function StarfieldBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedQuery.matches;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let isMobile = w < 640;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const buildStars = (count: number): Star[] => {
      const palette = ['#F5F7FC', '#BAE6FD', '#C4B5FD', '#67E8F9', '#E9D5FF'];
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * (isMobile ? 1.2 : 1.55),
        alpha: 0.35 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.4,
        color: palette[i % palette.length],
      }));
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      isMobile = w < 640;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    resize();
    let stars = buildStars(isMobile ? 42 : 115);

    let rafId = 0;
    let disposed = false;

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const t = now * 0.001;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReduced
          ? 0.85
          : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (disposed || document.hidden || prefersReduced) {
        rafId = 0;
        return;
      }
      draw(now);
      rafId = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      draw(performance.now());
      if (!document.hidden && !prefersReduced) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      resize();
      stars = buildStars(isMobile ? 42 : 115);
      draw(performance.now());
    };

    const onMotion = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      sync();
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', sync);
    reducedQuery.addEventListener('change', onMotion);

    sync();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', sync);
      reducedQuery.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03040A]"
    >
      <div className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),transparent_70%)] blur-3xl" />
      <div className="absolute top-[38%] -left-40 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.11),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-[-120px] right-[12%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),rgba(34,211,238,0.06)_50%,transparent_72%)] blur-3xl" />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
