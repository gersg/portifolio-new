import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

const THESIS_PILLARS = [
  {
    index: '01',
    title: 'Receita & Margem Antes do Código',
    description:
      'Vinte anos negociando contratos B2B e licitações B2G (Telecom, Saúde/OPME, Lei 14.133/21) garantem que cada sistema nasça conectado a CAC, LTV, payback e margem líquida.',
  },
  {
    index: '02',
    title: 'Arquitetura Ponta a Ponta em Produção',
    description:
      'Domínio direto de TypeScript, Next.js, Node/NestJS, PostgreSQL, Python e Gemini AI — eliminando atrito entre tese comercial, modelagem de dados e deploy.',
  },
  {
    index: '03',
    title: 'IA Auditável & Automação Vertical',
    description:
      'Orquestração de múltiplos agentes, RAG vetorial e motores documentais determinísticos desenhados para setores regulados: jurídico criminal, MROSC e infraestrutura pública.',
  },
];

const CONVERGENCE_ROWS = [
  {
    dimension: 'Origem da Decisão',
    contrast: 'Vendas sem escala · TI sem contexto de margem',
    integrated: 'Arquitetura orientada por receita, conversão e compliance B2B/B2G',
  },
  {
    dimension: 'Velocidade de Execução',
    contrast: 'Hand-offs longos entre comercial, produto e engenharia',
    integrated: 'Da modelagem financeira e pitch ao deploy Full-Stack + IA em semanas',
  },
  {
    dimension: 'Aderência Regulatória',
    contrast: 'Planilhas manuais ou softwares genéricos sem regra pública',
    integrated: 'Engines nativas para Lei 14.133/21, MROSC (13.019/14) e RAG vetorial',
  },
];

export default function ThesisSection() {
  return (
    <section id="tese" className="relative py-28 sm:py-36 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Thesis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#E2B86B]/70" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#E2B86B] uppercase">
                Tese de Posicionamento
              </span>
            </div>

            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl lg:leading-[1.14]">
              Onde liderança comercial B2B/B2G encontra{' '}
              <span className="font-editorial italic font-medium text-[#F3D89B] text-[1.12em]">
                engenharia de precisão
              </span>{' '}
              em produção.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#A1A1AA]">
              A maioria das operações perde margem no abismo entre quem fecha o contrato e quem
              escreve o software. Minha atuação une duas décadas de linha de frente em vendas
              complexas — Telecom B2G, Saúde/OPME e captação de recursos — à construção completa de
              plataformas em{' '}
              <span className="font-mono text-[13.5px] text-[#F3D89B]">
                TypeScript, Next.js, NestJS, PostgreSQL, Python e Gemini AI
              </span>
              .
            </p>

            {/* Dual-Vector Summary */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] tracking-[0.14em] text-[#CBD5E1]">
                  VETOR COMERCIAL
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]/90">
                  Telecom B2G, OPME, Editais Públicos &amp; Captação MROSC
                </p>
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-[0.14em] text-[#E2B86B]">
                  VETOR TÉCNICO
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]/90">
                  Plataformas SaaS, Multi-Agent AI &amp; Dados Geoespaciais
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hairline Pillars & Open Convergence Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-7 space-y-12"
          >
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {THESIS_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-2 font-mono text-xs text-[#E2B86B] tabular-nums">
                    {pillar.index}
                  </div>
                  <div className="sm:col-span-4 text-base font-medium text-[#FAFAFA]">
                    {pillar.title}
                  </div>
                  <p className="sm:col-span-6 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <h3 className="text-sm font-medium tracking-wide text-[#FAFAFA]">
                  Convergência Operacional
                </h3>
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#71717A]">
                  MARGEM · CONVERSÃO · ESCALA
                </span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {CONVERGENCE_ROWS.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <div className="sm:col-span-3 font-mono text-xs text-[#A1A1AA]">
                      {row.dimension}
                    </div>
                    <div className="sm:col-span-4 text-xs leading-relaxed text-[#71717A]">
                      {row.contrast}
                    </div>
                    <div className="sm:col-span-5 flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#F3D89B]">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E2B86B]"
                        aria-hidden="true"
                      />
                      <span>{row.integrated}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
