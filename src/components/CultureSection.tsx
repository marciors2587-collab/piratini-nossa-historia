import React from 'react';
import { CULTURAL_TRADITIONS } from '../data/piratiniData';
import { ArchivalFrame } from './ArchivalFrame';

export const CultureSection: React.FC = () => {
  return (
    <section
      id="cultura"
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl space-y-2.5 mb-10">
          <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
            05 · Cultura e Tradições
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
            Expressões vivas entre a fé açoriana e o espírito campeiro
          </h2>
          <p className="text-base text-[#B5C0B8] leading-relaxed">
            A identidade de Piratini manifesta-se tanto nas grandes celebrações cívicas da Semana Farroupilha quanto na devoção secular e nos saberes cotidianos das estâncias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CULTURAL_TRADITIONS.map((tradition) => (
            <article
              key={tradition.id}
              className="group rounded-2xl border border-[#243B2C] bg-[#132018] hover:border-[#3CD08E]/50 flex flex-col justify-between overflow-hidden transition-colors"
            >
              <div>
                <div className="p-2.5 pb-0">
                  <ArchivalFrame
                    motif={tradition.motif}
                    label={`Tradição ${tradition.index}`}
                    sublabel="Espaço reservado aguardando fotografia documental cultural de Piratini"
                    imageSrc={tradition.imageSrc}
                    imageAlt={tradition.imageAlt}
                    photoCredit={tradition.photoCredit}
                    aspectClass="aspect-[16/10]"
                    compact
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#D4A843]">
                      {tradition.origin}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0] leading-snug">
                      {tradition.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#B5C0B8] leading-relaxed">
                    {tradition.description}
                  </p>
                </div>
              </div>

              <ul className="px-6 pb-6 pt-4 border-t border-[#243B2C] space-y-2 text-xs sm:text-sm text-[#D6DDD7]">
                {tradition.highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#42D392] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
