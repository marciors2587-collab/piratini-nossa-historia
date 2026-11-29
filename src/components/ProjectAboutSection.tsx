import React from 'react';
import { ArchivalFrame } from './ArchivalFrame';

export const ProjectAboutSection: React.FC = () => {
  return (
    <section
      id="projeto"
      className="py-20 sm:py-24 bg-[#0C1210] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
                01 · APRESENTAÇÃO DO PROJETO
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
                Um portal dedicado à memória viva de Piratini
              </h2>
            </div>

            <div className="space-y-4 text-base text-[#A2ACA6] leading-relaxed max-w-prose">
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#C9A86A] first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                <strong className="font-medium text-[#EAE6DF]">Piratini — Nossa História, Nossa Cidade</strong> nasce como uma plataforma web independente voltada à valorização da história, do patrimônio arquitetônico, das tradições culturais e do potencial turístico do município no sul do Rio Grande do Sul.
              </p>
              <p>
                Construído em etapas planejadas, o projeto prioriza o rigor documental: cada marco histórico, endereço e referência patrimonial apresentados nesta primeira fase baseiam-se em registros verificados, evitando informações fictícias ou imagens genéricas.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#C9A86A]/15">
              <div>
                <dt className="text-xs font-mono text-[#C9A86A]">IDENTIDADE</dt>
                <dd className="mt-1 text-sm text-[#EAE6DF]">
                  Capital Símbolo do Rio Grande do Sul
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#C9A86A]">SALVAGUARDA</dt>
                <dd className="mt-1 text-sm text-[#EAE6DF]">
                  Conjunto tombado pelo IPHAN
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[#C9A86A]">COMPROMISSO</dt>
                <dd className="mt-1 text-sm text-[#EAE6DF]">
                  Apenas fotografias autênticas locais
                </dd>
              </div>
            </dl>
          </div>

          {/* Visual Frame Column */}
          <div className="lg:col-span-6">
            <ArchivalFrame
              motif="palacio"
              label="ACERVO REAL · PIRATINI, RS"
              sublabel="Pátio interno do Antigo Palácio da República Rio-Grandense (Museu Barbosa Lessa)."
              imageSrc="/photos/museu_barbosa_lessa_patio.jpg"
              imageAlt="Pátio interno do Museu Histórico Municipal Barbosa Lessa em Piratini, Rio Grande do Sul"
              photoCredit="Foto: Erasmo de Havilland / Wikimedia Commons (CC BY-SA 4.0)"
              aspectClass="aspect-[16/10]"
            />
            <p className="mt-3 text-xs font-serif italic text-[#A2ACA6]">
              Fig. 01 — Pátio interno do Museu Histórico Municipal Barbosa Lessa (Antigo Palácio da República Rio-Grandense, 1826), em Piratini, RS.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
