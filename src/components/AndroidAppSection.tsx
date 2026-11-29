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
      className="py-20 sm:py-24 bg-[#0C1210] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Presentation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
                07 · FUTURO APLICATIVO ANDROID
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
                A experiência histórica de Piratini preparada para o celular
              </h2>
              <p className="text-base text-[#A2ACA6] leading-relaxed max-w-2xl">
                Em paralelo a este portal web independente, encontra-se em planejamento um aplicativo Android dedicado ao visitante e ao cidadão piratiniense. Esta seção apresenta exclusivamente a visão conceitual dessa futura ferramenta — sem vínculo direto ou download nesta primeira etapa.
              </p>
            </div>

            <div className="divide-y divide-[#C9A86A]/15 border-t border-b border-[#C9A86A]/20">
              {PLANNED_MODULES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-4 flex items-start gap-4"
                  >
                    <div className="w-9 h-9 border border-[#C9A86A]/30 bg-[#080D0B] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#C9A86A]" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl font-medium text-[#EAE6DF]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#A2ACA6] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Conceptual Mobile Device Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[320px] border border-[#C9A86A]/35 bg-[#070A09] p-3 rounded-[1.5rem]">
              <div className="border border-[#C9A86A]/20 bg-gradient-to-b from-[#0E1D17] to-[#070A09] rounded-[1.1rem] p-5 space-y-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#C9A86A]">
                  <span>PRÉVIA CONCEITUAL</span>
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                </div>

                <div className="space-y-2 border-b border-[#C9A86A]/15 pb-4">
                  <p className="font-serif text-2xl font-semibold text-[#EAE6DF] leading-tight">
                    Piratini no Bolso
                  </p>
                  <p className="text-xs text-[#A2ACA6] leading-relaxed">
                    Companheiro móvel em desenvolvimento independente para futuras etapas do projeto.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 bg-[#09120E] border border-[#C9A86A]/15">
                    <p className="text-[10px] font-mono text-[#C9A86A]">ROTEIRO A PÉ</p>
                    <p className="text-xs text-[#EAE6DF] mt-0.5">
                      4 marcos do Centro Histórico
                    </p>
                  </div>
                  <div className="p-3 bg-[#09120E] border border-[#C9A86A]/15">
                    <p className="text-[10px] font-mono text-[#C9A86A]">PATRIMÔNIO IPHAN</p>
                    <p className="text-xs text-[#EAE6DF] mt-0.5">
                      Fichas arquitetônicas e acervos
                    </p>
                  </div>
                  <div className="p-3 bg-[#09120E] border border-[#C9A86A]/15">
                    <p className="text-[10px] font-mono text-[#C9A86A]">TRADIÇÕES LOCAIS</p>
                    <p className="text-xs text-[#EAE6DF] mt-0.5">
                      Semana Farroupilha e Festa do Divino
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-center border-t border-[#C9A86A]/15">
                  <span className="text-[11px] font-mono text-[#A2ACA6]">
                    Em planejamento · Sem conexão APK nesta etapa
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
