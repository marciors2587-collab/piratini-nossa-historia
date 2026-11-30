import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Users,
} from 'lucide-react';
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
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
              02B · Piratini Além do Tempo · Linha do Tempo Interativa
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
              A memória de Piratini através dos séculos
            </h2>
            <p className="text-base text-[#B5C0B8] leading-relaxed">
              Navegue pelos períodos históricos para explorar acontecimentos confirmados, personagens documentados e os monumentos ligados a cada época.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Período anterior"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#243B2C] bg-[#132018] text-[#F2F4F0] hover:text-[#42D392] hover:border-[#3CD08E]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-semibold text-[#D4A843] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(TIMELINE_PERIODS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo período"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#243B2C] bg-[#132018] text-[#F2F4F0] hover:text-[#42D392] hover:border-[#3CD08E]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Timeline Rail */}
        <div
          role="tablist"
          aria-label="Seleção de períodos na linha do tempo de Piratini"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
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
                className={`p-4 rounded-2xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                  isSelected
                    ? 'bg-[#195538] text-[#F2F4F0] border-[#42D392]/60'
                    : 'bg-[#132018] text-[#B5C0B8] hover:bg-[#17291E] hover:text-[#F2F4F0] border-[#243B2C]'
                }`}
              >
                <span
                  className={`block text-xs font-semibold tabular-nums ${
                    isSelected ? 'text-[#42D392]' : 'text-[#D4A843]'
                  }`}
                >
                  {period.yearLabel}
                </span>
                <span className="mt-1 block font-serif text-base font-semibold leading-snug line-clamp-2">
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
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 lg:p-10"
        >
          {/* Left Narrative, Events & Characters */}
          <div className="lg:col-span-7 space-y-7">
            <header className="space-y-2 border-b border-[#243B2C] pb-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D4A843]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">{currentPeriod.yearLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Registro Cronológico</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F2F4F0]">
                {currentPeriod.eraTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#D6DDD7] leading-relaxed pt-1">
                {currentPeriod.context}
              </p>
            </header>

            {/* Documented Events */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3CD08E]">
                Acontecimentos Documentados
              </h4>
              <ul className="space-y-2.5 text-sm text-[#B5C0B8] leading-relaxed">
                {currentPeriod.events.map((ev, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#42D392] shrink-0"
                    />
                    <span className="text-[#EAECE7]">{ev}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documented Characters */}
            <div className="space-y-3 pt-4 border-t border-[#243B2C]">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3CD08E]">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Personagens Documentados no Período</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentPeriod.characters.map((person) => (
                  <div
                    key={person.id}
                    className="p-4 rounded-xl bg-[#0C150F] border border-[#243B2C] space-y-2.5"
                  >
                    <div className="flex items-start gap-3">
                      {person.imageSrc && (
                        <img
                          src={person.imageSrc}
                          alt={person.imageAlt ?? person.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-14 h-16 rounded-lg object-cover border border-[#2A4535] shrink-0"
                        />
                      )}
                      <div className="space-y-1 min-w-0">
                        <p className="font-serif text-lg font-semibold text-[#F2F4F0] leading-snug">
                          {person.name}
                        </p>
                        <p className="text-xs font-medium text-[#D4A843]">
                          {person.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#B5C0B8] leading-relaxed">
                      {person.connectionToPiratini}
                    </p>
                    {person.photoCredit && (
                      <p className="text-[11px] font-medium text-[#9BA89F]">
                        {person.photoCredit}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Story Synthesis */}
            <div className="p-4 rounded-xl bg-[#0F1E15] border border-[#243B2C]">
              <p className="text-xs font-semibold text-[#D4A843] mb-1">
                Síntese Histórica
              </p>
              <p className="text-sm text-[#EAECE7] leading-relaxed">
                {currentPeriod.stories}
              </p>
            </div>
          </div>

          {/* Right Archival Frame + Related Landmarks Cross-Links */}
          <div className="lg:col-span-5 space-y-6">
            <ArchivalFrame
              motif={currentPeriod.frameMotif}
              label={`Período ${currentPeriod.yearLabel}`}
              sublabel={currentPeriod.frameCaption}
              imageSrc={currentPeriod.imageSrc}
              imageAlt={currentPeriod.imageAlt}
              photoCredit={currentPeriod.photoCredit}
              aspectClass="aspect-[4/3]"
            />

            <div className="border-t border-[#243B2C] pt-5 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#3CD08E]">
                Lugares Relacionados (Abrir Dossiê)
              </h4>
              <div className="flex flex-col gap-2.5">
                {relatedLandmarks.map((landmark) => (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => onOpenLandmarkDossier(landmark.id)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left bg-[#0C150F] hover:bg-[#195538]/40 border border-[#243B2C] hover:border-[#3CD08E]/50 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-[#D4A843]">
                        {landmark.code}
                      </span>
                      <span className="block text-sm font-semibold text-[#F2F4F0] truncate">
                        {landmark.name}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#42D392] shrink-0" />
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
