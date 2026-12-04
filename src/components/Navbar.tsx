import { useState } from 'react';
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#060911]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: GE Geometric Monogram + Name */}
        <a
          href="#hero"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded-lg py-1"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 font-mono text-xs font-semibold tracking-wider text-amber-300 transition-colors group-hover:border-amber-400/70 group-hover:bg-amber-500/15">
            <span>GE</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm sm:text-[15px] font-semibold tracking-tight text-slate-100 whitespace-nowrap">
              Gerson Espíndola
            </span>
            <span className="hidden sm:block mt-1 font-mono text-[10px] tracking-[0.16em] text-amber-400/80 whitespace-nowrap">
              STRATEGY • GROWTH • AI ARCHITECTURE
            </span>
          </div>
        </a>

        {/* Center: Smooth Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:text-amber-300 after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-amber-400 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Primary Golden CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_NAV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-gradient-to-r from-amber-600 to-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_24px_rgba(217,119,6,0.22)] transition-all duration-200 hover:from-amber-500 hover:to-amber-400 hover:shadow-[0_0_30px_rgba(251,191,36,0.35)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>Alinhamento Estratégico</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-200 transition-colors hover:border-amber-500/40 hover:text-amber-300 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#060911]/95 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.04] hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_NAV_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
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
