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
      className="py-16 sm:py-22 bg-[#0A110C] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5 mb-10">
          <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
            02 · História de Piratini
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
            Da colonização açoriana à primeira capital republicana
          </h2>
          <p className="text-base text-[#B5C0B8] leading-relaxed">
            Percorra os capítulos que transformaram uma povoação da Serra do Sudeste no centro político e simbólico da Revolução Farroupilha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Chapter Selector Rail */}
          <div
            role="tablist"
            aria-label="Capítulos da história de Piratini"
            className="lg:col-span-4 flex flex-col rounded-2xl border border-[#243B2C] bg-[#132018] divide-y divide-[#243B2C] overflow-hidden"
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
                  className={`text-left px-5 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#42D392] ${
                    isSelected
                      ? 'bg-[#195538] text-[#F2F4F0]'
                      : 'bg-transparent text-[#B5C0B8] hover:bg-[#17291E] hover:text-[#F2F4F0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#42D392]' : 'text-[#D4A843]'
                      }`}
                    >
                      {chapter.index} · {chapter.period}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-xl font-semibold leading-snug">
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
            className="lg:col-span-8 rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-9 space-y-7"
          >
            <header className="space-y-2.5 border-b border-[#243B2C] pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#D4A843]">
                <span>Capítulo {activeChapter.index}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeChapter.period}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F2F4F0]">
                {activeChapter.title}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#3CD08E]">
                {activeChapter.subtitle}
              </p>
            </header>

            <div className="space-y-4 text-base text-[#D6DDD7] leading-relaxed max-w-prose">
              {activeChapter.narrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Editorial Pull Quote */}
            <blockquote className="py-5 border-t border-b border-[#243B2C] space-y-2">
              <p className="font-serif italic text-xl sm:text-2xl text-[#E5BF63] leading-snug">
                “{activeChapter.quote.text}”
              </p>
              <footer className="text-xs font-medium text-[#9BA89F]">
                — {activeChapter.quote.attribution}
              </footer>
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 text-xs sm:text-sm text-[#B5C0B8]">
              <span>
                <strong className="font-semibold text-[#F2F4F0]">
                  Registro central:
                </strong>{' '}
                {activeChapter.keyFact}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
