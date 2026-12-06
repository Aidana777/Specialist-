import { useEffect, useRef, useState } from 'react';
import { Film, Sparkles } from 'lucide-react';
import { Language, ProjectId } from '../data/portfolioData';

interface AiCreativeMotionStripProps {
  language: Language;
  onSelectProject: (projectId: ProjectId) => void;
}

interface ReelGalleryFrame {
  src: string;
  labelRu: string;
  labelEn: string;
  projectId: ProjectId;
}

const SYNTHESIS_SLIDES: {
  src: string;
  stageRu: string;
  stageEn: string;
  subRu: string;
  subEn: string;
}[] = [
  {
    src: '/src/assets/images/reel_scene_ai_brain_1796450899855.jpg',
    stageRu: 'Генерация AI-визуала',
    stageEn: 'AI Visual Synthesis',
    subRu: 'Сборка оптоволоконной сцены · 01',
    subEn: 'Optical Core Frame Synthesis · 01',
  },
  {
    src: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
    stageRu: 'Портрет и AI-образ',
    stageEn: 'Portrait & Visual Style',
    subRu: 'Айдана Ниязалиева · 02',
    subEn: 'Aidana Niyazalieva · 02',
  },
  {
    src: '/src/assets/images/reel_scene_research_data_1796450898867.jpg',
    stageRu: 'Аналитическая визуализация',
    stageEn: 'Analytical Visual Frame',
    subRu: 'Макро-призма и таблицы · 03',
    subEn: 'Prism Optics & Data Grid · 03',
  },
  {
    src: '/src/assets/images/reel_scene_frontend_motion_1796450901652.jpg',
    stageRu: 'Сборка видеосцены',
    stageEn: 'Motion Scene Assembly',
    subRu: 'Движение камеры и монтаж · 04',
    subEn: 'Camera Motion & Compositing · 04',
  },
  {
    src: '/src/assets/images/course_video_story_cover_1796449528966.jpg',
    stageRu: 'Раскадровка и ритм',
    stageEn: 'Storyboarding & Pacing',
    subRu: 'Таймлайн видео-истории · 05',
    subEn: 'Storyline Timeline Cut · 05',
  },
];

const TOP_TRACK_FRAMES: ReelGalleryFrame[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
    labelRu: 'Видео-визитка · Айдана',
    labelEn: 'Showreel · Aidana',
    projectId: 'custom-ai-video',
  },
  {
    src: '/src/assets/images/course_ai_skills_cover_1796449527157.jpg',
    labelRu: 'AI Skills · Схема узлов',
    labelEn: 'AI Skills · Workflow',
    projectId: 'custom-ai-skill',
  },
  {
    src: '/src/assets/images/reel_scene_doc_audit_1796450900173.jpg',
    labelRu: 'AI-аудит документов',
    labelEn: 'AI Document Audit',
    projectId: 'doc-audit-examples',
  },
  {
    src: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
    labelRu: 'Адаптивный сайт курсов',
    labelEn: 'Responsive Courses UI',
    projectId: 'custom-website',
  },
  {
    src: '/src/assets/images/reel_scene_ai_brain_1796450899855.jpg',
    labelRu: 'Мозг ИИ отдела',
    labelEn: 'Department AI Brain',
    projectId: 'custom-ai-skill',
  },
  {
    src: '/src/assets/images/project_cheksyz_jewelry_1796447963089.jpg',
    labelRu: 'Cheksyz Jewelry UI',
    labelEn: 'Cheksyz Jewelry UI',
    projectId: 'cheksyz-jewelry',
  },
];

const BOTTOM_TRACK_FRAMES: ReelGalleryFrame[] = [
  {
    src: '/src/assets/images/reel_scene_research_data_1796450898867.jpg',
    labelRu: 'Deep Research · Матрица',
    labelEn: 'Deep Research · Matrix',
    projectId: 'deep-research-case',
  },
  {
    src: '/src/assets/images/reel_scene_frontend_motion_1796450901652.jpg',
    labelRu: 'Front-end · React / Angular',
    labelEn: 'Front-end · React / Angular',
    projectId: 'frontend-ui-showcase',
  },
  {
    src: '/src/assets/images/course_video_story_cover_1796449528966.jpg',
    labelRu: 'AI-видео и монтаж',
    labelEn: 'AI Video Editing',
    projectId: 'custom-ai-video',
  },
  {
    src: '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
    labelRu: 'Аналитика и брифы',
    labelEn: 'Analytical Briefs',
    projectId: 'doc-audit-examples',
  },
  {
    src: '/src/assets/images/reel_scene_global_finale_1796450900673.jpg',
    labelRu: 'Global IT Challenge · Финал',
    labelEn: 'Global IT Challenge · Stage',
    projectId: 'custom-ai-video',
  },
  {
    src: '/src/assets/images/video_frame_ai_nodes_1796449032822.jpg',
    labelRu: 'Оптическая генерация',
    labelEn: 'Generative Optics',
    projectId: 'custom-ai-video',
  },
];

function MarqueeTile({
  frame,
  language,
  onSelect,
}: {
  frame: ReelGalleryFrame;
  language: Language;
  onSelect: (id: ProjectId) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(frame.projectId)}
      className="group relative w-44 sm:w-52 shrink-0 rounded-xl overflow-hidden border border-[#29344A] bg-[#0B1020] hover:border-[#54D6E8] transition-colors text-left cursor-pointer"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#121A2B]">
        {failed ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#182338] to-[#0B1020]">
            <Sparkles className="w-5 h-5 text-[#54D6E8]" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={frame.src}
            alt={language === 'ru' ? frame.labelRu : frame.labelEn}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${
              frame.src.includes('WhatsApp_Image')
                ? 'object-[50%_16%]'
                : 'object-center'
            } transition-transform duration-500 group-hover:scale-105`}
          />
        )}
      </div>
      <div className="px-3 py-2 bg-[#0B1020] border-t border-[#29344A]">
        <span className="block text-[11px] font-medium text-[#AAB5C8] group-hover:text-[#54D6E8] truncate transition-colors">
          {language === 'ru' ? frame.labelRu : frame.labelEn}
        </span>
      </div>
    </button>
  );
}

export function AiCreativeMotionStrip({
  language,
  onSelectProject,
}: AiCreativeMotionStripProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const images = SYNTHESIS_SLIDES.map((s) => {
      const img = new Image();
      img.src = s.src;
      return img;
    });

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let rafId = 0;
    let elapsed = 0;
    let lastTs = performance.now();
    let uiTick = 0;
    const slideDuration = 4.4;

    const drawCovered = (
      img: HTMLImageElement | undefined,
      w: number,
      h: number,
      alpha: number,
      scale: number,
      panX: number,
      panY: number,
    ) => {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.005) {
        return;
      }
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let dw = w * scale;
      let dh = h * scale;
      if (imgAspect > canvasAspect) {
        dw = dh * imgAspect;
      } else {
        dh = dw / imgAspect;
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      const dx = (w - dw) / 2 + panX;
      const dy =
        (imgAspect < canvasAspect ? (h - dh) * 0.13 : (h - dh) / 2) + panY;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.06);
      lastTs = now;

      if (!reducedMotion) {
        elapsed += dt;
      }

      const cycle = elapsed / slideDuration;
      const slideIdx = Math.floor(cycle) % SYNTHESIS_SLIDES.length;
      const nextIdx = (slideIdx + 1) % SYNTHESIS_SLIDES.length;
      const local = cycle - Math.floor(cycle);

      uiTick += dt;
      if (uiTick > 0.15) {
        uiTick = 0;
        setActiveSlideIdx(slideIdx);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#0B1020';
      ctx.fillRect(0, 0, w, h);

      // 1. Base generative latent wireframe grid layer (revealed ahead of synthesis sweep)
      ctx.save();
      const gradBg = ctx.createRadialGradient(
        w * (0.5 + 0.15 * Math.sin(elapsed * 0.7)),
        h * (0.45 + 0.12 * Math.cos(elapsed * 0.6)),
        10,
        w * 0.5,
        h * 0.5,
        w * 0.65,
      );
      gradBg.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
      gradBg.addColorStop(0.55, 'rgba(84, 214, 232, 0.12)');
      gradBg.addColorStop(1, '#0B1020');
      ctx.fillStyle = gradBg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(84, 214, 232, 0.16)';
      ctx.lineWidth = 1;
      const gridStep = 28;
      const offsetShift = (elapsed * 16) % gridStep;
      for (let gx = -gridStep + offsetShift; gx < w; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = -gridStep + offsetShift; gy < h; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Smooth synthesis wipe revealing the crisp generated photograph
      const sweepProgress = reducedMotion
        ? 1
        : Math.max(0, Math.min(1, local / 0.48));
      const fadeOut =
        local > 0.84 ? Math.max(0, 1 - (local - 0.84) / 0.16) : 1;

      const scale = 1.03 + local * 0.08;
      const panX = (local - 0.5) * 20;
      const panY = (local - 0.5) * -10;

      // Incoming/outgoing frame clip-reveal behind optical laser beam
      const clipX = w * sweepProgress;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, clipX, h);
      ctx.clip();
      drawCovered(images[slideIdx], w, h, fadeOut, scale, panX, panY);
      ctx.restore();

      if (local > 0.84) {
        drawCovered(
          images[nextIdx],
          w,
          h,
          1 - fadeOut,
          1.08,
          -10 * (1 - fadeOut),
          0,
        );
      }

      // Glowing optical synthesis scan beam during sweep phase
      if (!reducedMotion && local < 0.52) {
        const beamGrad = ctx.createLinearGradient(clipX - 24, 0, clipX + 18, 0);
        beamGrad.addColorStop(0, 'rgba(84, 214, 232, 0)');
        beamGrad.addColorStop(0.65, 'rgba(84, 214, 232, 0.55)');
        beamGrad.addColorStop(1, 'rgba(183, 161, 255, 0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(clipX - 24, 0, 42, h);

        ctx.strokeStyle = 'rgba(84, 214, 232, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(clipX, 14);
        ctx.lineTo(clipX, h - 14);
        ctx.stroke();
      }

      // Subtle floating target viewfinder brackets
      ctx.save();
      const bSize = 14;
      const pad = 16;
      ctx.strokeStyle = 'rgba(84, 214, 232, 0.6)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pad, pad + bSize);
      ctx.lineTo(pad, pad);
      ctx.lineTo(pad + bSize, pad);
      ctx.moveTo(w - pad - bSize, pad);
      ctx.lineTo(w - pad, pad);
      ctx.lineTo(w - pad, pad + bSize);
      ctx.moveTo(pad, h - pad - bSize);
      ctx.lineTo(pad, h - pad);
      ctx.lineTo(pad + bSize, h - pad);
      ctx.moveTo(w - pad - bSize, h - pad);
      ctx.lineTo(w - pad, h - pad);
      ctx.lineTo(w - pad, h - pad - bSize);
      ctx.stroke();
      ctx.restore();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const currentSlide = SYNTHESIS_SLIDES[activeSlideIdx] ?? SYNTHESIS_SLIDES[0];

  return (
    <div className="mt-8 mb-10 rounded-2xl bg-[#0B1020] border border-[#29344A] p-4 sm:p-6 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Live AI Image Synthesis & Motion Reel Loop */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#54D6E8]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {language === 'ru'
                  ? currentSlide.stageRu
                  : currentSlide.stageEn}
              </span>
            </span>
            <span className="font-mono tabular-nums text-[#AAB5C8]">
              {language === 'ru' ? currentSlide.subRu : currentSlide.subEn}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject('custom-ai-video')}
            aria-label={
              language === 'ru'
                ? 'Открыть видео-визитку целиком'
                : 'Open full voiced showreel'
            }
            className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#29344A] hover:border-[#54D6E8] transition-colors cursor-pointer"
          >
            <canvas
              ref={canvasRef}
              width={480}
              height={360}
              className="w-full h-full block"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/75 to-transparent flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F7FC] group-hover:text-[#54D6E8] transition-colors">
                <Film className="w-3.5 h-3.5 text-[#B7A1FF]" aria-hidden="true" />
                <span>
                  {language === 'ru'
                    ? 'Смотреть ~25-сек ролик со звуком'
                    : 'Watch ~25s voiced showreel'}
                </span>
              </span>
              <span className="font-mono tabular-nums text-[11px] text-[#54D6E8]">
                {activeSlideIdx + 1}/{SYNTHESIS_SLIDES.length}
              </span>
            </div>
          </button>
        </div>

        {/* Right: Dual-Track Continuous Generative Visual & Cinema Marquee */}
        <div className="lg:col-span-7 space-y-3 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm sm:text-base font-semibold text-[#F5F7FC]">
              {language === 'ru'
                ? 'Непрерывная лента AI-генерации и сцен видео'
                : 'Continuous AI Image & Video Frame Reel'}
            </h3>
            <span className="text-xs text-[#AAB5C8]">
              {language === 'ru'
                ? 'Нажмите на любой кадр, чтобы открыть проект'
                : 'Click any moving frame to inspect its project'}
            </span>
          </div>

          {/* Row 1 gliding left */}
          <div className="relative overflow-hidden rounded-xl py-1">
            <div className="flex gap-3 w-max animate-marquee-left hover:[animation-play-state:paused]">
              {[...TOP_TRACK_FRAMES, ...TOP_TRACK_FRAMES].map((frame, i) => (
                <MarqueeTile
                  key={`top-${i}-${frame.labelEn}`}
                  frame={frame}
                  language={language}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#0B1020] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0B1020] to-transparent"
            />
          </div>

          {/* Row 2 gliding right */}
          <div className="relative overflow-hidden rounded-xl py-1">
            <div className="flex gap-3 w-max animate-marquee-right hover:[animation-play-state:paused]">
              {[...BOTTOM_TRACK_FRAMES, ...BOTTOM_TRACK_FRAMES].map(
                (frame, i) => (
                  <MarqueeTile
                    key={`bot-${i}-${frame.labelEn}`}
                    frame={frame}
                    language={language}
                    onSelect={onSelectProject}
                  />
                ),
              )}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#0B1020] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0B1020] to-transparent"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
