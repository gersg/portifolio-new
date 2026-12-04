import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { CASE_STUDIES, CaseStudy } from "../data/portfolioData";

export const EcosystemSection: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section id="ecossistema" className="border-b border-white/[0.05] py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
            Ecossistema & Projetos
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F6F9]">
            Soluções construídas a partir de problemas reais.
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#8E99AD]">
            Cada iniciativa combina tese de negócio, clareza operacional e arquitetura digital aplicada.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {CASE_STUDIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedCase(item)}
              className="editorial-card group cursor-pointer rounded-3xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#8E99AD]">
                  <span className="text-[#E5A93C]">{item.code}</span>
                  <span>{item.period}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-[#F4F6F9] group-hover:text-[#FCD34D] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#8E99AD]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[#8E99AD]">
                  {item.stack.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded bg-white/[0.04] px-2.5 py-1">
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#FCD34D]">
                  Detalhes
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal Editorial de Detalhes */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0D121D] p-7 sm:p-8 text-[#F4F6F9] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#E5A93C]">
                    {selectedCase.code} • {selectedCase.period}
                  </p>
                  <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold">{selectedCase.title}</h3>
                  <p className="mt-1 text-sm text-[#8E99AD]">{selectedCase.headline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Fechar detalhes"
                  className="rounded-full border border-white/10 p-2 text-[#8E99AD] transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 border-t border-white/[0.07] pt-6 text-sm leading-relaxed text-[#CBD5E1]">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#FCD34D]">
                    Tese de Negócio
                  </h4>
                  <p className="mt-1.5">{selectedCase.businessThesis}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#FCD34D]">
                    Arquitetura & Execução
                  </h4>
                  <p className="mt-1.5">{selectedCase.architecture}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#FCD34D]">
                    Entregas Chave
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-[#94A3B8]">
                    {selectedCase.deliverables.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs text-[#FCD34D]">
                  {selectedCase.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E5A93C]/25 bg-[#E5A93C]/10 px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
