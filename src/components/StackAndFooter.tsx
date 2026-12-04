import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { STACK_COLUMNS, WHATSAPP_FOOTER_URL } from '../data/portfolioData';

export default function StackAndFooter() {
  return (
    <section id="stack" className="relative py-24 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stack Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-amber-400">
            05. ARSENAL TÉCNICO &amp; GOVERNANÇA
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Stack de Engenharia &amp; Estratégia B2B/B2G
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Capacidade integrada em quatro frentes complementares — da interface 3D ao backend
            multiagente e à modelagem de contratos públicos e privados.
          </p>
        </motion.div>

        {/* 4 Stack Columns */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_COLUMNS.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass-obsidian rounded-2xl p-6"
            >
              <div className="font-mono text-[11px] text-amber-400 tabular-nums">
                0{idx + 1}.
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-100">{col.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{col.subtitle}</p>

              <ul className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {col.items.map((item) => (
                  <li key={item.name} className="py-3 first:pt-3.5 last:pb-0">
                    <div className="text-sm font-medium text-slate-200">{item.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-400">{item.note}</div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Highlighted Final Conversion Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-16 overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0e1526] via-[#0a101d] to-[#060911] p-7 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-amber-400">
                PRÓXIMO PASSO EXECUTIVO
              </p>
              <h3 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                Pronto para estruturar crescimento B2B/B2G ou arquitetar sua próxima solução em IA?
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Conversa direta sem intermediários para diagnosticar gargalos comerciais, viabilidade
                de editais, modelagem de produtos SaaS e implementação de agentes de IA em produção.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={WHATSAPP_FOOTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 px-4 py-3 text-slate-950 shadow-[0_0_28px_rgba(217,119,6,0.28)] transition-all duration-200 hover:from-amber-500 hover:to-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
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
                className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-slate-100 transition-colors duration-200 hover:border-amber-400/50 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>E-mail</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-slate-300">
                    gersgdev@gmail.com
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/gersg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-slate-100 transition-colors duration-200 hover:border-sky-400/50 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Github className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                    <span>GitHub</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-slate-300">
                    github.com/gersg
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href="https://linkedin.com/in/gersg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-slate-100 transition-colors duration-200 hover:border-sky-400/50 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Linkedin className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </div>
                  <div className="mt-0.5 truncate font-mono text-[11px] text-slate-300">
                    linkedin.com/in/gersg
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Quiet Copyright Footer */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} Gerson Espíndola. Strategy, Growth &amp; AI Architecture.
          </div>
          <div className="flex items-center gap-5">
            <a href="#tese" className="hover:text-slate-300 transition-colors">
              Tese
            </a>
            <a href="#matriz-d3" className="hover:text-slate-300 transition-colors">
              Matriz D3
            </a>
            <a href="#ecossistema" className="hover:text-slate-300 transition-colors">
              Ecossistema
            </a>
            <a href="#trajetoria" className="hover:text-slate-300 transition-colors">
              Trajetória
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
