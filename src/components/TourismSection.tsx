import React, { useState } from 'react';
import { ArrowRight, Clock, MapPin, Navigation } from 'lucide-react';
import { WALKING_ITINERARY } from '../data/piratiniData';
import { ArchivalFrame } from './ArchivalFrame';

export const TourismSection: React.FC = () => {
  const [activeStopIndex, setActiveStopIndex] = useState(0);

  return (
    <section
      id="turismo"
      className="py-16 sm:py-22 bg-[#0A110C] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl space-y-2.5 mb-10">
          <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
            06 · Turismo e Exploração
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
            Roteiros pelo centro histórico e pelas coxilhas
          </h2>
          <p className="text-base text-[#B5C0B8] leading-relaxed">
            Planeje uma visita consciente pelos principais marcos arquitetônicos do núcleo urbano tombado e conheça o potencial do turismo rural na Serra do Sudeste.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Interactive Walking Itinerary */}
          <div className="lg:col-span-7 rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#243B2C] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0]">
                  Percurso sugerido pelo Centro Histórico
                </h3>
                <p className="text-xs sm:text-sm text-[#3CD08E] mt-1">
                  Quatro paradas fundamentais interligadas por vias tradicionais
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#134D32] flex items-center justify-center text-[#42D392] shrink-0">
                <Navigation className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-2.5">
              {WALKING_ITINERARY.map((stop, idx) => {
                const isSelected = idx === activeStopIndex;
                return (
                  <button
                    key={stop.step}
                    type="button"
                    onClick={() => setActiveStopIndex(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                      isSelected
                        ? 'bg-[#195538]/55 border-[#42D392]/50'
                        : 'bg-[#0C150F] border-[#243B2C] hover:border-[#3CD08E]/40'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold tabular-nums shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-[#C9A044] text-[#0A110C]'
                            : 'bg-[#134D32] text-[#42D392]'
                        }`}
                      >
                        {stop.step}
                      </span>
                      <div className="space-y-1">
                        <p className="font-serif text-xl font-semibold text-[#F2F4F0]">
                          {stop.title}
                        </p>
                        <p className="text-xs font-semibold text-[#D4A843]">
                          {stop.context}
                        </p>
                        {isSelected && (
                          <p className="pt-1.5 text-sm text-[#D6DDD7] leading-relaxed">
                            {stop.focus}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verified Practical Visiting Card & Rural Tourism */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-7 space-y-5">
              <div className="space-y-1 border-b border-[#243B2C] pb-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#D4A843]">
                  Informações Verificadas de Visitação
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0]">
                  Museu Histórico Farroupilha
                </h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#3CD08E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#9BA89F]">
                      Endereço
                    </dt>
                    <dd className="text-[#F2F4F0] mt-0.5">
                      Rua Coronel Manoel Pedroso, nº 77 — Centro, Piratini — RS
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#D4A843] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#9BA89F]">
                      Horários de Visitação
                    </dt>
                    <dd className="text-[#EAECE7] mt-0.5 space-y-1">
                      <p>Terça a sexta-feira: 9h às 11h30 e 13h30 às 17h</p>
                      <p>Sábados, domingos e feriados: 14h30 às 17h</p>
                      <p className="text-[#42D392] font-semibold">
                        Entrada gratuita (Sedac-RS)
                      </p>
                    </dd>
                  </div>
                </div>
              </dl>

              <p className="text-xs text-[#9BA89F] leading-relaxed border-t border-[#243B2C] pt-4">
                Para os demais imóveis históricos e programação sazonal, recomenda-se confirmar os horários locais junto à Secretaria Municipal de Cultura e Turismo antes do deslocamento.
              </p>
            </div>

            <div className="rounded-2xl border border-[#243B2C] bg-[#132018] overflow-hidden p-2.5">
              <ArchivalFrame
                motif="coxilhas"
                label="Serra do Sudeste · Piratini"
                imageSrc="/photos/panorama_piratini_serra_atual.jpg"
                imageAlt="Vista panorâmica do núcleo urbano de Piratini rodeado pelas coxilhas da Serra do Sudeste"
                photoCredit="Prefeitura Municipal de Piratini (Acervo Oficial)"
                aspectClass="aspect-[16/9]"
                compact
              />
              <div className="p-4 pt-5 space-y-3">
                <p className="text-xs font-semibold text-[#D4A843]">
                  Extensão Rural
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0]">
                  Coxilhas e Estâncias da Serra do Sudeste
                </h3>
                <p className="text-sm text-[#B5C0B8] leading-relaxed">
                  Além do núcleo urbano tombado, o interior de Piratini oferece paisagens de campos ondulados, vivência rural nas estâncias tradicionais e contato direto com a hospitalidade e a culinária campeira gaúcha.
                </p>
                <a
                  href="#explorador"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors"
                >
                  <span>Explorar pontos no mapa</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
