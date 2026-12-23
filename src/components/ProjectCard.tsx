import { useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, PortfolioProject } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { EducationalVideoPlayer } from './EducationalVideoPlayer';
import { startReelAudioSync, stopAndResetReelAudio } from '../utils/reelAudio';

interface ProjectCardProps {
  project: PortfolioProject;
  language: Language;
  index: number;
  labels: {
    taskLabel: string;
    toolLabel: string;
    resultLabel: string;
    openCaseLabel: string;
    playVideoLabel: string;
    closeVideoLabel: string;
    tapHintLabel: string;
  };
  onOpenModal: (project: PortfolioProject) => void;
}

export function ProjectCard({
  project,
  language,
  index,
  labels,
  onOpenModal,
}: ProjectCardProps) {
  const [revealed, setRevealed] = useState(false);
  const [playingInline, setPlayingInline] = useState(false);

  const hasVideo = Boolean(project.videoScenes && project.videoScenes.length > 0);

  const handlePlayInline = (e: React.MouseEvent) => {
    e.stopPropagation();
    startReelAudioSync(language, 0);
    setPlayingInline(true);
    setRevealed(false);
  };

  const handleCloseInline = (e: React.MouseEvent) => {
    e.stopPropagation();
    stopAndResetReelAudio();
    setPlayingInline(false);
  };

  const handleCardToggle = () => {
    if (playingInline) return;
    setRevealed((prev) => !prev);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => {
        if (!playingInline && window.matchMedia('(hover: hover)').matches) {
          setRevealed(true);
        }
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(hover: hover)').matches) {
          setRevealed(false);
        }
      }}
      className="group relative rounded-3xl border border-white/10 bg-[#0E1324]/60 backdrop-blur-xl p-4 sm:p-5 flex flex-col gap-4 transition-all duration-300 hover:border-[#22D3EE]/50 hover:shadow-[0_24px_60px_-24px_rgba(34,211,238,0.28)]"
    >
      {/* Visual Area — Plays video directly inline when activated */}
      <div className="relative rounded-2xl overflow-hidden">
        {playingInline && project.videoScenes ? (
          <div className="relative">
            <EducationalVideoPlayer
              scenes={project.videoScenes}
              language={language}
            />
            <button
              type="button"
              onClick={handleCloseInline}
              aria-label={labels.closeVideoLabel}
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#05060D]/85 border border-white/20 text-[#F5F7FC] hover:border-[#22D3EE] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div
            role="button"
            tabIndex={0}
            aria-expanded={revealed}
            onClick={handleCardToggle}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCardToggle();
              }
            }}
            className="relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[#22D3EE] rounded-2xl overflow-hidden"
          >
            <ProjectVisual
              imageSrc={project.imageSrc}
              imageAlt={project.imageAlt}
              title={project.title}
              isVideo={false}
              siteUrl={project.demoUrl}
            />

            {/* Video direct play button */}
            {hasVideo && !revealed && (
              <button
                type="button"
                onClick={handlePlayInline}
                aria-label={labels.playVideoLabel}
                className="absolute inset-0 z-10 flex items-center justify-center bg-[#05060D]/20 hover:bg-[#05060D]/35 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#05060D]/80 backdrop-blur-md border border-[#22D3EE]/80 text-[#F5F7FC] shadow-[0_0_32px_rgba(34,211,238,0.45)] transition-transform duration-300 hover:scale-110">
                  <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                </span>
              </button>
            )}

            {/* Hover / Tap Reveal: Задача → Инструмент → Результат */}
            <AnimatePresence>
              {revealed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 z-20 bg-[#05060D]/90 backdrop-blur-lg p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3 text-sm leading-relaxed overflow-y-auto">
                    <div>
                      <span className="text-[11px] font-medium text-[#22D3EE]">
                        {labels.taskLabel}
                      </span>
                      <p className="mt-0.5 text-[#F5F7FC]">{project.brief.task}</p>
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#C084FC]">
                        {labels.toolLabel}
                      </span>
                      <p className="mt-0.5 text-[#F5F7FC]">{project.brief.tool}</p>
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#22D3EE]">
                        {labels.resultLabel}
                      </span>
                      <p className="mt-0.5 text-[#F5F7FC]">
                        {project.brief.result}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
                    {hasVideo && (
                      <button
                        type="button"
                        onClick={handlePlayInline}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#22D3EE] text-[#05060D] text-xs font-semibold hover:bg-[#67E8F9] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>{labels.playVideoLabel}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenModal(project);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#9D4EDD] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{labels.openCaseLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Minimal Card Footer */}
      <div className="px-1 flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-lg sm:text-xl font-semibold text-[#F5F7FC] group-hover:text-[#22D3EE] transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-[#AAB5C8]">
            {project.tools.join(' · ')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (playingInline) {
              stopAndResetReelAudio();
              setPlayingInline(false);
            }
            onOpenModal(project);
          }}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-xs font-medium text-[#F5F7FC] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{labels.openCaseLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}
