import React, { useState } from 'react';
import { HISTORY_CHAPTERS } from '../data/piratiniData';

export const HistorySection: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    HISTORY_CHAPTERS[0].id
  );

  const activeChapter =
    HISTORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? HISTORY_CHAPTERS[0];

  return (
    <section
      id="historia"
      className="py-20 sm:py-24 bg-[#070A09] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
            02 · HISTÓRIA DE PIRATINI
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
            Da colonização açoriana à primeira capital republicana
          </h2>
          <p className="text-base text-[#A2ACA6] leading-relaxed">
            Percorra os capítulos que transformaram uma povoação da Serra do Sudeste no centro político e simbólico da Revolução Farroupilha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Chapter Selector Rail */}
          <div
            role="tablist"
            aria-label="Capítulos da história de Piratini"
            className="lg:col-span-4 flex flex-col border border-[#C9A86A]/20 bg-[#0C1210] divide-y divide-[#C9A86A]/15"
          >
            {HISTORY_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`text-left px-5 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A86A] ${
                    isSelected
                      ? 'bg-[#12241D] text-[#EAE6DF]'
                      : 'bg-transparent text-[#A2ACA6] hover:bg-[#0F1A15] hover:text-[#EAE6DF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#C9A86A] tabular-nums">
                      {chapter.index} · {chapter.period}
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif text-xl font-medium leading-snug">
                    {chapter.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Editorial Column */}
          <article
            role="tabpanel"
            aria-label={activeChapter.title}
            className="lg:col-span-8 border border-[#C9A86A]/20 bg-[#0C1210] p-6 sm:p-10 space-y-8"
          >
            <header className="space-y-3 border-b border-[#C9A86A]/15 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#C9A86A]">
                <span>CAPÍTULO {activeChapter.index}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeChapter.period}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#EAE6DF]">
                {activeChapter.title}
              </h3>
              <p className="text-sm sm:text-base text-[#DFC28D]">
                {activeChapter.subtitle}
              </p>
            </header>

            <div className="space-y-5 text-base text-[#EAE6DF]/90 leading-relaxed max-w-prose">
              {activeChapter.narrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Editorial Pull Quote (no thick left border — top/bottom hairlines per editorial guide) */}
            <blockquote className="py-6 border-t border-b border-[#C9A86A]/20 space-y-2">
              <p className="font-serif italic text-xl sm:text-2xl text-[#DFC28D] leading-snug">
                “{activeChapter.quote.text}”
              </p>
              <footer className="text-xs font-mono text-[#A2ACA6]">
                — {activeChapter.quote.attribution}
              </footer>
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 text-xs sm:text-sm text-[#A2ACA6]">
              <span>
                <strong className="font-medium text-[#EAE6DF]">Registro central:</strong>{' '}
                {activeChapter.keyFact}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
