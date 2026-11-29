import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, EyeOff, FileSearch } from 'lucide-react';
import { PIRATINI_SECRETS } from '../data/piratiniData';
import { SecretStatus } from '../types/portal';

interface SecretsSectionProps {
  onOpenLandmarkDossier: (landmarkId: string) => void;
}

type SecretFilter = 'todos' | SecretStatus;

const FILTERS: { id: SecretFilter; label: string }[] = [
  { id: 'todos', label: 'Todos os Registros' },
  { id: 'documentado', label: 'Conteúdo Documentado' },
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
      className="py-20 sm:py-24 bg-[#0C1210] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              04B · VOCÊ SABIA? — SEGREDOS DE PIRATINI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
              Fatos singulares e pesquisas em aberto
            </h2>
            <p className="text-sm sm:text-base text-[#A2ACA6] leading-relaxed">
              Toque em qualquer cartão para revelar o registro completo. O portal distingue explicitamente curiosidades comprovadas em fontes históricas daquelas que permanecem em curadoria documental.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar curiosidades por status documental"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#080D0B] border border-[#C9A86A]/20 rounded-sm self-start lg:self-auto"
          >
            {FILTERS.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                    isActive
                      ? 'bg-emerald-900 text-[#EAE6DF] border border-[#C9A86A]/35'
                      : 'text-[#A2ACA6] hover:text-[#EAE6DF] border border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Reveal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSecrets.map((secret) => {
            const isRevealed = Boolean(revealedIds[secret.id]);
            const isDocumented = secret.status === 'documentado';

            return (
              <article
                key={secret.id}
                className={`border transition-colors flex flex-col justify-between p-6 space-y-5 ${
                  isDocumented
                    ? 'border-[#C9A86A]/25 bg-[#080D0B]'
                    : 'border-[#C9A86A]/15 bg-[#0A0E0D]'
                }`}
              >
                <div className="space-y-4">
                  {/* Unboxed Metadata with Explicit Icon + Text Label */}
                  <div className="flex items-center justify-between gap-2 text-xs border-b border-[#C9A86A]/15 pb-3">
                    <span className="font-mono text-[#C9A86A]">{secret.code}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        isDocumented ? 'text-emerald-400' : 'text-[#DFC28D]'
                      }`}
                    >
                      {isDocumented ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <FileSearch className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isDocumented ? 'Conteúdo Documentado' : 'Em Curadoria'}
                      </span>
                    </span>
                  </div>

                  <p className="text-xs font-mono text-[#A2ACA6]">
                    {secret.category}
                  </p>

                  <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF] leading-snug">
                    {secret.question}
                  </h3>

                  {!isRevealed ? (
                    <p className="text-sm text-[#A2ACA6] leading-relaxed">
                      {secret.teaser}
                    </p>
                  ) : (
                    <div className="space-y-3 pt-1">
                      <p className="text-sm text-[#EAE6DF]/90 leading-relaxed">
                        {secret.revealText}
                      </p>
                      <p className="text-xs font-mono text-[#C9A86A]/90 border-t border-[#C9A86A]/15 pt-2.5">
                        {secret.sourceNote}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A86A]/10">
                  <button
                    type="button"
                    aria-expanded={isRevealed}
                    onClick={() => toggleReveal(secret.id)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#070A09] bg-[#C9A86A] hover:bg-[#DFC28D] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC28D]"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ocultar</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Revelar Registro</span>
                      </>
                    )}
                  </button>

                  {isRevealed && secret.relatedLandmarkId && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLandmarkDossier(secret.relatedLandmarkId!)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] underline underline-offset-4 decoration-[#C9A86A]/40 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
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
