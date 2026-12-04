import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ECOSYSTEM_CASES, type EcosystemCase } from '../data/portfolioData';

const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

function CaseSchematic({ id, accent }: { id: string; accent: 'gold' | 'cyan' }) {
  const stroke = accent === 'gold' ? 'rgba(226, 184, 107, 0.42)' : 'rgba(203, 213, 225, 0.42)';
  const fill = accent === 'gold' ? 'rgba(226, 184, 107, 0.08)' : 'rgba(203, 213, 225, 0.08)';

  if (id === 'lexramon') {
    return (
      <svg
        viewBox="0 0 120 48"
        className="h-11 w-28 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <rect x="4" y="6" width="32" height="36" rx="3" fill={fill} stroke={stroke} strokeWidth="1" />
        <rect x="44" y="6" width="32" height="36" rx="3" fill={fill} stroke={stroke} strokeWidth="1" />
        <rect x="84" y="6" width="32" height="36" rx="3" fill={fill} stroke={stroke} strokeWidth="1" />
        <circle cx="60" cy="24" r="7" fill="none" stroke={stroke} strokeWidth="1.1" />
        <line x1="36" y1="24" x2="44" y2="24" stroke={stroke} strokeWidth="1" />
        <line x1="76" y1="24" x2="84" y2="24" stroke={stroke} strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'konnekti') {
    return (
      <svg
        viewBox="0 0 120 48"
        className="h-11 w-28 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <circle cx="20" cy="24" r="8" fill={fill} stroke={stroke} strokeWidth="1" />
        <path
          d="M28 24 H52 M52 10 V38 M52 10 H72 M52 24 H72 M52 38 H72"
          fill="none"
          stroke={stroke}
          strokeWidth="1"
        />
        <rect x="72" y="5" width="40" height="10" rx="2" fill={fill} stroke={stroke} strokeWidth="1" />
        <rect x="72" y="19" width="40" height="10" rx="2" fill={fill} stroke={stroke} strokeWidth="1" />
        <rect x="72" y="33" width="40" height="10" rx="2" fill={fill} stroke={stroke} strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'tatui') {
    return (
      <svg
        viewBox="0 0 120 48"
        className="h-11 w-28 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <circle cx="60" cy="24" r="10" fill={fill} stroke={stroke} strokeWidth="1.1" />
        <circle cx="20" cy="14" r="5" fill={fill} stroke={stroke} strokeWidth="1" />
        <circle cx="20" cy="34" r="5" fill={fill} stroke={stroke} strokeWidth="1" />
        <circle cx="100" cy="24" r="5" fill={fill} stroke={stroke} strokeWidth="1" />
        <line x1="25" y1="15" x2="50" y2="21" stroke={stroke} strokeWidth="1" />
        <line x1="25" y1="33" x2="50" y2="27" stroke={stroke} strokeWidth="1" />
        <line x1="70" y1="24" x2="95" y2="24" stroke={stroke} strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 48"
      className="h-11 w-28 opacity-55 transition-opacity duration-300 group-hover:opacity-100"
      aria-hidden="true"
    >
      <ellipse cx="60" cy="24" rx="44" ry="16" fill="none" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 3" />
      <ellipse cx="60" cy="24" rx="28" ry="11" fill={fill} stroke={stroke} strokeWidth="1" />
      <circle cx="60" cy="24" r="3" fill={stroke} />
      <circle cx="32" cy="18" r="2.2" fill={stroke} />
      <circle cx="88" cy="29" r="2.2" fill={stroke} />
    </svg>
  );
}

interface SpotlightCardProps {
  item: EcosystemCase;
  index: number;
  onOpenModal: (item: EcosystemCase) => void;
}

function SpotlightCard({ item, index, onOpenModal }: SpotlightCardProps) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  // Compositor-only 3D spring tilt on pointer hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.4, -2.4]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2.4, 2.4]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    setCursor({ x: localX, y: localY, active: true });
    mouseX.set(localX / rect.width - 0.5);
    mouseY.set(localY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
    mouseX.set(0);
    mouseY.set(0);
  };

  const spotlightColor =
    item.accent === 'gold' ? 'rgba(226, 184, 107, 0.13)' : 'rgba(203, 213, 225, 0.11)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: LUXURY_EASE }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="surface-carbon group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-9"
      >
        {/* Radial Cursor Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
          style={{
            opacity: cursor.active ? 1 : 0,
            background: `radial-gradient(500px circle at ${cursor.x}px ${cursor.y}px, ${spotlightColor}, transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-[#71717A]">
              <span className="tabular-nums">0{index + 1}</span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className={item.accent === 'gold' ? 'text-[#E2B86B]' : 'text-[#CBD5E1]'}>
                {item.category}
              </span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="tabular-nums text-[#A1A1AA]">{item.period}</span>
            </div>

            <CaseSchematic id={item.id} accent={item.accent} />
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
            {item.title}
          </h3>

          <p className="mt-2 text-sm font-medium leading-relaxed text-[#E4E4E7]">{item.tagline}</p>

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
        </div>

        <div className="relative z-10 mt-8 border-t border-white/[0.07] pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] text-[#71717A]">
            {item.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span className="text-[#A1A1AA]">{tech}</span>
                {idx < item.stack.length - 1 && (
                  <span aria-hidden="true" className="text-white/20">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenModal(item)}
            className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-medium text-[#F3D89B] transition-colors duration-200 hover:text-[#FAFAFA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B] rounded px-1"
          >
            <span>Ver Arquitetura</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    </motion.div>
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
    <section id="ecossistema" className="relative py-28 sm:py-36 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#E2B86B]/70" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#E2B86B] uppercase">
              Ecossistema em Produção
            </span>
          </div>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
            Plataformas, Agentes &amp;{' '}
            <span className="font-editorial italic font-medium text-[#F3D89B] text-[1.1em]">
              Arquiteturas Digitais
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            Sistemas proprietários levados da modelagem de receita ao deploy. Selecione{' '}
            <span className="text-[#F3D89B]">Ver Arquitetura</span> para inspecionar o blueprint
            técnico de cada case.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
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
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/84 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-architecture-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#111114] p-6 sm:p-9 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-[#E2B86B]">
                    <span>{selectedCase.category}</span>
                    <span aria-hidden="true" className="text-white/20">
                      ·
                    </span>
                    <span className="text-[#A1A1AA] tabular-nums">{selectedCase.period}</span>
                  </div>
                  <h3
                    id="modal-architecture-title"
                    className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA] sm:text-3xl"
                  >
                    {selectedCase.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">{selectedCase.tagline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Fechar modal de arquitetura"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#E2B86B]/50 hover:text-[#F3D89B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-b border-white/[0.08] pb-6 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#71717A]">
                    Desafio de Negócio
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {selectedCase.architecture.problem}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#CBD5E1]">
                    Solução &amp; Arquitetura
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FAFAFA]/90">
                    {selectedCase.architecture.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E2B86B]">
                  Topologia em Camadas
                </div>
                <div className="grid grid-cols-1 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#09090B]/80 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
                  {selectedCase.architecture.layers.map((layer, idx) => (
                    <div key={layer.stage} className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#F3D89B] tabular-nums">
                          {layer.stage}
                        </span>
                        {idx < selectedCase.architecture.layers.length - 1 && (
                          <ArrowRight
                            className="hidden h-3.5 w-3.5 text-[#71717A] sm:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <div className="mt-2.5 text-sm font-semibold text-[#FAFAFA]">
                        {layer.component}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-b border-white/[0.08] pb-6">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-emerald-400">
                  Impacto Operacional &amp; Estratégico
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]/90">
                  {selectedCase.architecture.impact}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#71717A]">
                  <span>Stack:</span>
                  {selectedCase.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span className="text-[#FAFAFA]">{tech}</span>
                      {idx < selectedCase.stack.length - 1 && (
                        <span aria-hidden="true" className="text-white/20">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  className="min-h-[40px] rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#E2B86B]/50 hover:text-[#F3D89B]"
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
