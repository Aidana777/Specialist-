import { useEffect, useRef } from 'react';

interface StarWordFinaleProps {
  word: string;
}

interface WordStar {
  tx: number;
  ty: number;
  sx: number;
  sy: number;
  x: number;
  y: number;
  r: number;
  color: string;
  phase: number;
}

export function StarWordFinale({ word }: StarWordFinaleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const assembleRef = useRef(0);
  const targetAssembleRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedQuery.matches;

    let width = Math.max(container.clientWidth, 280);
    let height = Math.max(container.clientHeight, 120);
    let isMobile = window.innerWidth < 640;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    let stars: WordStar[] = [];

    const buildWordStars = () => {
      width = Math.max(container.clientWidth, 280);
      height = Math.max(container.clientHeight, 120);
      isMobile = window.innerWidth < 640;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Sample word pixels from offscreen canvas
      const off = document.createElement('canvas');
      off.width = Math.round(width);
      off.height = Math.round(height);
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      const fontSize = Math.min(
        Math.round(height * 0.62),
        Math.round(width / (word.length * 0.92)),
      );
      offCtx.fillStyle = '#FFFFFF';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.font = `700 ${Math.max(40, fontSize)}px "Unbounded", "Manrope", system-ui, sans-serif`;
      offCtx.fillText(word, width / 2, height / 2);

      const img = offCtx.getImageData(0, 0, off.width, off.height).data;
      const step = isMobile ? 5 : 4;
      const palette = ['#22D3EE', '#8B5CF6', '#C084FC', '#F5F7FC', '#67E8F9'];
      const built: WordStar[] = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = img[(y * off.width + x) * 4 + 3];
          if (alpha > 150) {
            const sx = Math.random() * width;
            const sy = Math.random() * height;
            built.push({
              tx: x,
              ty: y,
              sx,
              sy,
              x: prefersReduced ? x : sx,
              y: prefersReduced ? y : sy,
              r: isMobile ? 1.35 : 1.55,
              color: palette[built.length % palette.length],
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      // Cap star count cleanly for blazing mobile performance
      const cap = isMobile ? 220 : 460;
      if (built.length > cap) {
        const ratio = built.length / cap;
        stars = Array.from({ length: cap }, (_, i) => built[Math.floor(i * ratio)]);
      } else {
        stars = built;
      }

      if (prefersReduced) {
        assembleRef.current = 1;
        targetAssembleRef.current = 1;
      }
    };

    buildWordStars();

    let inView = false;
    let disposed = false;
    let rafId = 0;

    const render = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      if (!prefersReduced) {
        assembleRef.current += (targetAssembleRef.current - assembleRef.current) * 0.07;
      } else {
        assembleRef.current = 1;
      }
      const p = assembleRef.current;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const driftX = prefersReduced ? 0 : Math.sin(t * 1.4 + s.phase) * (1.2 + (1 - p) * 14);
        const driftY = prefersReduced ? 0 : Math.cos(t * 1.1 + s.phase) * (1.2 + (1 - p) * 10);
        const px = s.sx + (s.tx - s.sx) * p + driftX;
        const py = s.sy + (s.ty - s.sy) * p + driftY;

        ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2.2 + s.phase) * (prefersReduced ? 0 : 1);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (disposed || !inView || document.hidden) {
        rafId = 0;
        return;
      }
      render(now);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (disposed || !inView || document.hidden) return;
      if (prefersReduced) {
        render(performance.now());
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        targetAssembleRef.current = entry.isIntersecting ? 1 : 0;
        sync();
      },
      { threshold: 0.2 },
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      buildWordStars();
      if (inView) render(performance.now());
    });
    ro.observe(container);

    const onMotion = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        assembleRef.current = 1;
        targetAssembleRef.current = 1;
      }
      sync();
    };
    reducedQuery.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', sync);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      reducedQuery.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [word]);

  const handleScatterReplay = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    assembleRef.current = 0;
    targetAssembleRef.current = 1;
  };

  return (
    <div
      ref={containerRef}
      onClick={handleScatterReplay}
      title={word}
      className="relative mx-auto w-full max-w-[680px] h-[110px] sm:h-[145px] flex items-center justify-center cursor-pointer select-none"
    >
      <span className="sr-only">{word}</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full h-full pointer-events-none"
      />
    </div>
  );
}
