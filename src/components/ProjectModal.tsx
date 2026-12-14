import { useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, PortfolioProject } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { EducationalVideoPlayer } from './EducationalVideoPlayer';
import { CourseWebsiteShowcase } from './CourseWebsiteShowcase';

interface ProjectModalProps {
  project: PortfolioProject | null;
  language: Language;
  labels: {
    roleLabel: string;
    problemLabel: string;
    architectureLabel: string;
    contributionLabel: string;
    constraintsLabel: string;
    outcomeLabel: string;
    toolsLabel: string;
    statusLabel: string;
    interactiveLabel: string;
    closeModalLabel: string;
  };
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({
  project,
  language,
  labels,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [activeAuditIdx, setActiveAuditIdx] = useState(0);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [activeSpecIdx, setActiveSpecIdx] = useState(0);

  useEffect(() => {
    setActiveAuditIdx(0);
    setActiveSkillIdx(0);
    setActiveSpecIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeAuditCase = project.auditCases?.[activeAuditIdx];
  const activeSkillExample = project.skillExamples?.[activeSkillIdx];
  const activeSpecTab = project.specTabs?.[activeSpecIdx];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1020]/85 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className={`relative w-full ${
          project.websitePreview ? 'max-w-5xl' : 'max-w-3xl'
        } max-h-[92vh] overflow-y-auto rounded-2xl bg-[#121A2B] border border-[#29344A] p-5 sm:p-8 text-[#F5F7FC] shadow-2xl`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#AAB5C8] tracking-wide">
              <span>{project.category}</span>
              <span className="mx-2 text-[#54D6E8]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#B7A1FF]">{project.status}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 text-lg sm:text-2xl font-semibold text-[#F5F7FC] tracking-tight"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.closeModalLabel}
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#29344A] bg-[#182338] text-[#AAB5C8] hover:text-[#F5F7FC] hover:border-[#54D6E8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {project.demoUrl && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B1020] border border-[#29344A] px-4 py-3">
            <span className="text-xs text-[#AAB5C8] truncate">
              {project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{language === 'ru' ? 'Перейти на сайт' : 'Open Live Site'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Visual / Playable Video / Live Interactive Website Showcase */}
        <div className="mt-5">
          {project.websitePreview ? (
            <CourseWebsiteShowcase language={language} />
          ) : project.videoScenes && project.videoScenes.length > 0 ? (
            <EducationalVideoPlayer
              scenes={project.videoScenes}
              language={language}
            />
          ) : (
            <ProjectVisual
              imageSrc={project.imageSrc}
              imageAlt={project.imageAlt}
              title={project.title}
              siteUrl={project.demoUrl}
            />
          )}
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F5F7FC]/90">
          {project.fullDescription}
        </p>

        {/* Full Scope of Work Completed */}
        {project.workBreakdown && project.workBreakdown.length > 0 && (
          <div className="mt-6 pt-6 border-t border-[#29344A] space-y-4">
            <h4 className="text-sm sm:text-base font-semibold text-[#F5F7FC]">
              {language === 'ru'
                ? 'Что было проделано в проекте'
                : 'Complete Scope of Work Done'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {project.workBreakdown.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-[#182338] border border-[#29344A] p-4 space-y-1.5"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#54D6E8]">
                      {item.step}
                    </span>
                    <h5 className="text-sm font-semibold text-[#F5F7FC]">
                      {item.title}
                    </h5>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#AAB5C8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Document Audit Examples */}
        {project.auditCases && activeAuditCase && (
          <div className="mt-6 pt-6 border-t border-[#29344A] space-y-4">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#0B1020] border border-[#29344A]">
              {project.auditCases.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={idx === activeAuditIdx}
                  onClick={() => setActiveAuditIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    idx === activeAuditIdx
                      ? 'bg-[#182338] text-[#54D6E8]'
                      : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeAuditCase.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#182338] border border-[#29344A] p-4 sm:p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h4 className="text-sm font-semibold text-[#F5F7FC]">
                    {activeAuditCase.documentType}
                  </h4>
                  <span className="text-xs text-[#B7A1FF]">
                    {activeAuditCase.sampleDataBadge}
                  </span>
                </div>

                <div className="rounded-lg bg-[#0B1020] border border-[#29344A] p-3.5">
                  <div className="text-xs font-medium text-[#AAB5C8]">
                    {language === 'ru' ? 'Исходный фрагмент' : 'Input Excerpt'}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#F5F7FC]/85 leading-relaxed">
                    {activeAuditCase.inputExcerpt}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-medium text-[#54D6E8]">
                    {language === 'ru'
                      ? 'Выявленные несоответствия'
                      : 'Identified Discrepancies'}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#F5F7FC]/90">
                    {activeAuditCase.findings.map((finding) => (
                      <li key={finding} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-[#8B5CF6] shrink-0"
                        >
                          —
                        </span>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#29344A]">
                  <p className="text-xs sm:text-sm font-medium text-[#54D6E8]">
                    {activeAuditCase.conclusion}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Interactive AI Skill Examples */}
        {project.skillExamples && activeSkillExample && (
          <div className="mt-6 pt-6 border-t border-[#29344A] space-y-4">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#0B1020] border border-[#29344A]">
              {project.skillExamples.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={idx === activeSkillIdx}
                  onClick={() => setActiveSkillIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    idx === activeSkillIdx
                      ? 'bg-[#182338] text-[#54D6E8]'
                      : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkillExample.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#182338] border border-[#29344A] p-4 sm:p-5 space-y-3.5"
              >
                <div>
                  <div className="text-xs font-medium text-[#B7A1FF]">
                    {language === 'ru' ? 'Инструкция скилла' : 'Skill Instruction'}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#F5F7FC]/90 leading-relaxed">
                    {activeSkillExample.roleInstruction}
                  </p>
                </div>

                <div className="rounded-lg bg-[#0B1020] border border-[#29344A] p-3.5">
                  <div className="text-xs font-medium text-[#AAB5C8]">
                    {language === 'ru' ? 'Пример запроса' : 'Sample Input'}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#F5F7FC]/85">
                    {activeSkillExample.sampleInput}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-medium text-[#54D6E8]">
                    {language === 'ru'
                      ? 'Структурированный результат'
                      : 'Structured Output'}
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#F5F7FC]/90">
                    {activeSkillExample.sampleOutput.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Interactive Spec / Architecture Tabs */}
        {project.specTabs && activeSpecTab && (
          <div className="mt-6 pt-6 border-t border-[#29344A] space-y-4">
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#0B1020] border border-[#29344A]">
              {project.specTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={idx === activeSpecIdx}
                  onClick={() => setActiveSpecIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    idx === activeSpecIdx
                      ? 'bg-[#182338] text-[#54D6E8]'
                      : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpecTab.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-[#182338] border border-[#29344A] p-4 sm:p-5 space-y-3"
              >
                <p className="text-sm font-medium text-[#F5F7FC]">
                  {activeSpecTab.summary}
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#AAB5C8]">
                  {activeSpecTab.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#54D6E8] shrink-0"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-[#29344A] grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <h4 className="text-xs font-semibold text-[#AAB5C8] tracking-wide">
              {labels.roleLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FC]">
              {project.role}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#AAB5C8] tracking-wide">
              {labels.toolsLabel}
            </h4>
            <p className="mt-1.5 text-sm font-medium text-[#54D6E8]">
              {project.tools.join(' · ')}
            </p>
            {project.toolsNote && (
              <p className="mt-1 text-xs leading-relaxed text-[#AAB5C8]">
                {project.toolsNote}
              </p>
            )}
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#AAB5C8] tracking-wide">
              {labels.problemLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FC]/90">
              {project.problem}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#AAB5C8] tracking-wide">
              {labels.architectureLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FC]/90">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#AAB5C8] tracking-wide">
              {labels.contributionLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FC]">
              {project.contribution}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#AAB5C8] tracking-wide">
              {labels.constraintsLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#AAB5C8]">
              {project.constraints}
            </p>
          </div>

          <div className="sm:col-span-2 rounded-xl bg-[#0B1020] border border-[#29344A] p-4">
            <h4 className="text-xs font-semibold text-[#54D6E8] tracking-wide">
              {labels.outcomeLabel}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F7FC]">
              {project.verifiableOutcome}
            </p>
          </div>
        </div>

        {project.repoUrl && (
          <div className="mt-6 pt-5 border-t border-[#29344A] flex flex-wrap gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#29344A] bg-[#182338] text-[#F5F7FC] text-sm font-medium hover:border-[#54D6E8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
