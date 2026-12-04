import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Award, Briefcase, Globe2, Sparkles } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 85%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="trajetoria" className="relative py-24 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-sky-400">
            04. LINHA DO TEMPO EXECUTIVA &amp; HACKATHONS
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Duas décadas construindo operações, mercados e tecnologia
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Da liderança comercial B2B/B2G no setor médico-hospitalar à vivência internacional na
            Nova Zelândia, premiações em hackathons e arquitetura de sistemas de IA.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative mt-12 pl-6 sm:pl-10">
          {/* Static Background Rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-white/[0.08]"
          />

          {/* Scroll-Animated Champagne Gold Progress Rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-amber-400 via-sky-400 to-amber-500"
          />

          <div className="space-y-8">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const Icon =
                entry.period === '2024'
                  ? Award
                  : entry.period === '2019 — 2022'
                    ? Globe2
                    : entry.period === '2025 — 2026'
                      ? Sparkles
                      : Briefcase;

              const isGold = entry.accent === 'gold';
              const isCyan = entry.accent === 'cyan';

              return (
                <motion.article
                  key={entry.period}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Node Marker on Vertical Rail */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-[23px] sm:-left-[33px] top-6 flex h-7 w-7 items-center justify-center rounded-lg border bg-[#060911] ${
                      isGold
                        ? 'border-amber-400/60 text-amber-300'
                        : isCyan
                          ? 'border-sky-400/60 text-sky-300'
                          : 'border-white/20 text-slate-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>

                  <div className="glass-obsidian rounded-2xl p-6 sm:p-7 transition-colors duration-200 hover:border-white/20">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <span
                        className={`font-mono text-xs font-semibold tracking-wider tabular-nums ${
                          isGold
                            ? 'text-amber-400'
                            : isCyan
                              ? 'text-sky-400'
                              : 'text-slate-400'
                        }`}
                      >
                        {entry.period}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {entry.organization}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold text-slate-50 sm:text-xl">
                      {entry.role}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {entry.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4">
                      {entry.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm ${
                              isCyan ? 'bg-sky-400' : 'bg-amber-400'
                            }`}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
