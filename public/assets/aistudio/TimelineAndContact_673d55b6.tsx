import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare } from "lucide-react";
import { TIMELINE_MILESTONES } from "../data/portfolioData";

export const TimelineAndContact: React.FC = () => {
  return (
    <>
      <section id="trajetoria" className="border-b border-white/[0.05] py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
              Trajetória
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F6F9]">
              Dois decênios construindo relações, operações e produtos.
            </h2>
          </div>

          <div className="mt-14 space-y-5">
            {TIMELINE_MILESTONES.map((m, idx) => (
              <motion.div
                key={m.period}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="editorial-card rounded-2xl p-6 sm:p-7 grid gap-4 md:grid-cols-12"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-sm font-semibold text-[#FCD34D]">{m.period}</p>
                  <p className="mt-1 text-xs text-[#8E99AD]">{m.context}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-lg font-bold text-[#F4F6F9]">{m.role}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#8E99AD]">
                    {m.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
            Contato Direto
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F4F6F9]">
            Vamos estruturar o próximo movimento?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#8E99AD]">
            Conversas objetivas sobre estratégia comercial B2B/B2G, growth, arquitetura de plataformas com IA ou projetos especiais.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/5591991836918?text=Ol%C3%A1%20Gerson%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-6 py-3.5 text-sm font-semibold text-[#07090E] transition hover:bg-[#FCD34D]"
            >
              <MessageSquare className="h-4 w-4" />
              WhatsApp
            </a>

            <a
              href="mailto:gersgdev@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F4F6F9] transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              <Mail className="h-4 w-4 text-[#E5A93C]" />
              gersgdev@gmail.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
