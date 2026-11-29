import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050807] text-[#A2ACA6] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C9A86A]/15">
          {/* Brand & Documentary Statement */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#EAE6DF] hover:text-[#DFC28D] transition-colors inline-block"
            >
              Piratini — Nossa História, Nossa Cidade
            </a>
            <p className="text-sm leading-relaxed max-w-md">
              Portal histórico, cultural e turístico dedicado à primeira capital da República Rio-Grandense e Capital Símbolo do Rio Grande do Sul.
            </p>
            <p className="text-xs text-[#A2ACA6]/85 leading-relaxed max-w-md">
              Compromisso documental: todas as datas, marcos e endereços são provenientes de registros históricos verificados. As molduras fotográficas reservam espaço exclusivamente para fotografias autênticas de Piratini, RS.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-[#C9A86A]">
              NAVEGAÇÃO
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#projeto" className="hover:text-[#EAE6DF] transition-colors">
                  Apresentação do Projeto
                </a>
              </li>
              <li>
                <a href="#historia" className="hover:text-[#EAE6DF] transition-colors">
                  História de Piratini
                </a>
              </li>
              <li>
                <a href="#alem-do-tempo" className="hover:text-[#EAE6DF] transition-colors">
                  Piratini Além do Tempo
                </a>
              </li>
              <li>
                <a href="#ontem-e-hoje" className="hover:text-[#EAE6DF] transition-colors">
                  Piratini: Ontem e Hoje
                </a>
              </li>
              <li>
                <a href="#lugares" className="hover:text-[#EAE6DF] transition-colors">
                  Lugares e Dossiês Históricos
                </a>
              </li>
              <li>
                <a href="#explorador" className="hover:text-[#EAE6DF] transition-colors">
                  Explorador de Piratini (Mapa)
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#EAE6DF] transition-colors">
                  Galeria Fotográfica
                </a>
              </li>
              <li>
                <a href="#segredos" className="hover:text-[#EAE6DF] transition-colors">
                  Você Sabia? — Segredos
                </a>
              </li>
              <li>
                <a href="#cultura" className="hover:text-[#EAE6DF] transition-colors">
                  Cultura e Tradições
                </a>
              </li>
              <li>
                <a href="#turismo" className="hover:text-[#EAE6DF] transition-colors">
                  Turismo e Exploração
                </a>
              </li>
            </ul>
          </div>

          {/* Historical Sources & Credits */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-[#C9A86A]">
              REFERÊNCIAS E CRÉDITOS
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed">
              <li>
                Prefeitura Municipal de Piratini — Acervo Fotográfico Oficial e Arquivo Histórico Municipal (fotografias antigas e contemporâneas).
              </li>
              <li>
                IPHAN e IPHAE-RS — Tombamento do Conjunto Urbano, Casa de Garibaldi, Sobrado da Dorada, Moradia Egydio Rosa e Ponte do Império.
              </li>
              <li>
                Secretaria de Estado da Cultura do Rio Grande do Sul (Sedac-RS) — Museu Histórico Farroupilha e Cartografia OpenStreetMap (ODbL).
              </li>
              <li>
                Créditos iconográficos e bibliográficos: Douglas Dutra (CC BY-SA 3.0), Erasmo de Havilland (CC BY-SA 4.0), Guilherme Litran, Antônio Parreiras, Azevedo Dutra e Pe. Hildebrando de Freitas Pedroso.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A2ACA6]/80">
          <p>
            © {new Date().getFullYear()} Piratini — Nossa História, Nossa Cidade. Portal Histórico, Cultural e Turístico Independente.
          </p>
          <p className="font-mono text-[#C9A86A]/85">
            Piratini · Rio Grande do Sul · Brasil
          </p>
        </div>
      </div>
    </footer>
  );
};
