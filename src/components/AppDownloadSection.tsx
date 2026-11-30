import React, { useEffect, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  Download,
  FileArchive,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  DEFAULT_RELEASE_MANIFEST,
  loadAppReleaseState,
  ResolvedApkState,
} from '../utils/apkRelease';

const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Baixe o arquivo APK',
    description:
      'Acesse esta seção pelo navegador do seu celular Android e toque no botão BAIXAR APLICATIVO PIRATINI.',
  },
  {
    step: '02',
    title: 'Abra o arquivo baixado',
    description:
      'Ao concluir o download, toque na notificação do celular ou abra a pasta Downloads no aplicativo Arquivos.',
  },
  {
    step: '03',
    title: 'Autorize a fonte de instalação',
    description:
      'Caso o Android solicite permissão, toque em Configurações e ative "Permitir desta fonte" para o navegador utilizado.',
  },
  {
    step: '04',
    title: 'Confirme e abra o aplicativo',
    description:
      'Toque em Instalar, aguarde a conclusão e acesse o aplicativo Piratini diretamente pela tela inicial do aparelho.',
  },
];

export const AppDownloadSection: React.FC = () => {
  const [checking, setChecking] = useState(true);
  const [releaseState, setReleaseState] = useState<ResolvedApkState>({
    status: 'preparacao',
    appName: DEFAULT_RELEASE_MANIFEST.appName,
    apkUrl: null,
    downloadFileName: DEFAULT_RELEASE_MANIFEST.downloadFileName,
    version: null,
    releaseDate: null,
    fileSize: null,
    minAndroid: DEFAULT_RELEASE_MANIFEST.minAndroid,
    releaseNotices: DEFAULT_RELEASE_MANIFEST.releaseNotices,
  });

  useEffect(() => {
    let active = true;
    loadAppReleaseState()
      .then((resolved) => {
        if (active) {
          setReleaseState(resolved);
          setChecking(false);
        }
      })
      .catch(() => {
        if (active) {
          setChecking(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const isAvailable =
    !checking && releaseState.status === 'available' && Boolean(releaseState.apkUrl);

  return (
    <section
      id="baixar-aplicativo"
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      {/* Âncora legada preservada para compatibilidade com links existentes */}
      <span id="aplicativo" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Cabeçalho da Seção */}
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
            07 · Aplicativo Oficial para Android
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
            BAIXE O APLICATIVO PIRATINI
          </h2>
          <p className="text-base text-[#B5C0B8] leading-relaxed">
            Instale diretamente em celulares Android a versão móvel do projeto{' '}
            <strong className="font-semibold text-[#F2F4F0]">
              Piratini — Nossa História, Nossa Cidade
            </strong>{' '}
            para consultar marcos históricos, mapas e acervos em qualquer lugar.
          </p>
        </div>

        {/* Grade Principal: Cartão de Download + Painel de Avisos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Coluna Esquerda: Download / Estado de Preparação e Ficha Técnica */}
          <div className="lg:col-span-7 rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#243B2C] pb-5">
                <div className="flex items-center gap-3.5">
                  <span className="w-12 h-12 rounded-2xl bg-[#195538] border border-[#3CD08E]/35 flex items-center justify-center text-[#42D392] shrink-0">
                    <Smartphone className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0] leading-snug">
                      {releaseState.appName}
                    </h3>
                    <p className="text-xs text-[#9BA89F] mt-0.5">
                      Pacote Android oficial (.apk) · Distribuição direta pelo portal
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold">
                  {checking ? (
                    <span className="text-[#9BA89F]">Verificando arquivo...</span>
                  ) : isAvailable ? (
                    <span className="inline-flex items-center gap-1.5 text-[#42D392]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Disponível para download</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#E5BF63]">
                      <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Aplicativo em preparação</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Área de Ação Principal */}
              {checking ? (
                <div className="p-5 rounded-xl bg-[#0C150F] border border-[#243B2C] text-sm text-[#B5C0B8]">
                  Verificando a disponibilidade oficial do arquivo APK no servidor...
                </div>
              ) : isAvailable && releaseState.apkUrl ? (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <a
                      href={releaseState.apkUrl}
                      download={releaseState.downloadFileName}
                      className="inline-flex items-center justify-center gap-3 px-7 py-4 text-sm sm:text-base font-bold tracking-wide text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
                    >
                      <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>BAIXAR APLICATIVO PIRATINI</span>
                    </a>

                    <p className="text-xs text-[#B5C0B8] leading-relaxed">
                      Arquivo: <span className="text-[#F2F4F0] font-medium">{releaseState.downloadFileName}</span>
                      <br />
                      Download direto e gratuito, sem intermediários.
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-5 sm:p-6 rounded-xl bg-[#0C150F] border border-[#D4A843]/40 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5 text-[#E5BF63]">
                    <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <p className="font-serif text-xl font-semibold text-[#F2F4F0]">
                      Aplicativo em preparação
                    </p>
                  </div>
                  <p className="text-sm text-[#B5C0B8] leading-relaxed">
                    No momento não há nenhum arquivo APK publicado para download neste servidor. Assim que o pacote oficial for disponibilizado, o botão{' '}
                    <strong className="font-semibold text-[#F2F4F0]">
                      BAIXAR APLICATIVO PIRATINI
                    </strong>{' '}
                    será exibido automaticamente aqui.
                  </p>
                </div>
              )}

              {/* Ficha Técnica: Tamanho, Versão, Data e Sistema */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#243B2C] tabular-nums">
                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#9BA89F]">Versão</dt>
                  <dd className="text-sm font-semibold text-[#F2F4F0]">
                    {isAvailable ? releaseState.version ?? 'Não informada' : 'Em preparação'}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#9BA89F]">Tamanho</dt>
                  <dd className="text-sm font-semibold text-[#F2F4F0]">
                    {isAvailable ? releaseState.fileSize ?? 'Verificando' : '—'}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#9BA89F]">Atualização</dt>
                  <dd className="text-sm font-semibold text-[#F2F4F0]">
                    {isAvailable ? releaseState.releaseDate ?? 'A confirmar' : '—'}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs font-medium text-[#9BA89F]">Sistema</dt>
                  <dd className="text-sm font-semibold text-[#3CD08E]">
                    {releaseState.minAndroid}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Nota de Segurança e Integridade */}
            <div className="pt-4 border-t border-[#243B2C] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9BA89F]">
              <p className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3CD08E] shrink-0" aria-hidden="true" />
                <span>
                  Disponibilização direta pelo domínio oficial do portal, sem anúncios ou instaladores paralelos.
                </span>
              </p>
              <span className="inline-flex items-center gap-1.5 text-[#D4A843] shrink-0">
                <FileArchive className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Formato .apk (Android)</span>
              </span>
            </div>
          </div>

          {/* Coluna Direita: Avisos sobre Novas Versões */}
          <aside
            aria-label="Avisos sobre novas versões do aplicativo"
            className="lg:col-span-5 rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-[#243B2C] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#D4A843]">
                    Canal de Atualizações
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0] mt-1">
                    Avisos sobre novas versões
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#134D32] flex items-center justify-center text-[#42D392] shrink-0">
                  <Bell className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              {releaseState.releaseNotices.length > 0 ? (
                <ul className="divide-y divide-[#243B2C]">
                  {releaseState.releaseNotices.map((notice) => (
                    <li key={notice.id} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-[#3CD08E] font-medium tabular-nums">
                        <span>{notice.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D4A843]">Aviso oficial</span>
                      </div>
                      <h4 className="font-serif text-lg font-semibold text-[#F2F4F0]">
                        {notice.title}
                      </h4>
                      <p className="text-sm text-[#B5C0B8] leading-relaxed">
                        {notice.message}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#B5C0B8] leading-relaxed">
                  Novos avisos de lançamento, melhorias e correções do aplicativo Android serão listados neste painel assim que publicados.
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-[#243B2C] text-xs text-[#9BA89F] leading-relaxed">
              Dica: mantenha sempre a versão mais recente instalada para acompanhar novos roteiros, fotografias históricas e melhorias de mapa.
            </div>
          </aside>
        </div>

        {/* Instruções Simples de Instalação no Android */}
        <div className="rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#243B2C] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#3CD08E]">
                Guia Rápido · Passo a Passo
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0]">
                Como instalar no seu celular Android
              </h3>
            </div>
            <p className="text-xs text-[#9BA89F] md:max-w-sm leading-relaxed">
              Por ser instalado diretamente pelo site fora da Play Store, o Android solicita uma confirmação simples na primeira vez.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTALL_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-[#0C150F] border border-[#243B2C] space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#134D32] text-[#42D392] text-xs font-semibold tabular-nums">
                  {item.step}
                </span>
                <h4 className="font-serif text-lg font-semibold text-[#F2F4F0] leading-snug">
                  {item.title}
                </h4>
                <p className="text-sm text-[#B5C0B8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#9BA89F] leading-relaxed pt-2 border-t border-[#243B2C]">
            Acessando pelo computador ou tablet? Baixe o arquivo quando disponível e transfira para o celular Android, ou abra este mesmo endereço diretamente pelo navegador do telefone.
          </p>
        </div>
      </div>
    </section>
  );
};
