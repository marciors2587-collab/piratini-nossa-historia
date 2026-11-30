import React from 'react';
import { BookOpen, Compass, MapPin, Smartphone } from 'lucide-react';

const PLANNED_MODULES = [
  {
    icon: MapPin,
    title: 'Guia Patrimonial de Bolso',
    description:
      'Consulta organizada aos monumentos do Centro Histórico com fichas patrimoniais e contexto arquitetônico.',
  },
  {
    icon: Compass,
    title: 'Roteiro Histórico Offline',
    description:
      'Planejado para funcionar durante caminhadas pelas ruas antigas e áreas rurais de Piratini mesmo sem sinal estável.',
  },
  {
    icon: BookOpen,
    title: 'Acervo e Calendário Cultural',
    description:
      'Acompanhamento de datas históricas, Semana Farroupilha e manifestações tradicionais do município.',
  },
];

export const AndroidAppSection: React.FC = () => {
  return (
    <section
      id="aplicativo"
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Presentation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
                07 · Futuro Aplicativo Android
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
                A experiência histórica de Piratini preparada para o celular
              </h2>
              <p className="text-base text-[#B5C0B8] leading-relaxed max-w-2xl">
                Em paralelo a este portal web independente, encontra-se em planejamento um aplicativo Android dedicado ao visitante e ao cidadão piratiniense. Esta seção apresenta a visão conceitual dessa ferramenta — mantendo o portal web completo e independente.
              </p>
            </div>

            <div className="space-y-3">
              {PLANNED_MODULES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#132018] border border-[#243B2C] flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#134D32] flex items-center justify-center text-[#42D392] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl font-semibold text-[#F2F4F0]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#B5C0B8] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Conceptual Mobile Device Frame (Matching APK Visual Language) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[330px] border border-[#2A4535] bg-[#080E0A] p-3 rounded-[2rem] shadow-2xl">
              <div className="border border-[#243B2C] bg-gradient-to-b from-[#112217] to-[#0A110C] rounded-[1.5rem] p-5 space-y-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#D4A843]">
                  <span>Prévia Conceitual</span>
                  <Smartphone className="w-4 h-4 text-[#3CD08E]" aria-hidden="true" />
                </div>

                <div className="space-y-1.5 border-b border-[#243B2C] pb-4">
                  <p className="font-serif text-2xl font-bold text-[#F2F4F0] leading-tight">
                    Piratini
                  </p>
                  <p className="text-xs font-semibold text-[#3CD08E]">
                    Nossa História, Nossa Cidade
                  </p>
                  <p className="text-xs text-[#9BA89F] leading-relaxed pt-1">
                    Companheiro móvel independente inspirado na identidade visual do projeto.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-[#132018] border border-[#243B2C]">
                    <p className="text-[11px] font-semibold text-[#3CD08E]">
                      Roteiro a Pé
                    </p>
                    <p className="text-xs text-[#F2F4F0] mt-0.5">
                      Marcos históricos do Centro de Piratini
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#132018] border border-[#243B2C]">
                    <p className="text-[11px] font-semibold text-[#D4A843]">
                      Patrimônio IPHAN
                    </p>
                    <p className="text-xs text-[#F2F4F0] mt-0.5">
                      Fichas arquitetônicas e acervos reais
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#132018] border border-[#243B2C]">
                    <p className="text-[11px] font-semibold text-[#3CD08E]">
                      Tradições Locais
                    </p>
                    <p className="text-xs text-[#F2F4F0] mt-0.5">
                      Semana Farroupilha e Festa do Divino
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-center border-t border-[#243B2C]">
                  <span className="text-[11px] font-medium text-[#9BA89F]">
                    Portal web ativo · Versão móvel conceitual
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
