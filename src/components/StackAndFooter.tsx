import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { STACK_COLUMNS, WHATSAPP_FOOTER_URL } from '../data/portfolioData';

const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

export default function StackAndFooter() {
  return (
    <section id="stack" className="relative py-28 sm:py-36 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stack Header */}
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
              Arsenal Técnico &amp; Governança
            </span>
          </div>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
            Stack de Engenharia &amp;{' '}
            <span className="font-editorial italic font-medium text-[#F3D89B] text-[1.1em]">
              Estratégia B2B/B2G
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
            Capacidade integrada em quatro frentes complementares — da interface 3D ao backend
            multiagente e à modelagem de contratos públicos e privados.
          </p>
        </motion.div>

        {/* Open 4-Column Architectural Hairline Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="mt-12 grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {STACK_COLUMNS.map((col, idx) => (
            <div key={col.title} className="py-7 sm:px-6 first:sm:pl-0 last:lg:pr-0">
              <div className="font-mono text-[11px] text-[#E2B86B] tabular-nums">
                0{idx + 1}
              </div>
              <h3 className="mt-2 text-base font-semibold text-[#FAFAFA]">{col.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#71717A]">{col.subtitle}</p>

              <ul className="mt-6 space-y-4">
                {col.items.map((item) => (
                  <li key={item.name} className="border-t border-white/[0.05] pt-3">
                    <div className="text-sm font-medium text-[#E4E4E7]">{item.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#71717A]">{item.note}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Carbon & Champagne Titanium Final Conversion Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="relative mt-20 overflow-hidden rounded-2xl border border-[#E2B86B]/25 bg-gradient-to-br from-[#131318] via-[#0e0e12] to-[#09090B] p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#E2B86B]/[0.07] blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#E2B86B]/70" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#E2B86B] uppercase">
                  Alinhamento Direto
                </span>
              </div>
              <h3 className="mt-4 text-balance text-2xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
                Pronto para escalar operações B2B/B2G ou{' '}
                <span className="font-editorial italic font-medium text-[#F3D89B] text-[1.12em]">
                  arquitetar sua próxima solução em IA?
                </span>
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Conversa executiva sem intermediários para diagnosticar gargalos comerciais,
                estratégia de editais, modelagem de produtos SaaS e agentes autônomos em produção.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={WHATSAPP_FOOTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[58px] items-center justify-between gap-3 rounded-lg bg-[#E2B86B] px-4 py-3 text-[#09090B] shadow-[0_0_24px_rgba(226,184,107,0.18)] transition-all duration-200 hover:bg-[#F3D89B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D89B]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] font-medium tabular-nums">
                    +55 91 99246-1459
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="mailto:gersgdev@gmail.com"
                className="flex min-h-[58px] items-center justify-between gap-3 rounded-lg border border-white/12 bg-white/[0.02] px-4 py-3 text-[#FAFAFA] transition-colors duration-200 hover:border-[#E2B86B]/50 hover:text-[#F3D89B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#E2B86B]" aria-hidden="true" />
                    <span>E-mail</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-[#A1A1AA]">
                    gersgdev@gmail.com
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/gersg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[58px] items-center justify-between gap-3 rounded-lg border border-white/12 bg-white/[0.02] px-4 py-3 text-[#FAFAFA] transition-colors duration-200 hover:border-[#E2B86B]/50 hover:text-[#F3D89B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Github className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1]" aria-hidden="true" />
                    <span>GitHub</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-[#A1A1AA]">
                    github.com/gersg
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
              </a>

              <a
                href="https://linkedin.com/in/gersg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[58px] items-center justify-between gap-3 rounded-lg border border-white/12 bg-white/[0.02] px-4 py-3 text-[#FAFAFA] transition-colors duration-200 hover:border-[#E2B86B]/50 hover:text-[#F3D89B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Linkedin className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-[#A1A1AA]">
                    linkedin.com/in/gersg
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Quiet Copyright Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} Gerson Espíndola. Strategy, Growth &amp; AI Architecture.
          </div>
          <div className="flex items-center gap-6">
            <a href="#tese" className="hover:text-[#FAFAFA] transition-colors">
              Tese
            </a>
            <a href="#matriz-d3" className="hover:text-[#FAFAFA] transition-colors">
              Matriz D3
            </a>
            <a href="#ecossistema" className="hover:text-[#FAFAFA] transition-colors">
              Ecossistema
            </a>
            <a href="#trajetoria" className="hover:text-[#FAFAFA] transition-colors">
              Trajetória
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
