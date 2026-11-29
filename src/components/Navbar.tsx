import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#historia', label: 'História' },
  { href: '#alem-do-tempo', label: 'Além do Tempo' },
  { href: '#lugares', label: 'Lugares' },
  { href: '#explorador', label: 'Explorador' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#segredos', label: 'Segredos' },
  { href: '#turismo', label: 'Turismo' },
];

const MOBILE_ALL_LINKS = [
  { href: '#projeto', label: 'O Projeto' },
  { href: '#historia', label: 'História de Piratini' },
  { href: '#alem-do-tempo', label: 'Piratini Além do Tempo' },
  { href: '#ontem-e-hoje', label: 'Piratini: Ontem e Hoje' },
  { href: '#lugares', label: 'Lugares e Dossiês' },
  { href: '#explorador', label: 'Explorador de Piratini (Mapa)' },
  { href: '#galeria', label: 'Galeria Fotográfica' },
  { href: '#segredos', label: 'Você Sabia? — Segredos' },
  { href: '#cultura', label: 'Cultura e Tradições' },
  { href: '#turismo', label: 'Turismo e Exploração' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#070A09]/92 backdrop-blur-md border-b border-[#C9A86A]/20'
          : 'bg-gradient-to-b from-[#070A09]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-serif text-2xl font-semibold tracking-tight text-[#EAE6DF] hover:text-[#DFC28D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] rounded-sm"
        >
          Piratini
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#A2ACA6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#EAE6DF] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C9A86A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#aplicativo"
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide text-[#070A09] bg-[#C9A86A] hover:bg-[#DFC28D] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC28D]"
          >
            Futuro App
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EAE6DF] hover:text-[#DFC28D] border border-[#C9A86A]/25 bg-[#0C1210]/80 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#070A09]/98 backdrop-blur-lg border-b border-[#C9A86A]/20 px-6 py-6 max-h-[82vh] overflow-y-auto"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {MOBILE_ALL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-base font-medium text-[#EAE6DF] hover:text-[#DFC28D] border-b border-[#C9A86A]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#aplicativo"
              onClick={handleNavClick}
              className="mt-4 inline-flex items-center justify-center w-full py-3 px-4 text-sm font-medium text-[#070A09] bg-[#C9A86A] hover:bg-[#DFC28D] rounded-sm transition-colors"
            >
              Futuro Aplicativo Android
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
