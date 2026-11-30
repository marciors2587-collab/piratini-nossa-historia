import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Images,
  Map as MapIcon,
  MapPin,
  Music2,
} from 'lucide-react';
import { HERO_TIMELINE } from '../data/piratiniData';

const QUICK_ACCESS_SECTIONS = [
  {
    href: '#historia',
    icon: BookOpen,
    title: 'História',
    subtitle: '1ª Capital',
  },
  {
    href: '#turismo',
    icon: Compass,
    title: 'Turismo',
    subtitle: 'Roteiros',
  },
  {
    href: '#galeria',
    icon: Images,
    title: 'Galeria',
    subtitle: 'Fotos Reais',
  },
  {
    href: '#cultura',
    icon: Music2,
    title: 'Cultura',
    subtitle: 'Tradições',
  },
  {
    href: '#explorador',
    icon: MapIcon,
    title: 'Mapa',
    subtitle: 'Interativo',
  },
  {
    href: '#lugares',
    icon: MapPin,
    title: 'Lugares',
    subtitle: 'Patrimônio',
  },
];

export const HeroSection: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-between pt-8 sm:pt-12 lg:pt-24 pb-12 overflow-hidden bg-[#0A110C] border-b border-[#243B2C]"
    >
      {/* Subtle forest & brass atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-[#15472F]/35 blur-[140px]" />
        <div className="absolute top-1/3 right-0 w-[460px] h-[360px] rounded-full bg-[#D4A843]/8 blur-[120px]" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-2 pb-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-5"
          >
            <p className="text-xs sm:text-sm font-medium text-[#D4A843] tracking-wide">
              Rio Grande do Sul · 1ª Capital Farroupilha · Patrimônio IPHAN
            </p>

            <div className="space-y-2">
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.03] tracking-tight text-[#F2F4F0]">
                Piratini
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-[#3CD08E] tracking-tight">
                Nossa História, Nossa Cidade
              </p>
              <p className="font-serif italic text-base sm:text-lg text-[#D6DDD7]">
                “Uma cidade de história, tradição e beleza.”
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#B5C0B8] leading-relaxed max-w-xl">
              Portal histórico, cultural e turístico dedicado à Capital Símbolo do Rio Grande do Sul.
              Explore os marcos da República Rio-Grandense, o acervo fotográfico autêntico e o mapa interativo pela Serra do Sudeste.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#historia"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] transition-colors rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
              >
                <span>Iniciar Jornada Histórica</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#explorador"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#E5BF63] hover:text-[#F2F4F0] border border-[#D4A843]/45 hover:border-[#D4A843] bg-[#132018] transition-colors rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Mapa de Piratini</span>
              </a>
            </div>
          </motion.div>

          {/* Right Photographic Showcase Card (APK Hero Framing) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <figure className="relative w-full rounded-3xl border border-[#243B2C] bg-[#132018] overflow-hidden flex flex-col justify-between shadow-2xl">
              <div className="relative aspect-[4/3] lg:flex-1 lg:min-h-[340px] w-full overflow-hidden">
                <img
                  src="/photos/igreja_matriz_piratini.jpg"
                  alt="Igreja Matriz Nossa Senhora da Conceição em Piratini, Rio Grande do Sul"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A110C] via-[#0A110C]/25 to-[#0A110C]/35"
                />
                <div className="absolute bottom-4 inset-x-5 z-10 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5BF63] bg-[#0A110C]/75 backdrop-blur-sm border border-[#D4A843]/40 px-3 py-1 rounded-full">
                    Igreja Matriz N. Sra. da Conceição · Piratini, RS
                  </p>
                </div>
              </div>

              <figcaption className="px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#132018] border-t border-[#243B2C]">
                <p className="text-xs sm:text-sm text-[#B5C0B8] leading-snug">
                  Templo histórico na Praça da República Rio-Grandense
                </p>
                <p className="text-[11px] font-medium text-[#D4A843] shrink-0">
                  Foto: Douglas Dutra (CC BY-SA 3.0)
                </p>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* APK "Explorar Piratini" Quick-Access Tiles + Timeline Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0]">
                Explorar Piratini
              </h2>
              <p className="text-sm text-[#9BA89F]">
                Acesso rápido às seções da cidade
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {QUICK_ACCESS_SECTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl bg-[#132018] hover:bg-[#17291E] border border-[#243B2C] hover:border-[#3CD08E]/50 p-4 flex flex-col items-start gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                >
                  <span className="w-11 h-11 rounded-full bg-[#134D32] group-hover:bg-[#196340] flex items-center justify-center text-[#42D392] transition-colors shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold text-[#F2F4F0] leading-tight">
                      {item.title}
                    </span>
                    <span className="block text-xs text-[#9BA89F] mt-0.5">
                      {item.subtitle}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Full-width archival timeline strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#243B2C] divide-y lg:divide-y-0 lg:divide-x divide-[#243B2C] bg-[#101B14] overflow-hidden">
          {HERO_TIMELINE.map((item) => (
            <div key={item.year} className="px-5 py-4 flex flex-col gap-1">
              <span className="text-sm sm:text-base font-semibold text-[#D4A843] tabular-nums">
                {item.year}
              </span>
              <span className="text-xs sm:text-sm text-[#D6DDD7] leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
