import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Home,
  Images,
  Map as MapIcon,
  MapPin,
  Menu,
  X,
} from 'lucide-react';

const DESKTOP_NAV_LINKS = [
  { href: '#projeto', label: 'Sobre' },
  { href: '#historia', label: 'História' },
  { href: '#lugares', label: 'Lugares' },
  { href: '#explorador', label: 'Mapa' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#turismo', label: 'Turismo' },
  { href: '#fale-conosco', label: 'Contato' },
];

const MOBILE_ALL_LINKS = [
  { href: '#projeto', label: 'Sobre o Projeto e Créditos' },
  { href: '#fale-conosco', label: 'Fale Conosco (Contato)' },
  { href: '#historia', label: 'História de Piratini' },
  { href: '#alem-do-tempo', label: 'Piratini Além do Tempo' },
  { href: '#ontem-e-hoje', label: 'Piratini: Ontem e Hoje' },
  { href: '#lugares', label: 'Lugares e Dossiês Históricos' },
  { href: '#explorador', label: 'Mapa de Piratini (GPS)' },
  { href: '#galeria', label: 'Acervo Fotográfico (Galeria)' },
  { href: '#segredos', label: 'Curiosidade da Cidade' },
  { href: '#cultura', label: 'Cultura e Tradições' },
  { href: '#turismo', label: 'Turismo e Exploração' },
  { href: '#baixar-aplicativo', label: 'Baixe o Aplicativo Piratini' },
];

const BOTTOM_DOCK_TABS = [
  { id: 'inicio', href: '#inicio', label: 'Início', icon: Home },
  { id: 'historia', href: '#historia', label: 'História', icon: BookOpen },
  { id: 'lugares', href: '#lugares', label: 'Lugares', icon: MapPin },
  { id: 'galeria', href: '#galeria', label: 'Galeria', icon: Images },
  { id: 'explorador', href: '#explorador', label: 'Mapa', icon: MapIcon },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDockId, setActiveDockId] = useState<string>('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = BOTTOM_DOCK_TABS.map((t) => t.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveDockId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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

  const handleNavClick = (dockId?: string) => {
    setMobileOpen(false);
    if (dockId) {
      setActiveDockId(dockId);
    }
  };

  return (
    <>
      <header
        className={`relative lg:fixed lg:top-0 lg:inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0A110C]/95 backdrop-blur-md border-b border-[#243B2C]'
            : 'bg-[#0A110C]/85 lg:bg-gradient-to-b lg:from-[#0A110C]/90 lg:to-transparent border-b border-[#243B2C]/60 lg:border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 lg:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#inicio"
            className="font-serif text-2xl font-semibold tracking-tight text-[#F2F4F0] hover:text-[#42D392] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] rounded-md"
          >
            Piratini
          </a>

          {/* Zone 2: Concise single-line desktop nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#B5C0B8]"
          >
            {DESKTOP_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#F2F4F0] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#3CD08E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] rounded-md"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA (desktop) + Drawer Toggle (mobile/tablet) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#baixar-aplicativo"
              className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] transition-colors rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
            >
              Baixar App
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Fechar menu de seções' : 'Abrir menu de seções'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F2F4F0] hover:text-[#42D392] border border-[#243B2C] bg-[#132018] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Full Sections Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden bg-[#0D1710]/98 backdrop-blur-lg border-t border-b border-[#243B2C] px-6 py-5 max-h-[75vh] overflow-y-auto"
          >
            <nav aria-label="Todas as seções do portal" className="flex flex-col gap-1">
              {MOBILE_ALL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick()}
                  className="py-3 px-3 text-sm font-medium text-[#F2F4F0] hover:text-[#42D392] hover:bg-[#132018] rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#baixar-aplicativo"
                onClick={() => handleNavClick()}
                className="mt-3 inline-flex items-center justify-center w-full py-3 px-5 text-sm font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors"
              >
                Baixar Aplicativo Piratini
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile & Tablet Bottom Tab Bar (APK Signature Navigation, <= 10% viewport height) */}
      <nav
        aria-label="Barra inferior rápida"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-[62px] bg-[#0B130E]/95 backdrop-blur-md border-t border-[#243B2C] px-2"
      >
        <div className="max-w-lg mx-auto h-full grid grid-cols-5 items-center gap-1">
          {BOTTOM_DOCK_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeDockId === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={() => handleNavClick(tab.id)}
                className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] rounded-xl"
              >
                <span
                  className={`inline-flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#195538] text-[#42D392]'
                      : 'text-[#9BA89F] hover:text-[#F2F4F0]'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                </span>
                <span
                  className={`text-[11px] font-medium leading-none tracking-tight whitespace-nowrap ${
                    isActive ? 'text-[#3CD08E]' : 'text-[#9BA89F]'
                  }`}
                >
                  {tab.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};
