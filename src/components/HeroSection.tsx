import { useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Compass, Github, Linkedin } from 'lucide-react';
import HeroCanvas3D from './HeroCanvas3D';
import { HERO_KPIS } from '../data/portfolioData';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.45, 0.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-10"
    >
      {/* Procedural Three.js Fullscreen Background */}
      <motion.div
        style={{ scale: canvasScale, opacity: canvasOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <HeroCanvas3D scrollProgressRef={scrollProgressRef} />
      </motion.div>

      {/* Contrast Scrim & Subtle Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 72% 42%, rgba(6,9,17,0.12) 0%, rgba(6,9,17,0.74) 55%, rgba(6,9,17,0.96) 100%), linear-gradient(180deg, rgba(6,9,17,0.65) 0%, rgba(6,9,17,0.2) 40%, rgba(6,9,17,0.95) 100%)',
        }}
      />

      {/* Foreground Hero Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-3xl">
          {/* Availability Indicator */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-md border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-emerald-300">
              DISPONÍVEL PARA ESTRATÉGIA COMERCIAL B2B/B2G, GROWTH &amp; ARQUITETURA IA
            </span>
          </div>

          {/* Primary Headline */}
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Negócios de alta complexidade escalados com{' '}
            <span className="text-gold-metallic">
              Engenharia de Software &amp; Inteligência Artificial.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            20 anos de liderança comercial e negociações B2B/B2G combinados à construção ponta a
            ponta de plataformas SaaS, agentes autônomos de IA e inteligência de dados — da tese de
            receita ao deploy em produção.
          </p>

          {/* Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#ecossistema"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(217,119,6,0.28)] transition-all duration-200 hover:from-amber-500 hover:to-amber-400 hover:shadow-[0_0_34px_rgba(251,191,36,0.38)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>Explorar Ecossistema</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#matriz-d3"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-sky-400/30 bg-[#0e1422]/85 px-5 py-2.5 text-sm font-medium text-sky-200 transition-colors duration-200 hover:border-sky-400/60 hover:bg-sky-950/50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Compass className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>Matriz D3.js</span>
            </a>

            <a
              href="https://github.com/gersg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 bg-[#0e1422]/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-amber-500/40 hover:text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub (@gersg)</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href="https://linkedin.com/in/gersg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 bg-[#0e1422]/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-amber-500/40 hover:text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* 4 KPI Cards Strip at Base of Hero */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_KPIS.map((kpi, idx) => (
            <motion.div
              key={kpi.value}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="glass-obsidian-solid rounded-xl p-5 transition-colors duration-200 hover:border-amber-500/35"
            >
              <div className="font-mono text-xl font-semibold tracking-tight text-amber-400 tabular-nums sm:text-2xl">
                {kpi.value}
              </div>
              <div className="mt-1.5 text-sm font-medium leading-snug text-slate-100">
                {kpi.label}
              </div>
              <div className="mt-2 font-mono text-[11px] leading-relaxed text-slate-400">
                {kpi.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
