import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ProcessStep } from '../data/portfolioData';

interface WorkProcessLineProps {
  title: string;
  steps: ProcessStep[];
}

export function WorkProcessLine({ title, steps }: WorkProcessLineProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 45%'],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="scroll-mt-20 py-20 sm:py-28 bg-[#080B18]/80 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F5F7FC]"
        >
          {title}
        </motion.h2>

        {/* Desktop horizontal scroll-filling line */}
        <div className="hidden md:block mt-14 relative">
          <div
            aria-hidden="true"
            className="absolute top-6 left-10 right-10 h-[2px] bg-white/10 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute top-6 left-10 right-10 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#22D3EE] shadow-[0_0_16px_rgba(34,211,238,0.6)]"
          />

          <div className="grid grid-cols-4 gap-6 relative z-10">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-start gap-4"
              >
                <span className="w-12 h-12 rounded-full bg-[#05060D] border border-[#22D3EE]/60 shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)] flex items-center justify-center font-mono tabular-nums text-xs font-semibold text-[#F5F7FC]">
                  {item.step}
                </span>
                <h3 className="text-lg lg:text-xl font-semibold text-[#F5F7FC]">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical scroll-filling line */}
        <div className="md:hidden mt-10 relative pl-14">
          <div
            aria-hidden="true"
            className="absolute left-5 top-5 bottom-5 w-[2px] bg-white/10 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute left-5 top-5 bottom-5 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-[#8B5CF6] to-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.55)]"
          />

          <div className="space-y-6">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative py-2 flex items-center"
              >
                <span className="absolute -left-14 w-10 h-10 rounded-full bg-[#05060D] border border-[#22D3EE]/60 shadow-[0_0_20px_-6px_rgba(34,211,238,0.55)] flex items-center justify-center font-mono tabular-nums text-xs font-semibold text-[#F5F7FC]">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-[#F5F7FC]">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
