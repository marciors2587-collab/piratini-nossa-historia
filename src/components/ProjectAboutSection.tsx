import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  Compass,
  Copy,
  Eye,
  History,
  Images,
  Info,
  LocateFixed,
  Mail,
} from 'lucide-react';
import { ArchivalFrame } from './ArchivalFrame';

const OFFICIAL_EMAIL = 'piratinirsfarroupilha@gmail.com';
const CONTACT_MAILTO = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
  'Contato — Projeto Piratini'
)}`;
const PROBLEM_MAILTO = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
  'Relato de problema — Site Piratini'
)}`;

const INTERACTIVE_EXPERIENCES = [
  {
    href: '#alem-do-tempo',
    icon: History,
    title: 'Linha do Tempo',
    subtitle: '1789 – Atual',
  },
  {
    href: '#ontem-e-hoje',
    icon: ArrowLeftRight,
    title: 'Ontem e Hoje',
    subtitle: 'Comparar épocas',
  },
  {
    href: '#explorador',
    icon: LocateFixed,
    title: 'GPS Próximo',
    subtitle: 'Locais no mapa',
  },
  {
    href: '#segredos',
    icon: Eye,
    title: 'Segredos',
    subtitle: 'Histórias raras',
  },
  {
    href: '#lugares',
    icon: Building2,
    title: 'Dossiês',
    subtitle: 'Patrimônio IPHAN',
  },
  {
    href: '#turismo',
    icon: Compass,
    title: 'Roteiros',
    subtitle: 'Centro e Serra',
  },
];

export const ProjectAboutSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(OFFICIAL_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="projeto"
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      {/* Âncoras complementares para acesso direto a Sobre o Projeto e Créditos */}
      <span id="sobre-o-projeto" className="sr-only" aria-hidden="true" />
      <span id="creditos" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12 sm:space-y-14">
        {/* Bloco 1: Cabeçalho Oficial + Sobre o Projeto + Moldura Patrimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Coluna Esquerda: Identidade e Propósito Cultural */}
          <div className="lg:col-span-6 space-y-6">
            {/* Cartão de Identificação do Projeto (padrão visual do aplicativo) */}
            <div className="rounded-2xl border border-[#243B2C] bg-[#132018] p-5 sm:p-6 flex items-center gap-4 sm:gap-5">
              <div
                aria-hidden="true"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#D4A843] bg-[#0C150F] flex items-center justify-center shrink-0 shadow-inner"
              >
                <svg
                  viewBox="0 0 64 64"
                  className="w-10 h-10 sm:w-12 sm:h-12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M32 7L51 14V31C51 43.2 42.8 52.8 32 57C21.2 52.8 13 43.2 13 31V14L32 7Z"
                    fill="#15472F"
                    stroke="#D4A843"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M21 23H43M32 15V46"
                    stroke="#E5BF63"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24 38C26.5 34.5 29.2 33 32 33C34.8 33 37.5 34.5 40 38"
                    stroke="#42D392"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="32" cy="18" r="2.2" fill="#E5BF63" />
                </svg>
              </div>

              <div className="space-y-1.5 min-w-0">
                <p className="text-xs font-semibold tracking-wide uppercase text-[#D4A843]">
                  01 · Primeira Capital Farroupilha
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0] leading-tight">
                  PIRATINI — Nossa História, Nossa Cidade
                </h2>
                <p className="font-serif italic text-sm sm:text-base text-[#B5C0B8]">
                  Uma cidade de história, tradição e beleza.
                </p>
              </div>
            </div>

            {/* Cartão Principal: Sobre o Projeto + Autoria */}
            <div className="rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-[#134D32] flex items-center justify-center text-[#42D392] shrink-0">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0] leading-snug">
                    Sobre o projeto
                  </h3>
                  <p className="text-xs font-medium text-[#3CD08E]">
                    Propósito cultural e memória histórica
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#B5C0B8] leading-relaxed">
                <p>
                  Idealizado para preservar, organizar e valorizar a memória histórica, arquitetônica e cultural de Piratini (RS), este projeto reúne registros documentais da Revolução Farroupilha, fichas completas do patrimônio edificado, roteiros turísticos, tradições gaúchas e fotografias reais antigas e atuais da cidade.
                </p>
                <p>
                  Cada edificação, rua histórica, praça e monumento foi catalogada com atenção às fontes patrimoniais e à identidade piratiniense, oferecendo acesso rápido e confiável a moradores, estudantes e visitantes.
                </p>
              </div>

              <div className="pt-5 border-t border-[#243B2C] space-y-1.5">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#3CD08E]">
                  Autoria e propriedade intelectual
                </h4>
                <p className="text-sm sm:text-base text-[#EAECE7] leading-relaxed">
                  Concepção, idealização e titularidade do projeto pertencem a{' '}
                  <strong className="font-semibold text-[#F2F4F0]">
                    Márcio Vieira Nunes
                  </strong>
                  , responsável pela diretriz editorial e patrimonial da iniciativa.
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Moldura Fotográfica Histórica + Síntese Patrimonial */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-3">
              <div className="p-2 rounded-2xl bg-[#132018] border border-[#243B2C]">
                <ArchivalFrame
                  motif="palacio"
                  label="Acervo Real · Piratini, RS"
                  sublabel="Pátio interno do Antigo Palácio da República Rio-Grandense (Museu Barbosa Lessa)."
                  imageSrc="/photos/museu_barbosa_lessa_patio.jpg"
                  imageAlt="Pátio interno do Museu Histórico Municipal Barbosa Lessa em Piratini, Rio Grande do Sul"
                  photoCredit="Foto: Erasmo de Havilland / Wikimedia Commons (CC BY-SA 4.0)"
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <p className="text-xs font-serif italic text-[#9BA89F] px-1">
                Fig. 01 — Pátio interno do Museu Histórico Municipal Barbosa Lessa (Antigo Palácio da República Rio-Grandense, 1826), em Piratini, RS.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#132018] border border-[#243B2C]">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#D4A843]">
                  Identidade
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#F2F4F0]">
                  Capital Símbolo do Rio Grande do Sul
                </dd>
              </div>
              <div className="p-4 rounded-xl bg-[#132018] border border-[#243B2C]">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#D4A843]">
                  Salvaguarda
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#F2F4F0]">
                  Conjunto tombado pelo IPHAN
                </dd>
              </div>
              <div className="p-4 rounded-xl bg-[#132018] border border-[#243B2C]">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#D4A843]">
                  Compromisso
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#F2F4F0]">
                  Apenas fotografias autênticas locais
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bloco 2: Sobre o Aplicativo + Placa Oficial de Créditos do Projeto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Sobre o aplicativo + Créditos fotográficos e fontes históricas */}
          <div className="lg:col-span-6 rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-[#134D32] flex items-center justify-center text-[#42D392] shrink-0">
                  <Info className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0] leading-snug">
                    Sobre o aplicativo
                  </h3>
                  <p className="text-xs font-medium text-[#3CD08E]">
                    Créditos, acervo e especificações
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#B5C0B8] leading-relaxed">
                Aplicativo Android nativo desenvolvido para consulta offline-ready ao acervo histórico, galeria fotográfica com comparações Antes e Depois, mapa interativo do Centro Histórico e do município, busca integrada e lista local de favoritos.
              </p>

              <div className="pt-5 border-t border-[#243B2C] flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[#0C150F] border border-[#243B2C] flex items-center justify-center text-[#42D392] shrink-0 mt-0.5">
                  <Images className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h4 className="text-base font-semibold text-[#F2F4F0]">
                    Créditos fotográficos e fontes históricas
                  </h4>
                  <p className="text-sm text-[#B5C0B8] leading-relaxed">
                    Acervos públicos e documentais do IPHAN, IPHAE, Projeto Linha Farroupilha, Prefeitura Municipal de Piratini e Wikimedia Commons.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#243B2C] flex items-center justify-between gap-4">
              <span className="text-xs text-[#9BA89F]">
                Versão Android disponível na seção de download oficial
              </span>
              <a
                href="#baixar-aplicativo"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#42D392] hover:text-[#56DF9F] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ver aplicativo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Placa Oficial: Créditos do Projeto (espelhando a referência dourada do app) */}
          <div className="lg:col-span-6 rounded-2xl border border-[#D4A843]/45 bg-[#101C14] p-6 sm:p-8 text-center flex flex-col justify-between gap-5">
            <div className="space-y-1.5 pb-4 border-b border-[#D4A843]/25">
              <p className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.22em] text-[#D4A843]">
                PIRATINI
              </p>
              <p className="text-xs text-[#B5C0B8]">
                História · Cultura · Memória
              </p>
            </div>

            <div className="space-y-5 my-auto">
              <div className="space-y-2.5">
                <h3 className="font-serif text-2xl font-semibold text-[#E5BF63]">
                  Créditos do projeto
                </h3>
                <p className="text-sm sm:text-base text-[#EAECE7] leading-relaxed max-w-md mx-auto">
                  Um projeto independente dedicado à preservação, valorização e divulgação da história, cultura e memória de Piratini — RS.
                </p>
              </div>

              <div className="rounded-xl border border-[#3CD08E]/35 bg-[#132018] px-5 py-4 max-w-md mx-auto space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4A843]">
                  IDEALIZAÇÃO E DESENVOLVIMENTO
                </p>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#F2F4F0]">
                  Márcio Vieira Nunes
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-lg font-semibold text-[#E5BF63]">
                  Projeto sem fins lucrativos
                </h4>
                <p className="text-sm text-[#B5C0B8] leading-relaxed max-w-md mx-auto">
                  Criado por amor à história de Piratini, com o propósito de manter viva a memória da cidade e compartilhar seu legado com todos.
                </p>
              </div>
            </div>

            <p className="pt-4 border-t border-[#D4A843]/25 font-serif italic text-sm sm:text-base text-[#D6DDD7]">
              Preservar o passado. Valorizar o presente. Inspirar o futuro.
            </p>
          </div>
        </div>

        {/* Bloco 3: Seção Destacada — FALE CONOSCO — AJUDE A MELHORAR O PIRATINI */}
        <div
          id="fale-conosco"
          className="scroll-mt-20 rounded-2xl border border-[#D4A843]/40 bg-[#132018] p-6 sm:p-8 lg:p-10"
        >
          <span id="contato" className="sr-only" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#D4A843]">
                Canal Oficial de Contato e Colaboração
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0] leading-tight">
                FALE CONOSCO — AJUDE A MELHORAR O PIRATINI
              </h3>
              <p className="text-sm sm:text-base text-[#B5C0B8] leading-relaxed max-w-2xl">
                Encontrou algum erro no site? Alguma fotografia precisa de correção? Tem uma informação histórica para compartilhar ou deseja enviar uma sugestão? Entre em contato conosco.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-2 text-[#9BA89F]">
                  <Mail className="w-4 h-4 text-[#42D392] shrink-0" aria-hidden="true" />
                  <span>E-mail oficial do projeto:</span>
                </span>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="font-semibold text-[#42D392] hover:text-[#56DF9F] underline underline-offset-4 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] rounded"
                >
                  {OFFICIAL_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar e-mail oficial do projeto"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#D6DDD7] hover:text-[#F2F4F0] bg-[#0C150F] border border-[#243B2C] hover:border-[#3CD08E]/50 rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#42D392]" aria-hidden="true" />
                      <span>E-mail copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#D4A843]" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-[#9BA89F]">
                Assuntos sugeridos: Erro no site · Fotografia · Informação histórica · Sugestão ou colaboração
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3.5">
              <a
                href={PROBLEM_MAILTO}
                className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 text-sm font-bold tracking-wide text-[#E5BF63] hover:text-[#F2F4F0] bg-[#0C150F] hover:bg-[#16241B] border border-[#D4A843]/55 hover:border-[#D4A843] rounded-full transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>RELATAR UM PROBLEMA</span>
              </a>

              <a
                href={CONTACT_MAILTO}
                className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 text-sm font-bold tracking-wide text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors whitespace-nowrap shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ENTRAR EM CONTATO</span>
              </a>

              <p className="text-xs text-[#9BA89F] text-center leading-relaxed">
                Os botões abrem o aplicativo de e-mail do seu dispositivo com o assunto preenchido automaticamente.
              </p>
            </div>
          </div>
        </div>

        {/* Bloco 4: Experiências Interativas (preservado integralmente) */}
        <div className="space-y-4 pt-4 border-t border-[#243B2C]">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0]">
              Experiências Interativas
            </h3>
            <p className="text-sm text-[#9BA89F]">
              Linha do tempo, comparador histórico, segredos e mapa territorial
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {INTERACTIVE_EXPERIENCES.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl bg-[#132018] hover:bg-[#17291E] border border-[#243B2C] hover:border-[#3CD08E]/50 p-4 flex flex-col items-start gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                >
                  <span className="w-11 h-11 rounded-full bg-[#134D32] group-hover:bg-[#196340] flex items-center justify-center text-[#42D392] transition-colors shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold text-[#F2F4F0] leading-tight">
                      {item.title}
                    </span>
                    <span className="block text-xs text-[#9BA89F] mt-0.5">
                      {item.subtitle}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
