import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Compass } from 'lucide-react';
import { HERO_TIMELINE } from '../data/piratiniData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-10 overflow-hidden bg-[#070A09]"
    >
      {/* Atmospheric dark emerald & discreet brass lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[540px] rounded-full bg-emerald-950/45 blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[420px] rounded-full bg-[#C9A86A]/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C9A86A 1px, transparent 1px), linear-gradient(to bottom, #C9A86A 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs sm:text-sm font-mono tracking-widest text-[#C9A86A]">
              Rio Grande do Sul · Primeira Capital Farroupilha
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.15rem] font-semibold leading-[1.06] tracking-tight text-[#EAE6DF] max-w-3xl">
              Piratini — Nossa História, Nossa Cidade
            </h1>

            <p className="text-base sm:text-lg text-[#A2ACA6] leading-relaxed max-w-2xl">
              Portal histórico, cultural e turístico dedicado à Capital Símbolo do Rio Grande do Sul.
              Explore o conjunto urbano tombado pelo IPHAN, os marcos da República Rio-Grandense
              e as tradições vivas da Serra do Sudeste.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#historia"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#EAE6DF] bg-emerald-900 hover:bg-emerald-800 border border-[#C9A86A]/40 transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
              >
                <span>Iniciar Jornada Histórica</span>
                <ArrowDownRight className="w-4 h-4 text-[#DFC28D]" />
              </a>

              <a
                href="#explorador"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#DFC28D] hover:text-[#EAE6DF] border border-[#C9A86A]/25 hover:border-[#C9A86A]/55 bg-[#0C1210]/70 transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
              >
                <Compass className="w-4 h-4" />
                <span>Explorar no Mapa</span>
              </a>
            </div>
          </motion.div>

          {/* Right Real Photographic Showcase of Piratini */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="relative border border-[#C9A86A]/30 bg-[#080D0B] overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/photos/igreja_matriz_piratini.jpg"
                  alt="Igreja Matriz Nossa Senhora da Conceição em Piratini, Rio Grande do Sul"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A09] via-[#070A09]/20 to-[#070A09]/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#C9A86A]/25"
                />
                <div className="absolute top-4 inset-x-5 flex items-center justify-between text-[11px] font-mono text-[#DFC28D]">
                  <span>PIRATINI · RS</span>
                  <span>PATRIMÔNIO HISTÓRICO</span>
                </div>
              </div>

              <figcaption className="p-5 sm:p-6 space-y-1.5 border-t border-[#C9A86A]/20 bg-gradient-to-b from-[#0F1E18]/90 to-[#080D0B]">
                <p className="font-serif text-xl text-[#EAE6DF]">
                  Igreja Matriz Nossa Senhora da Conceição
                </p>
                <p className="text-xs sm:text-sm text-[#A2ACA6] leading-relaxed">
                  Fotografia real do templo histórico na Praça da República Rio-Grandense, em Piratini.
                </p>
                <p className="text-[11px] font-mono text-[#C9A86A]/90 pt-1">
                  Foto: Douglas Dutra · Wikimedia Commons (CC BY-SA 3.0)
                </p>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Full-width archival timeline strip at hero base */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C9A86A]/20 divide-y lg:divide-y-0 lg:divide-x divide-[#C9A86A]/15 bg-[#0A100E]/75">
          {HERO_TIMELINE.map((item) => (
            <div key={item.year} className="px-4 py-4 sm:px-6 flex flex-col gap-1">
              <span className="font-mono text-sm sm:text-base font-medium text-[#C9A86A] tabular-nums">
                {item.year}
              </span>
              <span className="text-xs sm:text-sm text-[#EAE6DF]/90 leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
