import React from 'react';
import { CULTURAL_TRADITIONS } from '../data/piratiniData';
import { ArchivalFrame } from './ArchivalFrame';

export const CultureSection: React.FC = () => {
  return (
    <section
      id="cultura"
      className="py-20 sm:py-24 bg-[#0C1210] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
            05 · CULTURA E TRADIÇÕES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
            Expressões vivas entre a fé açoriana e o espírito campeiro
          </h2>
          <p className="text-base text-[#A2ACA6] leading-relaxed">
            A identidade de Piratini manifesta-se tanto nas grandes celebrações cívicas da Semana Farroupilha quanto na devoção secular e nos saberes cotidianos das estâncias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CULTURAL_TRADITIONS.map((tradition) => (
            <article
              key={tradition.id}
              className="border border-[#C9A86A]/20 bg-[#080D0B] flex flex-col justify-between"
            >
              <div>
                <ArchivalFrame
                  motif={tradition.motif}
                  label={`TRADIÇÃO ${tradition.index}`}
                  sublabel="Espaço reservado aguardando fotografia documental cultural de Piratini"
                  imageSrc={tradition.imageSrc}
                  imageAlt={tradition.imageAlt}
                  photoCredit={tradition.photoCredit}
                  aspectClass="aspect-[16/10]"
                  compact
                />

                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-[#C9A86A]">
                      {tradition.origin}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF] leading-snug">
                      {tradition.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#A2ACA6] leading-relaxed">
                    {tradition.description}
                  </p>
                </div>
              </div>

              <ul className="px-6 pb-6 pt-4 border-t border-[#C9A86A]/10 space-y-2 text-xs sm:text-sm text-[#EAE6DF]/85">
                {tradition.highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 bg-[#C9A86A] shrink-0"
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
