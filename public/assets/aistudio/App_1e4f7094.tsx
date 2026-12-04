import React from "react";
import { HeroSculpture3D } from "./components/HeroSculpture3D";
import { RadarMatrixD3 } from "./components/RadarMatrixD3";
import { EcosystemSection } from "./components/EcosystemSection";
import { TimelineAndContact } from "./components/TimelineAndContact";

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090E] text-[#F4F6F9]">
      <header className="sticky top-0 z-40 border-b border-white/[0.05] bg-[#07090E]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5A93C]/40 bg-[#E5A93C]/10 font-mono text-xs font-semibold text-[#FCD34D]">
              GE
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#F4F6F9]">
              Gerson Espíndola
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-8 text-xs font-medium text-[#8E99AD]">
            <a href="#ecossistema" className="transition hover:text-[#F4F6F9]">
              Projetos
            </a>
            <a href="#matriz" className="transition hover:text-[#F4F6F9]">
              Matriz D3
            </a>
            <a href="#trajetoria" className="transition hover:text-[#F4F6F9]">
              Trajetória
            </a>
            <a href="#contato" className="transition hover:text-[#F4F6F9]">
              Contato
            </a>
          </nav>

          <a
            href="https://wa.me/5591991836918?text=Ol%C3%A1%20Gerson%2C%20gostaria%20de%20conversar%20sobre%20estrat%C3%A9gia%20e%20solu%C3%A7%C3%B5es."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#E5A93C]/35 bg-[#E5A93C]/10 px-4 py-1.5 font-mono text-xs text-[#FCD34D] transition hover:bg-[#E5A93C] hover:text-[#07090E]"
          >
            Conversar
          </a>
        </div>
      </header>

      <main>
        <HeroSculpture3D />
        <EcosystemSection />
        <RadarMatrixD3 />
        <TimelineAndContact />
      </main>

      <footer className="border-t border-white/[0.05] py-8 text-center font-mono text-xs text-[#8E99AD]">
        © 2026 Gerson Espíndola • Estratégia Comercial, Growth & Arquitetura de IA
      </footer>
    </div>
  );
}
