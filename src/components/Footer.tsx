import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#080E0A] text-[#B5C0B8] pt-14 pb-12 border-t border-[#243B2C]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#243B2C]">
          {/* Brand & Documentary Statement */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0] hover:text-[#42D392] transition-colors inline-block"
            >
              Piratini — Nossa História, Nossa Cidade
            </a>
            <p className="text-sm leading-relaxed max-w-md text-[#B5C0B8]">
              Portal histórico, cultural e turístico dedicado à primeira capital da República Rio-Grandense e Capital Símbolo do Rio Grande do Sul.
            </p>
            <p className="text-xs text-[#9BA89F] leading-relaxed max-w-md">
              Compromisso documental: todas as datas, marcos e endereços são provenientes de registros históricos verificados. As molduras fotográficas exibem exclusivamente fotografias autênticas de Piratini, RS.
            </p>
            <div className="pt-2 space-y-1 text-xs text-[#B5C0B8]">
              <p>
                Idealização e Desenvolvimento:{' '}
                <strong className="font-semibold text-[#F2F4F0]">
                  Márcio Vieira Nunes
                </strong>
              </p>
              <p>
                Contato oficial:{' '}
                <a
                  href="mailto:piratinirsfarroupilha@gmail.com?subject=Contato%20%E2%80%94%20Projeto%20Piratini"
                  className="font-medium text-[#42D392] hover:text-[#56DF9F] underline underline-offset-4 transition-colors"
                >
                  piratinirsfarroupilha@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3CD08E]">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#projeto" className="hover:text-[#F2F4F0] transition-colors">
                  Sobre o Projeto e Créditos
                </a>
              </li>
              <li>
                <a href="#fale-conosco" className="hover:text-[#F2F4F0] transition-colors">
                  Fale Conosco
                </a>
              </li>
              <li>
                <a href="#historia" className="hover:text-[#F2F4F0] transition-colors">
                  História de Piratini
                </a>
              </li>
              <li>
                <a href="#alem-do-tempo" className="hover:text-[#F2F4F0] transition-colors">
                  Piratini Além do Tempo
                </a>
              </li>
              <li>
                <a href="#ontem-e-hoje" className="hover:text-[#F2F4F0] transition-colors">
                  Piratini: Ontem e Hoje
                </a>
              </li>
              <li>
                <a href="#lugares" className="hover:text-[#F2F4F0] transition-colors">
                  Lugares e Dossiês Históricos
                </a>
              </li>
              <li>
                <a href="#explorador" className="hover:text-[#F2F4F0] transition-colors">
                  Mapa de Piratini (GPS)
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#F2F4F0] transition-colors">
                  Acervo Fotográfico
                </a>
              </li>
              <li>
                <a href="#segredos" className="hover:text-[#F2F4F0] transition-colors">
                  Curiosidade da Cidade
                </a>
              </li>
              <li>
                <a href="#cultura" className="hover:text-[#F2F4F0] transition-colors">
                  Cultura e Tradições
                </a>
              </li>
              <li>
                <a href="#turismo" className="hover:text-[#F2F4F0] transition-colors">
                  Turismo e Exploração
                </a>
              </li>
              <li>
                <a href="#baixar-aplicativo" className="hover:text-[#F2F4F0] transition-colors">
                  Baixe o Aplicativo Piratini
                </a>
              </li>
            </ul>
          </div>

          {/* Historical Sources & Credits */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4A843]">
              Referências e Créditos
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed">
              <li>
                Idealização, titularidade e desenvolvimento: Márcio Vieira Nunes — iniciativa cultural independente e sem fins lucrativos.
              </li>
              <li>
                Acervos públicos e documentais do IPHAN, IPHAE-RS, Projeto Linha Farroupilha, Prefeitura Municipal de Piratini e Wikimedia Commons.
              </li>
              <li>
                Secretaria de Estado da Cultura do Rio Grande do Sul (Sedac-RS) — Museu Histórico Farroupilha e Cartografia OpenStreetMap (ODbL).
              </li>
              <li>
                Créditos iconográficos e bibliográficos: Douglas Dutra (CC BY-SA 3.0), Erasmo de Havilland (CC BY-SA 4.0), Ritter Silveira Oliveira, Guilherme Litran, Antônio Parreiras, Azevedo Dutra e Pe. Hildebrando de Freitas Pedroso.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9BA89F]">
          <p>
            © {new Date().getFullYear()} Piratini — Nossa História, Nossa Cidade · Márcio Vieira Nunes.
          </p>
          <p className="font-semibold text-[#3CD08E]">
            Piratini · Rio Grande do Sul · Brasil
          </p>
        </div>
      </div>
    </footer>
  );
};
