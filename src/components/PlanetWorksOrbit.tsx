import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { Language, PortfolioProject, ProjectId } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { EducationalVideoPlayer } from './EducationalVideoPlayer';
import { startReelAudioSync, stopAndResetReelAudio } from '../utils/reelAudio';

interface PlanetWorksOrbitProps {
  title: string;
  subtitle: string;
  projects: PortfolioProject[];
  language: Language;
  selectedPlanetId: ProjectId | null;
  onSelectPlanet: (id: ProjectId | null) => void;
  onOpenModal: (project: PortfolioProject) => void;
  labels: {
    taskLabel: string;
    toolLabel: string;
    resultLabel: string;
    openCaseLabel: string;
    playVideoLabel: string;
    closeVideoLabel: string;
    closePlanetLabel: string;
    orbitHintLabel: string;
  };
}

interface PlanetStyle {
  orbitPct: number; // % radius relative to container half-size
  speedDeg: number; // degrees per second
  startAngleDeg: number;
  gradient: string;
  glow: string;
  ring: string;
  shortName: Record<Language, string>;
}

const PLANET_STYLES: Record<ProjectId, PlanetStyle> = {
  'cheksiz-jewelry': {
    orbitPct: 68,
    speedDeg: 8.5,
    startAngleDeg: 318,
    gradient: 'radial-gradient(circle at 30% 30%, #FDE68A, #C084FC 55%, #3B0764 100%)',
    glow: '0 0 36px rgba(192, 132, 252, 0.55)',
    ring: 'rgba(192, 132, 252, 0.45)',
    shortName: { ru: 'Jewelry', en: 'Jewelry' },
  },
  'custom-ai-skill': {
    orbitPct: 82,
    speedDeg: -6.2,
    startAngleDeg: 32,
    gradient: 'radial-gradient(circle at 30% 30%, #67E8F9, #0891B2 55%, #082F49 100%)',
    glow: '0 0 36px rgba(34, 211, 238, 0.55)',
    ring: 'rgba(34, 211, 238, 0.4)',
    shortName: { ru: 'AI Skill', en: 'AI Skill' },
  },
  'custom-ai-video': {
    orbitPct: 74,
    speedDeg: 7.1,
    startAngleDeg: 112,
    gradient: 'radial-gradient(circle at 32% 28%, #E9D5FF, #8B5CF6 52%, #1E1B4B 100%)',
    glow: '0 0 38px rgba(139, 92, 246, 0.65)',
    ring: 'rgba(139, 92, 246, 0.45)',
    shortName: { ru: 'AI-ролик', en: 'AI Video' },
  },
  'custom-website': {
    orbitPct: 86,
    speedDeg: -5.4,
    startAngleDeg: 184,
    gradient: 'radial-gradient(circle at 30% 30%, #A7F3D0, #22D3EE 45%, #312E81 100%)',
    glow: '0 0 36px rgba(34, 211, 238, 0.55)',
    ring: 'rgba(34, 211, 238, 0.35)',
    shortName: { ru: 'Сайт', en: 'Website' },
  },
  'custom-ai-image': {
    orbitPct: 78,
    speedDeg: 6.4,
    startAngleDeg: 252,
    gradient: 'radial-gradient(circle at 30% 30%, #FDE68A, #F472B6 48%, #4C1D95 100%)',
    glow: '0 0 38px rgba(244, 114, 182, 0.58)',
    ring: 'rgba(244, 114, 182, 0.42)',
    shortName: { ru: 'AI-картинка', en: 'AI Image' },
  },
};

export function PlanetWorksOrbit({
  title,
  subtitle,
  projects,
  language,
  selectedPlanetId,
  onSelectPlanet,
  onOpenModal,
  labels,
}: PlanetWorksOrbitProps) {
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [angles, setAngles] = useState<number[]>(() =>
    projects.map((p) => PLANET_STYLES[p.id].startAngleDeg),
  );
  const [playingInline, setPlayingInline] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const selectedProject = selectedPlanetId
    ? projects.find((p) => p.id === selectedPlanetId) ?? null
    : null;

  // Smooth orbit rotation for desktop (paused on hover, selection, hidden tab, or reduced motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || orbitPaused || selectedPlanetId) return;

    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      if (document.hidden) {
        last = now;
        rafId = requestAnimationFrame(step);
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.08);
      last = now;
      setAngles((prev) =>
        prev.map((ang, i) => {
          const speed = PLANET_STYLES[projects[i].id].speedDeg;
          return (ang + speed * dt + 360) % 360;
        }),
      );
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [orbitPaused, selectedPlanetId, projects]);

  // Stop inline audio if user closes or switches planet card
  useEffect(() => {
    if (!selectedProject || selectedProject.id !== 'custom-ai-video') {
      if (playingInline) {
        stopAndResetReelAudio();
        setPlayingInline(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlanetId]);

  const handleClosePlanet = () => {
    if (playingInline) {
      stopAndResetReelAudio();
      setPlayingInline(false);
    }
    onSelectPlanet(null);
  };

  const handlePlayInline = (project: PortfolioProject) => {
    if (!project.videoScenes?.length) return;
    startReelAudioSync(language, 0);
    setPlayingInline(true);
  };

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = Math.min(el.clientWidth * 0.88, 340);
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 relative overflow-hidden py-20 sm:py-28 border-t border-white/10"
    >
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F5F7FC]">
              {title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#AAB5C8]">
              {subtitle}
            </p>
          </div>
          <p className="hidden md:block text-xs text-[#22D3EE]">
            {labels.orbitHintLabel}
          </p>
        </div>

        {/* DESKTOP: Interactive Solar Orbit around Aidana's Photo + Camera Fly-in Card */}
        <div className="hidden md:block mt-12 relative">
          <div
            onMouseEnter={() => setOrbitPaused(true)}
            onMouseLeave={() => setOrbitPaused(false)}
            className="relative mx-auto w-full max-w-[780px] h-[520px] flex items-center justify-center"
          >
            {/* Elliptical Orbit Rings (zoom subtly when planet focused) */}
            <motion.div
              animate={{
                scale: selectedProject ? 1.18 : 1,
                opacity: selectedProject ? 0.25 : 1,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="absolute w-[74%] h-[68%] rounded-full border border-[#8B5CF6]/28" />
              <div className="absolute w-[88%] h-[82%] rounded-full border border-[#22D3EE]/24 border-dashed" />
              <div className="absolute w-[98%] h-[92%] rounded-full border border-white/10" />
            </motion.div>

            {/* Central Portrait Sun */}
            <motion.div
              animate={{
                scale: selectedProject ? 0.72 : 1,
                opacity: selectedProject ? 0.25 : 1,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-36 h-36 rounded-full p-[3px] bg-gradient-to-tr from-[#22D3EE] via-[#8B5CF6] to-[#C084FC] shadow-[0_0_65px_-8px_rgba(139,92,246,0.75)]"
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-[#05060D]">
                {portraitFailed ? (
                  <div className="w-full h-full flex items-center justify-center font-display text-lg font-semibold text-[#22D3EE]">
                    AN
                  </div>
                ) : (
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg"
                    alt="Айдана Ниязалиева"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-[50%_14%]"
                  />
                )}
              </div>
            </motion.div>

            {/* 4 Orbiting Interactive Planets */}
            {projects.map((project, idx) => {
              const style = PLANET_STYLES[project.id];
              const rad = (angles[idx] * Math.PI) / 180;
              const rx = 345 * (style.orbitPct / 88);
              const ry = 205 * (style.orbitPct / 88);
              const x = Math.cos(rad) * rx;
              const y = Math.sin(rad) * ry;
              const isSelected = selectedPlanetId === project.id;

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectPlanet(project.id)}
                  animate={{
                    x,
                    y,
                    scale: selectedProject ? (isSelected ? 1.25 : 0.65) : 1,
                    opacity: selectedProject ? (isSelected ? 0 : 0.18) : 1,
                  }}
                  transition={{
                    x: { duration: 0 },
                    y: { duration: 0 },
                    scale: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                    opacity: { duration: 0.35 },
                  }}
                  style={{
                    zIndex: Math.round(y) + 220,
                  }}
                  className="group absolute flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#22D3EE] rounded-full"
                >
                  <span
                    style={{
                      background: style.gradient,
                      boxShadow: style.glow,
                    }}
                    className="relative w-16 h-16 lg:w-[74px] lg:h-[74px] rounded-full border border-white/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-115"
                  >
                    <span
                      aria-hidden="true"
                      style={{ borderColor: style.ring }}
                      className="w-[138%] h-[34%] absolute rounded-full border rotate-[-18deg] pointer-events-none"
                    />
                    {project.videoScenes?.length ? (
                      <Play className="w-5 h-5 text-[#F5F7FC] fill-current ml-0.5" aria-hidden="true" />
                    ) : (
                      <span className="font-mono text-xs font-semibold text-[#F5F7FC]/95">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    )}
                  </span>

                  <span className="px-2.5 py-1 rounded-lg bg-[#05060D]/80 backdrop-blur-md border border-white/10 text-xs font-medium text-[#F5F7FC] whitespace-nowrap group-hover:border-[#22D3EE]/60 group-hover:text-[#22D3EE] transition-colors">
                    {project.title}
                  </span>
                </motion.button>
              );
            })}

            {/* Camera Fly-in Glass Planet Card */}
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, scale: 0.65, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.72, y: 12 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-4 sm:inset-x-6 z-30 mx-auto max-w-[680px] rounded-3xl border border-[#22D3EE]/45 bg-[#080C1C]/92 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_30px_90px_-20px_rgba(34,211,238,0.38)]"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs font-medium text-[#22D3EE]">
                        {selectedProject.category}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold text-[#F5F7FC]">
                        {selectedProject.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleClosePlanet}
                      aria-label={labels.closePlanetLabel}
                      className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-[#AAB5C8] hover:text-[#F5F7FC] hover:border-[#22D3EE] transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-7 relative rounded-2xl overflow-hidden">
                      {playingInline && selectedProject.videoScenes ? (
                        <div className="relative">
                          <EducationalVideoPlayer
                            scenes={selectedProject.videoScenes}
                            language={language}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              stopAndResetReelAudio();
                              setPlayingInline(false);
                            }}
                            aria-label={labels.closeVideoLabel}
                            className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-[#05060D]/85 border border-white/20 flex items-center justify-center text-[#F5F7FC] hover:border-[#22D3EE] cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="relative">
                          <ProjectVisual
                            imageSrc={selectedProject.imageSrc}
                            imageAlt={selectedProject.imageAlt}
                            title={selectedProject.title}
                            isVideo={false}
                            siteUrl={selectedProject.demoUrl}
                          />
                          {selectedProject.videoScenes?.length ? (
                            <button
                              type="button"
                              onClick={() => handlePlayInline(selectedProject)}
                              aria-label={labels.playVideoLabel}
                              className="absolute inset-0 flex items-center justify-center bg-[#05060D]/25 hover:bg-[#05060D]/35 transition-colors cursor-pointer"
                            >
                              <span className="w-14 h-14 rounded-full bg-[#05060D]/85 border border-[#22D3EE] flex items-center justify-center text-[#F5F7FC] shadow-[0_0_28px_rgba(34,211,238,0.5)]">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                              </span>
                            </button>
                          ) : null}
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-5 space-y-3 text-sm">
                      <div>
                        <span className="text-[11px] font-medium text-[#22D3EE]">
                          {labels.taskLabel}
                        </span>
                        <p className="mt-0.5 text-[#F5F7FC]">
                          {selectedProject.brief.task}
                        </p>
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#C084FC]">
                          {labels.toolLabel}
                        </span>
                        <p className="mt-0.5 text-[#F5F7FC]">
                          {selectedProject.brief.tool}
                        </p>
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#22D3EE]">
                          {labels.resultLabel}
                        </span>
                        <p className="mt-0.5 text-[#F5F7FC]">
                          {selectedProject.brief.result}
                        </p>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2">
                        {selectedProject.videoScenes?.length && !playingInline ? (
                          <button
                            type="button"
                            onClick={() => handlePlayInline(selectedProject)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#22D3EE] text-[#05060D] text-xs font-semibold hover:bg-[#67E8F9] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>{labels.playVideoLabel}</span>
                          </button>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => {
                            if (playingInline) {
                              stopAndResetReelAudio();
                              setPlayingInline(false);
                            }
                            onOpenModal(selectedProject);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#9D4EDD] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{labels.openCaseLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 pt-3.5 border-t border-white/10 text-xs sm:text-[13px] leading-relaxed text-[#AAB5C8]">
                    {selectedProject.processNote}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Planet Selector Bar for effortless keyboard / direct access */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {projects.map((project, idx) => {
              const active = selectedPlanetId === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onSelectPlanet(active ? null : project.id)
                  }
                  className={`px-4 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]'
                      : 'border-white/10 bg-[#0E1324]/60 text-[#AAB5C8] hover:border-white/30 hover:text-[#F5F7FC]'
                  }`}
                >
                  <span className="font-mono mr-1.5 opacity-75">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {PLANET_STYLES[project.id].shortName[language]}
                </button>
              );
            })}
          </div>

          {/* Directly visible concise descriptions for every work (tools, challenge, solution) */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project, idx) => {
              const active = selectedPlanetId === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectPlanet(project.id)}
                  className={`group rounded-2xl border p-5 text-left transition-all cursor-pointer backdrop-blur-xl flex flex-col gap-2 ${
                    idx === projects.length - 1 ? 'col-span-2 lg:col-span-2' : ''
                  } ${
                    active
                      ? 'border-[#22D3EE]/70 bg-[#0E162B]/85 shadow-[0_0_28px_-10px_rgba(34,211,238,0.45)]'
                      : 'border-white/10 bg-[#0E1324]/55 hover:border-[#8B5CF6]/55 hover:bg-[#0E1324]/80'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#F5F7FC] group-hover:text-[#22D3EE] transition-colors">
                      {project.title}
                    </h3>
                    <span className="font-mono tabular-nums text-[11px] text-[#22D3EE] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#AAB5C8]">
                    {project.processNote}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE (< 768px): Swipeable Planet Cards Carousel */}
        <div className="md:hidden mt-8 space-y-4">
          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4"
            style={{ scrollbarWidth: 'none' }}
          >
            {projects.map((project) => {
              const isVideoCard = Boolean(project.videoScenes?.length);
              const isInlineActive =
                playingInline && selectedPlanetId === project.id;

              return (
                <article
                  key={project.id}
                  className="snap-center shrink-0 w-[86vw] max-w-[335px] rounded-3xl border border-white/12 bg-[#0E1324]/75 backdrop-blur-xl p-4 flex flex-col gap-4"
                >
                  <div className="relative rounded-2xl overflow-hidden">
                    {isInlineActive && project.videoScenes ? (
                      <div className="relative">
                        <EducationalVideoPlayer
                          scenes={project.videoScenes}
                          language={language}
                        />
                        <button
                          type="button"
                          onClick={handleClosePlanet}
                          aria-label={labels.closeVideoLabel}
                          className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-[#05060D]/85 border border-white/20 flex items-center justify-center text-[#F5F7FC]"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="relative">
                        <ProjectVisual
                          imageSrc={project.imageSrc}
                          imageAlt={project.imageAlt}
                          title={project.title}
                          isVideo={false}
                          siteUrl={project.demoUrl}
                        />
                        {isVideoCard && (
                          <button
                            type="button"
                            onClick={() => {
                              onSelectPlanet(project.id);
                              handlePlayInline(project);
                            }}
                            aria-label={labels.playVideoLabel}
                            className="absolute inset-0 flex items-center justify-center bg-[#05060D]/25 cursor-pointer"
                          >
                            <span className="w-14 h-14 rounded-full bg-[#05060D]/85 border border-[#22D3EE] flex items-center justify-center text-[#F5F7FC] shadow-[0_0_24px_rgba(34,211,238,0.5)]">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-[#F5F7FC]">
                      {project.title}
                    </h3>
                    <div className="space-y-2 text-xs leading-relaxed">
                      <p>
                        <span className="text-[#22D3EE] font-medium">
                          {labels.taskLabel}:{' '}
                        </span>
                        <span className="text-[#F5F7FC]/90">
                          {project.brief.task}
                        </span>
                      </p>
                      <p>
                        <span className="text-[#C084FC] font-medium">
                          {labels.toolLabel}:{' '}
                        </span>
                        <span className="text-[#F5F7FC]/90">
                          {project.brief.tool}
                        </span>
                      </p>
                      <p>
                        <span className="text-[#22D3EE] font-medium">
                          {labels.resultLabel}:{' '}
                        </span>
                        <span className="text-[#F5F7FC]/90">
                          {project.brief.result}
                        </span>
                      </p>
                    </div>
                    <p className="pt-2.5 border-t border-white/10 text-xs leading-relaxed text-[#AAB5C8]">
                      {project.processNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (isInlineActive) {
                        stopAndResetReelAudio();
                        setPlayingInline(false);
                      }
                      onOpenModal(project);
                    }}
                    className="mt-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#9D4EDD] transition-colors cursor-pointer"
                  >
                    <span>{labels.openCaseLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full border border-white/15 bg-[#0E1324]/70 flex items-center justify-center text-[#F5F7FC] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Next project"
              className="w-10 h-10 rounded-full border border-white/15 bg-[#0E1324]/70 flex items-center justify-center text-[#F5F7FC] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
