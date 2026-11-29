import React, { useState } from 'react';
import { Clock, MapPin, Navigation } from 'lucide-react';
import { WALKING_ITINERARY } from '../data/piratiniData';
import { ArchivalFrame } from './ArchivalFrame';

export const TourismSection: React.FC = () => {
  const [activeStopIndex, setActiveStopIndex] = useState(0);

  return (
    <section
      id="turismo"
      className="py-20 sm:py-24 bg-[#070A09] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
            06 · TURISMO E EXPLORAÇÃO
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
            Roteiros pelo centro histórico e pelas coxilhas
          </h2>
          <p className="text-base text-[#A2ACA6] leading-relaxed">
            Planeje uma visita consciente pelos principais marcos arquitetônicos do núcleo urbano tombado e conheça o potencial do turismo rural na Serra do Sudeste.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Walking Itinerary */}
          <div className="lg:col-span-7 border border-[#C9A86A]/20 bg-[#0C1210] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#C9A86A]/15 pb-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF]">
                  Percurso sugerido pelo Centro Histórico
                </h3>
                <p className="text-xs sm:text-sm text-[#A2ACA6] mt-1">
                  Quatro paradas fundamentais interligadas por vias tradicionais
                </p>
              </div>
              <Navigation className="w-5 h-5 text-[#C9A86A] shrink-0" aria-hidden="true" />
            </div>

            <div className="divide-y divide-[#C9A86A]/15">
              {WALKING_ITINERARY.map((stop, idx) => {
                const isSelected = idx === activeStopIndex;
                return (
                  <button
                    key={stop.step}
                    type="button"
                    onClick={() => setActiveStopIndex(idx)}
                    className={`w-full text-left py-4 px-3 -mx-3 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                      isSelected ? 'bg-[#102019]' : 'hover:bg-[#0F1914]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-sm text-[#C9A86A] tabular-nums pt-0.5 shrink-0">
                        {stop.step}
                      </span>
                      <div className="space-y-1">
                        <p className="font-serif text-xl font-medium text-[#EAE6DF]">
                          {stop.title}
                        </p>
                        <p className="text-xs font-mono text-[#DFC28D]">
                          {stop.context}
                        </p>
                        {isSelected && (
                          <p className="pt-1.5 text-sm text-[#A2ACA6] leading-relaxed">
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
            <div className="border border-[#C9A86A]/25 bg-[#0F1E18] p-6 sm:p-8 space-y-5">
              <div className="space-y-1 border-b border-[#C9A86A]/20 pb-4">
                <p className="text-xs font-mono text-[#C9A86A]">
                  INFORMAÇÕES VERIFICADAS DE VISITAÇÃO
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF]">
                  Museu Histórico Farroupilha
                </h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C9A86A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-mono text-[#A2ACA6]">ENDEREÇO</dt>
                    <dd className="text-[#EAE6DF] mt-0.5">
                      Rua Coronel Manoel Pedroso, nº 77 — Centro, Piratini — RS
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C9A86A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-mono text-[#A2ACA6]">HORÁRIOS DE VISITAÇÃO</dt>
                    <dd className="text-[#EAE6DF] mt-0.5 space-y-1">
                      <p>Terça a sexta-feira: 9h às 11h30 e 13h30 às 17h</p>
                      <p>Sábados, domingos e feriados: 14h30 às 17h</p>
                      <p className="text-[#DFC28D] font-medium">Entrada gratuita (Sedac-RS)</p>
                    </dd>
                  </div>
                </div>
              </dl>

              <p className="text-xs text-[#A2ACA6] leading-relaxed border-t border-[#C9A86A]/15 pt-4">
                Para os demais imóveis históricos e programação sazonal, recomenda-se confirmar os horários locais junto à Secretaria Municipal de Cultura e Turismo antes do deslocamento.
              </p>
            </div>

            <div className="border border-[#C9A86A]/20 bg-[#0C1210] overflow-hidden">
              <ArchivalFrame
                motif="coxilhas"
                label="SERRA DO SUDESTE · PIRATINI"
                imageSrc="/photos/panorama_piratini_serra_atual.jpg"
                imageAlt="Vista panorâmica do núcleo urbano de Piratini rodeado pelas coxilhas da Serra do Sudeste"
                photoCredit="Prefeitura Municipal de Piratini (Acervo Oficial)"
                aspectClass="aspect-[16/9]"
                compact
              />
              <div className="p-6 sm:p-7 space-y-3">
                <p className="text-xs font-mono text-[#C9A86A]">
                  EXTENSÃO RURAL
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF]">
                  Coxilhas e Estâncias da Serra do Sudeste
                </h3>
                <p className="text-sm text-[#A2ACA6] leading-relaxed">
                  Além do núcleo urbano tombado, o interior de Piratini oferece paisagens de campos ondulados, vivência rural nas estâncias tradicionais e contato direto com a hospitalidade e a culinária campeira gaúcha.
                </p>
                <a
                  href="#explorador"
                  className="inline-block pt-1 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] underline underline-offset-4 decoration-[#C9A86A]/40 hover:decoration-[#C9A86A]"
                >
                  Explorar pontos no mapa territorial
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
