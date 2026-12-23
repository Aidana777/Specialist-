import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Rocket } from 'lucide-react';
import { ProcessStep } from '../data/portfolioData';

interface WorkProcessRocketProps {
  title: string;
  steps: ProcessStep[];
}

export function WorkProcessRocket({ title, steps }: WorkProcessRocketProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 82%', 'center 42%'],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const rocketLeft = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const rocketTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="scroll-mt-20 py-20 sm:py-28 border-t border-white/10"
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

        {/* Desktop: Horizontal Flight Track with Scroll-Driven Rocket */}
        <div className="hidden md:block mt-16 relative">
          <div className="relative h-12 flex items-center mx-10">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 h-[2px] bg-white/12 rounded-full"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleX: progress }}
              className="absolute inset-x-0 h-[2.5px] origin-left rounded-full bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#22D3EE] shadow-[0_0_16px_rgba(34,211,238,0.65)]"
            />
            {/* Flying Rocket */}
            <motion.div
              aria-hidden="true"
              style={{ left: rocketLeft }}
              className="absolute -translate-x-1/2 z-20 w-10 h-10 rounded-full bg-[#05060D] border border-[#22D3EE] shadow-[0_0_24px_rgba(34,211,238,0.75)] flex items-center justify-center"
            >
              <Rocket className="w-4 h-4 text-[#F5F7FC] rotate-45" />
            </motion.div>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-6 relative z-10">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-white/10 bg-[#0E1324]/55 backdrop-blur-xl p-5 text-center space-y-2"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-[#22D3EE]">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-[#F5F7FC]">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical Flight Track with Scroll-Driven Rocket */}
        <div className="md:hidden mt-10 relative pl-14">
          <div className="absolute left-5 top-4 bottom-4 w-[2px] bg-white/12 rounded-full">
            <motion.div
              aria-hidden="true"
              style={{ scaleY: progress }}
              className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#22D3EE] via-[#8B5CF6] to-[#22D3EE]"
            />
            <motion.div
              aria-hidden="true"
              style={{ top: rocketTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#05060D] border border-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.75)] flex items-center justify-center z-20"
            >
              <Rocket className="w-4 h-4 text-[#F5F7FC] rotate-[135deg]" />
            </motion.div>
          </div>

          <div className="space-y-4">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-white/10 bg-[#0E1324]/60 backdrop-blur-xl px-5 py-4 flex items-center gap-3.5"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-[#22D3EE]">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#F5F7FC]">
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
