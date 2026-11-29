import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Users, Calendar } from 'lucide-react';
import { HISTORIC_LANDMARKS, TIMELINE_PERIODS } from '../data/piratiniData';
import { ArchivalFrame } from './ArchivalFrame';

interface BeyondTimeSectionProps {
  onOpenLandmarkDossier: (landmarkId: string) => void;
}

export const BeyondTimeSection: React.FC<BeyondTimeSectionProps> = ({
  onOpenLandmarkDossier,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentPeriod = TIMELINE_PERIODS[activeIndex];

  const relatedLandmarks = HISTORIC_LANDMARKS.filter((lm) =>
    currentPeriod.relatedLandmarkIds.includes(lm.id)
  );

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TIMELINE_PERIODS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TIMELINE_PERIODS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="alem-do-tempo"
      className="py-20 sm:py-24 bg-[#0C1210] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              02B · PIRATINI ALÉM DO TEMPO · LINHA DO TEMPO INTERATIVA
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
              A memória de Piratini através dos séculos
            </h2>
            <p className="text-base text-[#A2ACA6] leading-relaxed">
              Navegue pelos períodos históricos para explorar acontecimentos confirmados, personagens documentados e os monumentos ligados a cada época.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Período anterior"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#C9A86A]/30 bg-[#080D0B] text-[#EAE6DF] hover:text-[#DFC28D] hover:border-[#C9A86A] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-mono text-[#A2ACA6] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(TIMELINE_PERIODS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo período"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#C9A86A]/30 bg-[#080D0B] text-[#EAE6DF] hover:text-[#DFC28D] hover:border-[#C9A86A] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Timeline Rail */}
        <div
          role="tablist"
          aria-label="Seleção de períodos na linha do tempo de Piratini"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border border-[#C9A86A]/20 bg-[#080D0B] divide-y sm:divide-y-0 sm:divide-x divide-[#C9A86A]/15"
        >
          {TIMELINE_PERIODS.map((period, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={period.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A86A] ${
                  isSelected
                    ? 'bg-emerald-950/90 text-[#EAE6DF] border-b-2 border-b-[#C9A86A]'
                    : 'bg-transparent text-[#A2ACA6] hover:bg-[#0F1A15] hover:text-[#EAE6DF]'
                }`}
              >
                <span className="block font-mono text-xs sm:text-sm text-[#C9A86A] tabular-nums">
                  {period.yearLabel}
                </span>
                <span className="mt-1 block font-serif text-base font-medium leading-snug line-clamp-2">
                  {period.eraTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Period Interactive Stage */}
        <div
          role="tabpanel"
          aria-label={currentPeriod.eraTitle}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border border-[#C9A86A]/20 bg-[#080D0B] p-6 sm:p-8 lg:p-10"
        >
          {/* Left Narrative, Events & Characters */}
          <div className="lg:col-span-7 space-y-8">
            <header className="space-y-2 border-b border-[#C9A86A]/15 pb-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#C9A86A]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">{currentPeriod.yearLabel}</span>
                <span aria-hidden="true">·</span>
                <span>REGISTRO CRONOLÓGICO</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#EAE6DF]">
                {currentPeriod.eraTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#EAE6DF]/90 leading-relaxed pt-1">
                {currentPeriod.context}
              </p>
            </header>

            {/* Documented Events */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-wider text-[#C9A86A]">
                ACONTECIMENTOS DOCUMENTADOS
              </h4>
              <ul className="space-y-2.5 text-sm text-[#A2ACA6] leading-relaxed">
                {currentPeriod.events.map((ev, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#C9A86A] shrink-0"
                    />
                    <span className="text-[#EAE6DF]/90">{ev}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documented Characters */}
            <div className="space-y-3 pt-2 border-t border-[#C9A86A]/15">
              <h4 className="flex items-center gap-2 text-xs font-mono tracking-wider text-[#C9A86A]">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PERSONAGENS DOCUMENTADOS NO PERÍODO</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentPeriod.characters.map((person) => (
                  <div
                    key={person.id}
                    className="p-4 bg-[#0C1210] border border-[#C9A86A]/15 space-y-2.5"
                  >
                    <div className="flex items-start gap-3">
                      {person.imageSrc && (
                        <img
                          src={person.imageSrc}
                          alt={person.imageAlt ?? person.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-14 h-16 object-cover border border-[#C9A86A]/35 shrink-0"
                        />
                      )}
                      <div className="space-y-1 min-w-0">
                        <p className="font-serif text-lg font-semibold text-[#EAE6DF] leading-snug">
                          {person.name}
                        </p>
                        <p className="text-xs font-mono text-[#DFC28D]">
                          {person.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A2ACA6] leading-relaxed">
                      {person.connectionToPiratini}
                    </p>
                    {person.photoCredit && (
                      <p className="text-[10px] font-mono text-[#C9A86A]/80">
                        {person.photoCredit}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Story Synthesis */}
            <div className="p-4 bg-[#0D1A15] border border-[#C9A86A]/20">
              <p className="text-xs font-mono text-[#C9A86A] mb-1">
                SÍNTESE HISTÓRICA
              </p>
              <p className="text-sm text-[#EAE6DF]/90 leading-relaxed">
                {currentPeriod.stories}
              </p>
            </div>
          </div>

          {/* Right Archival Frame + Related Landmarks Cross-Links */}
          <div className="lg:col-span-5 space-y-6">
            <ArchivalFrame
              motif={currentPeriod.frameMotif}
              label={`PERÍODO ${currentPeriod.yearLabel}`}
              sublabel={currentPeriod.frameCaption}
              imageSrc={currentPeriod.imageSrc}
              imageAlt={currentPeriod.imageAlt}
              photoCredit={currentPeriod.photoCredit}
              aspectClass="aspect-[4/3]"
            />

            <div className="border-t border-[#C9A86A]/15 pt-5 space-y-3">
              <h4 className="text-xs font-mono tracking-wider text-[#C9A86A]">
                LUGARES RELACIONADOS (ABRIR DOSSIÊ)
              </h4>
              <div className="flex flex-col gap-2.5">
                {relatedLandmarks.map((landmark) => (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => onOpenLandmarkDossier(landmark.id)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left bg-[#0C1210] hover:bg-[#11201A] border border-[#C9A86A]/20 hover:border-[#C9A86A]/55 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono text-[#C9A86A]">
                        {landmark.code}
                      </span>
                      <span className="block text-sm font-medium text-[#EAE6DF] truncate">
                        {landmark.name}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#DFC28D] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
