import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectId, TrainingTopic } from '../data/portfolioData';

interface LearningNodesProps {
  title: string;
  subtitle: string;
  hint: string;
  topics: TrainingTopic[];
  onOpenProject: (id: ProjectId) => void;
}

// Authentic constellation star positions inside 1000x260 viewBox
const DESKTOP_COORDS = [
  { x: 100, y: 175 },
  { x: 300, y: 78 },
  { x: 500, y: 162 },
  { x: 700, y: 70 },
  { x: 900, y: 155 },
];

export function LearningNodes({
  title,
  subtitle,
  hint,
  topics,
  onOpenProject,
}: LearningNodesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 42%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const pathD = DESKTOP_COORDS.map(
    (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`,
  ).join(' ');

  return (
    <section
      id="training"
      ref={sectionRef}
      className="scroll-mt-20 py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-wide text-[#22D3EE]">
            {subtitle}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F5F7FC]">
            {title}
          </h2>
        </div>

        {/* Desktop Constellation Map */}
        <div className="hidden lg:block mt-14 relative h-[280px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 260"
            preserveAspectRatio="none"
            className="w-full h-full absolute inset-0 overflow-visible pointer-events-none"
          >
            <defs>
              <linearGradient id="constellation-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
            <path
              d={pathD}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <motion.path
              d={pathD}
              fill="none"
              stroke="url(#constellation-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: lineProgress }}
            />
          </svg>

          {topics.map((topic, idx) => {
            const coord = DESKTOP_COORDS[idx] ?? DESKTOP_COORDS[0];
            const style = {
              left: `${(coord.x / 1000) * 100}%`,
              top: `${(coord.y / 260) * 100}%`,
            };

            const content = (
              <>
                <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#05060D]/90 border border-[#22D3EE]/70 shadow-[0_0_26px_rgba(34,211,238,0.55)] font-mono tabular-nums text-xs font-semibold text-[#F5F7FC] transition-all duration-300 group-hover:scale-115 group-hover:border-[#C084FC] group-hover:shadow-[0_0_34px_rgba(139,92,246,0.75)]">
                  {topic.index}
                </span>
                <span className="mt-3 text-sm font-semibold text-[#F5F7FC] whitespace-nowrap group-hover:text-[#22D3EE] transition-colors">
                  {topic.title}
                </span>
                {topic.linkedProjectId && (
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#C084FC] group-hover:text-[#22D3EE] transition-colors whitespace-nowrap">
                    <span>{hint}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                )}
              </>
            );

            return topic.linkedProjectId ? (
              <motion.button
                key={topic.index}
                type="button"
                style={style}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onOpenProject(topic.linkedProjectId!)}
                className="group absolute -translate-x-1/2 -translate-y-6 flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#22D3EE] rounded-2xl p-1"
              >
                {content}
              </motion.button>
            ) : (
              <motion.div
                key={topic.index}
                style={style}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group absolute -translate-x-1/2 -translate-y-6 flex flex-col items-center p-1"
              >
                {content}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Constellation */}
        <div className="lg:hidden mt-10 relative pl-14">
          <div
            aria-hidden="true"
            className="absolute left-5 top-5 bottom-5 w-[2px] bg-white/12"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineProgress }}
            className="absolute left-5 top-5 bottom-5 w-[2px] origin-top bg-gradient-to-b from-[#22D3EE] via-[#8B5CF6] to-[#22D3EE]"
          />

          <div className="space-y-4">
            {topics.map((topic, idx) =>
              topic.linkedProjectId ? (
                <motion.button
                  key={topic.index}
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => onOpenProject(topic.linkedProjectId!)}
                  className="group relative w-full rounded-2xl border border-white/10 bg-[#0E1324]/65 backdrop-blur-xl px-4 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <span className="absolute -left-14 w-10 h-10 rounded-full bg-[#05060D] border border-[#22D3EE]/70 shadow-[0_0_22px_rgba(34,211,238,0.5)] flex items-center justify-center font-mono tabular-nums text-xs font-semibold text-[#F5F7FC]">
                    {topic.index}
                  </span>
                  <span className="text-base font-medium text-[#F5F7FC] group-hover:text-[#22D3EE] transition-colors">
                    {topic.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#C084FC] shrink-0" />
                </motion.button>
              ) : (
                <motion.div
                  key={topic.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative rounded-2xl border border-white/10 bg-[#0E1324]/55 backdrop-blur-xl px-4 py-4"
                >
                  <span className="absolute -left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#05060D] border border-[#8B5CF6]/70 shadow-[0_0_22px_rgba(139,92,246,0.5)] flex items-center justify-center font-mono tabular-nums text-xs font-semibold text-[#F5F7FC]">
                    {topic.index}
                  </span>
                  <span className="text-base font-medium text-[#F5F7FC]">
                    {topic.title}
                  </span>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
