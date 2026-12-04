import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { WHATSAPP_NAV_URL } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#tese', label: 'Tese' },
  { href: '#matriz-d3', label: 'Matriz D3' },
  { href: '#ecossistema', label: 'Ecossistema' },
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#stack', label: 'Stack' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#09090B]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Left: Minimalist GE Monogram + Name */}
        <a
          href="#hero"
          className="group flex items-center gap-3 shrink-0 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]/70"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E2B86B]/40 bg-[#E2B86B]/[0.07] font-mono text-[11px] font-medium tracking-widest text-[#F3D89B] transition-colors duration-200 group-hover:border-[#E2B86B]/80 group-hover:bg-[#E2B86B]/15">
            GE
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-medium tracking-tight text-[#FAFAFA] whitespace-nowrap">
              Gerson Espíndola
            </span>
            <span className="hidden sm:block mt-1 font-mono text-[9.5px] tracking-[0.2em] text-[#A1A1AA] whitespace-nowrap">
              STRATEGY • GROWTH • AI ARCHITECTURE
            </span>
          </div>
        </a>

        {/* Center: Clean Typographic Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8 text-[13px] font-normal text-[#A1A1AA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:text-[#F3D89B] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#E2B86B]/85 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Quiet-Luxury Champagne CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_NAV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-md border border-[#E2B86B]/45 bg-[#E2B86B]/[0.08] px-4 py-2 text-xs font-medium tracking-wide text-[#F3D89B] transition-all duration-200 hover:border-[#F3D89B] hover:bg-[#E2B86B] hover:text-[#09090B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
          >
            <span>Alinhamento Estratégico</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#A1A1AA] transition-colors hover:border-[#E2B86B]/50 hover:text-[#F3D89B] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Champagne & Platinum Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: 'left' }}
        className="h-[1px] w-full bg-gradient-to-r from-[#E2B86B]/85 via-[#F3D89B] to-[#94A3B8]/80"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090B]/96 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm text-[#FAFAFA] transition-colors hover:bg-white/[0.04] hover:text-[#F3D89B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_NAV_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#E2B86B]/50 bg-[#E2B86B]/15 px-4 py-2.5 text-sm font-medium text-[#F3D89B]"
            >
              <span>Alinhamento Estratégico</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
