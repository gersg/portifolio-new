import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { ECOSYSTEM_CASES, type EcosystemCase } from '../data/portfolioData';

interface SpotlightCardProps {
  item: EcosystemCase;
  index: number;
  onOpenModal: (item: EcosystemCase) => void;
}

function SpotlightCard({ item, index, onOpenModal }: SpotlightCardProps) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const spotlightColor =
    item.accent === 'gold' ? 'rgba(251, 191, 36, 0.14)' : 'rgba(56, 189, 248, 0.14)';

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className="glass-obsidian group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 transition-colors duration-200 hover:border-amber-500/35"
    >
      {/* Radial Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${cursor.x}px ${cursor.y}px, ${spotlightColor}, transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        {/* Clean Unboxed Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
          <span className={item.accent === 'gold' ? 'text-amber-400' : 'text-sky-400'}>
            {item.category}
          </span>
          <span className="tabular-nums text-slate-400">{item.period}</span>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
          {item.title}
        </h3>

        <p className="mt-1.5 text-sm font-medium text-slate-200">{item.tagline}</p>

        <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.description}</p>
      </div>

      {/* Footer: Stack Metadata + Architecture Trigger */}
      <div className="relative z-10 mt-8 border-t border-white/[0.08] pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-300">
          {item.stack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2.5">
              <span>{tech}</span>
              {idx < item.stack.length - 1 && (
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenModal(item)}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-amber-500/35 bg-amber-500/[0.08] px-4 py-2 text-xs font-semibold text-amber-200 transition-all duration-200 hover:border-amber-400/70 hover:bg-amber-500/15 hover:text-amber-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <Layers className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>Ver Arquitetura</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

export default function EcosystemBento() {
  const [selectedCase, setSelectedCase] = useState<EcosystemCase | null>(null);

  useEffect(() => {
    if (!selectedCase) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCase]);

  return (
    <section id="ecossistema" className="relative py-24 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-amber-400">
            03. ECOSSISTEMA EM PRODUÇÃO
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Plataformas, Agentes &amp; Produtos Digitais
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Sistemas desenhados da tese comercial ao deploy. Clique em{' '}
            <span className="text-amber-300 font-medium">Ver Arquitetura</span> para inspecionar o
            problema, a topologia técnica e o impacto de cada case.
          </p>
        </motion.div>

        {/* 2x2 Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {ECOSYSTEM_CASES.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              item={item}
              index={idx}
              onOpenModal={setSelectedCase}
            />
          ))}
        </div>
      </div>

      {/* Architecture Inspection Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-architecture-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b101d] p-6 sm:p-8 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-amber-400">
                    <span>{selectedCase.category}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="text-slate-400 tabular-nums">{selectedCase.period}</span>
                  </div>
                  <h3
                    id="modal-architecture-title"
                    className="mt-2 text-2xl font-semibold text-slate-50"
                  >
                    {selectedCase.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{selectedCase.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Fechar modal de arquitetura"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Problem / Solution / Impact */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#060911]/70 p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-rose-300">
                    Desafio de Negócio
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedCase.architecture.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#060911]/70 p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                    Solução &amp; Arquitetura
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedCase.architecture.solution}
                  </p>
                </div>
              </div>

              {/* 3-Layer Pipeline Blueprint */}
              <div className="mt-6">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-amber-400">
                  Fluxo Arquitetural em Camadas
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {selectedCase.architecture.layers.map((layer, idx) => (
                    <div
                      key={layer.stage}
                      className="relative rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-amber-300 tabular-nums">
                          {layer.stage}
                        </span>
                        {idx < selectedCase.architecture.layers.length - 1 && (
                          <ArrowRight
                            className="hidden h-3.5 w-3.5 text-slate-500 sm:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <div className="mt-2 text-sm font-semibold text-slate-100">
                        {layer.component}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact & Stack Footer */}
              <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  Impacto Operacional &amp; Estratégico
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {selectedCase.architecture.impact}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-300">
                  <span className="text-slate-500">Stack:</span>
                  {selectedCase.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span>{tech}</span>
                      {idx < selectedCase.stack.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="min-h-[40px] rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
