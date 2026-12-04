import { motion } from 'motion/react';
import { Check, Layers, TrendingUp } from 'lucide-react';

const THESIS_PILLARS = [
  {
    index: '01',
    title: 'Receita & Margem Antes do Código',
    description:
      'Vinte anos negociando contratos B2B e licitações B2G (Telecom, Saúde/OPME, Lei 14.133/21) garantem que cada linha de código nasça conectada a CAC, LTV, payback e margem líquida.',
  },
  {
    index: '02',
    title: 'Arquitetura Ponta a Ponta em Produção',
    description:
      'Domínio direto da stack moderna — TypeScript, Next.js, Node/NestJS, PostgreSQL, Python e Gemini AI — eliminando o ruído entre tese estratégica, protótipo e sistema em escala.',
  },
  {
    index: '03',
    title: 'IA Auditável & Automação Vertical',
    description:
      'Orquestração de múltiplos agentes, RAG vetorial e motores documentais determinísticos desenhados para setores regulados: advocacia criminal, MROSC e infraestrutura pública.',
  },
];

const CONVERGENCE_MATRIX = [
  {
    dimension: 'Origem da Decisão',
    commercial: 'Intuição comercial sem automação escalável',
    engineering: 'Código técnico desconectado do funil de receita',
    integrated: 'Arquitetura orientada por margem, conversão e compliance B2B/B2G',
  },
  {
    dimension: 'Velocidade de Execução',
    commercial: 'Dependência longa de times externos de TI',
    engineering: 'Ciclos de produto sem validação de campo',
    integrated: 'Da modelagem financeira e pitch ao deploy Full-Stack + IA em semanas',
  },
  {
    dimension: 'Aderência Regulatória',
    commercial: 'Processos manuais em editais e Transferegov',
    engineering: 'Sistemas genéricos sem regra de negócio pública',
    integrated: 'Engines nativas para Lei 14.133/21, MROSC (13.019/14) e bases vetoriais',
  },
];

export default function ThesisSection() {
  return (
    <section id="tese" className="relative py-24 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Asymmetric Column: Positioning Thesis */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-amber-400">
              01. TESE DE POSICIONAMENTO
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              Onde liderança comercial B2B/B2G encontra engenharia de software em produção.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              A maioria das empresas falha no abismo entre quem fecha o contrato e quem escreve o
              sistema. Minha atuação une duas décadas de linha de frente em vendas complexas,
              Telecom B2G, Saúde/OPME e captação de recursos com a capacidade técnica de arquitetar
              e publicar plataformas completas em{' '}
              <span className="font-mono text-sm text-amber-300">
                TypeScript, Next.js, NestJS, PostgreSQL, Python e Gemini AI
              </span>
              .
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>VETOR COMERCIAL</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-200">
                  Telecom B2G, OPME, Editais Públicos &amp; Captação MROSC
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>VETOR TÉCNICO</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-200">
                  Plataformas SaaS, Multi-Agent AI &amp; Dados Geoespaciais
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Asymmetric Column: 3 Pillars + Convergence Blueprint */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* 3 Pillars */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {THESIS_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="glass-obsidian rounded-xl p-5 transition-colors duration-200 hover:border-amber-500/35"
                >
                  <div className="font-mono text-xs font-semibold text-amber-400 tabular-nums">
                    {pillar.index}.
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold leading-snug text-slate-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Strategic Convergence Matrix */}
            <div className="glass-obsidian rounded-xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-6 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">
                    Matriz de Convergência Operacional
                  </h3>
                  <p className="text-xs text-slate-400">
                    Por que o modelo híbrido supera silos isolados de venda ou tecnologia
                  </p>
                </div>
                <span className="font-mono text-[11px] tracking-wider text-sky-400">
                  MARGIN · CONVERSION · SCALE
                </span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {CONVERGENCE_MATRIX.map((row) => (
                  <div
                    key={row.dimension}
                    className="grid grid-cols-1 gap-3 px-6 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-3 font-mono text-xs font-medium text-slate-300">
                      {row.dimension}
                    </div>
                    <div className="sm:col-span-4 text-xs text-slate-400 space-y-1">
                      <div>
                        <span className="text-slate-500">Comercial isolado:</span> {row.commercial}
                      </div>
                      <div>
                        <span className="text-slate-500">TI isolada:</span> {row.engineering}
                      </div>
                    </div>
                    <div className="sm:col-span-5 flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-3.5 py-2.5">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium leading-relaxed text-amber-100">
                        {row.integrated}
                      </span>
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
