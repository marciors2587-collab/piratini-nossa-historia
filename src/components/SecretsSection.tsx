import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  EyeOff,
  FileSearch,
  Sparkles,
} from 'lucide-react';
import { PIRATINI_SECRETS } from '../data/piratiniData';
import { SecretStatus } from '../types/portal';

interface SecretsSectionProps {
  onOpenLandmarkDossier: (landmarkId: string) => void;
}

type SecretFilter = 'todos' | SecretStatus;

const FILTERS: { id: SecretFilter; label: string }[] = [
  { id: 'todos', label: 'Todas' },
  { id: 'documentado', label: 'Documentadas' },
  { id: 'curadoria', label: 'Em Curadoria' },
];

export const SecretsSection: React.FC<SecretsSectionProps> = ({
  onOpenLandmarkDossier,
}) => {
  const [filter, setFilter] = useState<SecretFilter>('todos');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    'segredo-palacio-poa': true,
  });

  const filteredSecrets =
    filter === 'todos'
      ? PIRATINI_SECRETS
      : PIRATINI_SECRETS.filter((item) => item.status === filter);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="segredos"
      className="py-16 sm:py-22 bg-[#0A110C] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        {/* APK-inspired Curiosidade da Cidade Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
              04B · Curiosidade da Cidade · Você Sabia?
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
              Curiosidade da Cidade
            </h2>
            <p className="text-sm font-medium text-[#3CD08E]">
              Fatos marcantes da 1ª Capital Farroupilha
            </p>
            <p className="text-sm sm:text-base text-[#B5C0B8] leading-relaxed pt-1">
              Toque em qualquer cartão para revelar o registro completo. O portal distingue curiosidades comprovadas em fontes históricas daquelas que permanecem em curadoria documental.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar curiosidades por status documental"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#132018] border border-[#243B2C] rounded-full self-start lg:self-auto"
          >
            {FILTERS.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                    isActive
                      ? 'bg-[#195538] text-[#F2F4F0]'
                      : 'text-[#B5C0B8] hover:text-[#F2F4F0]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* APK Curiosidade da Cidade Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSecrets.map((secret) => {
            const isRevealed = Boolean(revealedIds[secret.id]);
            const isDocumented = secret.status === 'documentado';

            return (
              <article
                key={secret.id}
                className="rounded-2xl border border-[#243B2C] bg-[#132018] hover:border-[#3CD08E]/50 transition-colors flex flex-col justify-between p-6 space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs border-b border-[#243B2C] pb-3">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#D4A843]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{secret.category}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        isDocumented ? 'text-[#3CD08E]' : 'text-[#E5BF63]'
                      }`}
                    >
                      {isDocumented ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <FileSearch className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isDocumented ? 'Documentado' : 'Em Curadoria'}
                      </span>
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F2F4F0] leading-snug">
                    {secret.question}
                  </h3>

                  {!isRevealed ? (
                    <p className="text-sm text-[#B5C0B8] leading-relaxed">
                      {secret.teaser}
                    </p>
                  ) : (
                    <div className="space-y-3 pt-1">
                      <p className="text-sm text-[#EAECE7] leading-relaxed">
                        {secret.revealText}
                      </p>
                      <p className="text-xs font-medium text-[#D4A843] border-t border-[#243B2C] pt-2.5">
                        {secret.sourceNote}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#243B2C]">
                  <button
                    type="button"
                    aria-expanded={isRevealed}
                    onClick={() => toggleReveal(secret.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                      isRevealed
                        ? 'bg-[#0C150F] text-[#F2F4F0] border border-[#243B2C] hover:border-[#3CD08E]'
                        : 'bg-[#42D392] hover:bg-[#56DF9F] text-[#07160E]'
                    }`}
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ocultar</span>
                      </>
                    ) : (
                      <>
                        <span>Descobrir mais</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  {isRevealed && secret.relatedLandmarkId && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLandmarkDossier(secret.relatedLandmarkId!)
                      }
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#0C150F] border border-[#243B2C] hover:border-[#D4A843]/50 text-xs font-semibold text-[#E5BF63] hover:text-[#F2F4F0] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
                    >
                      <span>Ver Dossiê</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
