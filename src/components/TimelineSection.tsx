import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';

const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 85%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="trajetoria" className="relative py-28 sm:py-36 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#CBD5E1]/60" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#CBD5E1] uppercase">
              Linha do Tempo Executiva &amp; Hackathons
            </span>
          </div>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
            Duas décadas construindo operações,{' '}
            <span className="font-editorial italic font-medium text-[#F3D89B] text-[1.1em]">
              mercados e tecnologia
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            Da liderança comercial B2B/B2G no setor médico-hospitalar à vivência internacional na
            Nova Zelândia, premiações em hackathons e arquitetura de sistemas de IA.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative mt-14 pl-6 sm:pl-12">
          {/* Static Background Rail */}
          <div
            aria-hidden="true"
            className="absolute left-1.5 sm:left-3 top-3 bottom-3 w-px bg-white/[0.08]"
          />

          {/* Scroll-Animated Champagne-to-Platinum Progress Rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-1.5 sm:left-3 top-3 bottom-3 w-px bg-gradient-to-b from-[#E2B86B] via-[#F3D89B] to-[#CBD5E1]"
          />

          <div className="divide-y divide-white/[0.06]">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isGold = entry.accent === 'gold';
              const isPlatinum = entry.accent === 'cyan';

              return (
                <motion.article
                  key={entry.period}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: LUXURY_EASE,
                  }}
                  className="relative py-8 first:pt-2 last:pb-2"
                >
                  {/* Precision Pinpoint Marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[40px] top-10 first:top-4 h-2.5 w-2.5 rotate-45 border bg-[#09090B] ${
                      isGold
                        ? 'border-[#E2B86B] bg-[#E2B86B]/25'
                        : isPlatinum
                          ? 'border-[#CBD5E1] bg-[#CBD5E1]/20'
                          : 'border-[#71717A]'
                    }`}
                  />

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                      <div
                        className={`font-mono text-xs font-semibold tracking-wider tabular-nums ${
                          isGold
                            ? 'text-[#F3D89B]'
                            : isPlatinum
                              ? 'text-[#CBD5E1]'
                              : 'text-[#A1A1AA]'
                        }`}
                      >
                        {entry.period}
                      </div>
                      <div className="mt-1.5 font-mono text-xs leading-relaxed text-[#71717A]">
                        {entry.organization}
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
                        {entry.role}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {entry.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {entry.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-px w-3 shrink-0 ${
                                isPlatinum ? 'bg-[#CBD5E1]/70' : 'bg-[#E2B86B]/75'
                              }`}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
