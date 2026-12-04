import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Compass, Github, Linkedin } from 'lucide-react';
import { HERO_KPIS } from '../data/portfolioData';

const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const ledgerY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Foreground Editorial Hero Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Refined Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-md border border-emerald-400/25 bg-emerald-950/25 px-3 py-1.5"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10.5px] font-medium tracking-[0.13em] text-emerald-300/95">
              DISPONÍVEL PARA ESTRATÉGIA COMERCIAL B2B/B2G, GROWTH &amp; ARQUITETURA IA
            </span>
          </motion.div>

          {/* Primary Headline with Staggered Reveal */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
            className="text-balance text-3xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]"
          >
            Negócios de alta complexidade escalados com{' '}
            <span className="text-champagne-gradient">
              Engenharia de Software &amp; Inteligência Artificial.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]"
          >
            20 anos de liderança comercial e negociações B2B/B2G combinados à construção ponta a
            ponta de plataformas SaaS, agentes autônomos de IA e inteligência de dados — da tese de
            receita ao deploy em produção.
          </motion.p>

          {/* Focused Action Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#ecossistema"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E2B86B] px-5 py-2.5 text-sm font-semibold text-[#09090B] shadow-[0_0_28px_rgba(226,184,107,0.2)] transition-all duration-200 hover:bg-[#F3D89B] hover:shadow-[0_0_34px_rgba(243,216,155,0.3)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D89B]"
            >
              <span>Explorar Ecossistema</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#matriz-d3"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/12 bg-[#111114]/85 px-4 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors duration-200 hover:border-[#E2B86B]/55 hover:text-[#F3D89B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
            >
              <Compass className="h-4 w-4 text-[#E2B86B]" aria-hidden="true" />
              <span>Matriz D3.js</span>
            </a>

            <span aria-hidden="true" className="hidden h-5 w-px bg-white/15 sm:inline-block" />

            <div className="flex items-center gap-5">
              <a
                href="https://github.com/gersg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-[#F3D89B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B] rounded px-1"
              >
                <Github className="h-4 w-4 text-[#71717A]" aria-hidden="true" />
                <span>GitHub (@gersg)</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
              </a>

              <a
                href="https://linkedin.com/in/gersg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-[#F3D89B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B] rounded px-1"
              >
                <Linkedin className="h-4 w-4 text-[#71717A]" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Architectural Hairline KPI Ledger */}
      <motion.div
        style={{ y: ledgerY }}
        className="relative z-10 mx-auto mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: LUXURY_EASE }}
          className="grid grid-cols-1 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#111114]/88 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {HERO_KPIS.map((kpi) => (
            <div
              key={kpi.value}
              className="px-6 py-5 transition-colors duration-200 hover:bg-white/[0.025]"
            >
              <div className="font-mono text-lg font-semibold tracking-tight text-[#F3D89B] tabular-nums sm:text-xl">
                {kpi.value}
              </div>
              <div className="mt-1.5 text-sm font-medium leading-snug text-[#FAFAFA]">
                {kpi.label}
              </div>
              <div className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#71717A]">
                {kpi.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
