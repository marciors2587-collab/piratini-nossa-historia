import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from 'lucide-react';
import { GALLERY_FILTER_OPTIONS, GALLERY_PLATES } from '../data/piratiniData';
import {
  GalleryCategory,
  GalleryIdentificationStatus,
  GalleryPlate,
} from '../types/portal';
import { ArchivalFrame } from './ArchivalFrame';

interface GallerySectionProps {
  activePlateId?: string | null;
  onActivePlateIdChange?: (plateId: string | null) => void;
  onOpenLandmarkDossier: (landmarkId: string) => void;
  onFocusExplorerPoint: (pointId: string) => void;
  onOpenComparison: (comparisonId: string) => void;
}

type StatusFilter = 'todos' | GalleryIdentificationStatus;

export const GallerySection: React.FC<GallerySectionProps> = ({
  activePlateId,
  onActivePlateIdChange,
  onOpenLandmarkDossier,
  onFocusExplorerPoint,
  onOpenComparison,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todas');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [internalPlateId, setInternalPlateId] = useState<string | null>(null);

  const resolvedPlateId =
    activePlateId !== undefined ? activePlateId : internalPlateId;

  const setLightboxPlateId = useCallback(
    (id: string | null) => {
      if (onActivePlateIdChange) {
        onActivePlateIdChange(id);
      } else {
        setInternalPlateId(id);
      }
    },
    [onActivePlateIdChange]
  );

  // Ensure externally requested plate is always discoverable even if filters were active
  useEffect(() => {
    if (!resolvedPlateId) return;
    const existsInAll = GALLERY_PLATES.some((p) => p.id === resolvedPlateId);
    if (!existsInAll) return;

    const matchesCurrent = GALLERY_PLATES.some(
      (plate) =>
        plate.id === resolvedPlateId &&
        (activeCategory === 'todas' || plate.tags.includes(activeCategory)) &&
        (statusFilter === 'todos' || plate.identificationStatus === statusFilter)
    );

    if (!matchesCurrent) {
      setActiveCategory('todas');
      setStatusFilter('todos');
    }
  }, [resolvedPlateId, activeCategory, statusFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      todas: GALLERY_PLATES.length,
      historicas: 0,
      atuais: 0,
      sobrados: 0,
      arquitetura: 0,
      patrimonio: 0,
      igrejas: 0,
      museus: 0,
      'ruas-pracas': 0,
      paisagens: 0,
      cultura: 0,
    };
    for (const plate of GALLERY_PLATES) {
      for (const tag of plate.tags) {
        counts[tag] = (counts[tag] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  const identifiedTotal = useMemo(
    () =>
      GALLERY_PLATES.filter((p) => p.identificationStatus === 'identificada')
        .length,
    []
  );
  const pendingTotal = GALLERY_PLATES.length - identifiedTotal;

  const visiblePlates = useMemo(() => {
    return GALLERY_PLATES.filter((plate) => {
      const matchesCategory =
        activeCategory === 'todas' || plate.tags.includes(activeCategory);
      const matchesStatus =
        statusFilter === 'todos' || plate.identificationStatus === statusFilter;
      return matchesCategory && matchesStatus;
    });
  }, [activeCategory, statusFilter]);

  const lightboxIndex = resolvedPlateId
    ? visiblePlates.findIndex((p) => p.id === resolvedPlateId)
    : -1;

  const lightboxPlate: GalleryPlate | null =
    lightboxIndex >= 0
      ? visiblePlates[lightboxIndex]
      : GALLERY_PLATES.find((p) => p.id === resolvedPlateId) ?? null;

  const goToAdjacentPlate = useCallback(
    (delta: -1 | 1) => {
      if (visiblePlates.length === 0 || lightboxIndex < 0) return;
      const nextIndex =
        (lightboxIndex + delta + visiblePlates.length) % visiblePlates.length;
      setLightboxPlateId(visiblePlates[nextIndex].id);
    },
    [visiblePlates, lightboxIndex, setLightboxPlateId]
  );

  useEffect(() => {
    if (!lightboxPlate) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxPlateId(null);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToAdjacentPlate(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToAdjacentPlate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxPlate, goToAdjacentPlate, setLightboxPlateId]);

  return (
    <section
      id="galeria"
      className="py-20 sm:py-24 bg-[#070A09] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              04 · GALERIA HISTÓRICA COMPLETA DE PIRATINI
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
              Acervo fotográfico histórico e contemporâneo
            </h2>
            <p className="text-sm sm:text-base text-[#A2ACA6] leading-relaxed">
              Fotografias reais de época e registros atuais do acervo oficial da Prefeitura Municipal de Piratini, coleções iconográficas históricas e arquivos públicos. Chapas antigas cujo endereço ainda carece de comprovação documental permanecem sinalizadas com transparência.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-1.5 text-xs font-mono tabular-nums shrink-0">
            <span className="text-[#DFC28D]">
              {visiblePlates.length} de {GALLERY_PLATES.length} pranchas exibidas
            </span>
            <span className="text-[#A2ACA6]">
              {identifiedTotal} identificadas · {pendingTotal} em identificação documental
            </span>
          </div>
        </div>

        {/* Category & Status Filters */}
        <div className="space-y-4 mb-10 p-4 sm:p-5 bg-[#0C1210] border border-[#C9A86A]/20">
          <div
            role="group"
            aria-label="Filtrar galeria por tema ou época"
            className="flex flex-wrap gap-1.5"
          >
            {GALLERY_FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              const count = categoryCounts[option.id] ?? 0;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                    isActive
                      ? 'bg-emerald-900 text-[#EAE6DF] border-[#C9A86A]/50'
                      : 'bg-[#080D0B] text-[#A2ACA6] hover:text-[#EAE6DF] border-[#C9A86A]/15'
                  }`}
                >
                  {option.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C9A86A]/10">
            <div
              role="group"
              aria-label="Filtrar por situação documental"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-[11px] font-mono text-[#A2ACA6] mr-1">
                CURADORIA:
              </span>
              {(
                [
                  { id: 'todos', label: `Todos (${GALLERY_PLATES.length})` },
                  {
                    id: 'identificada',
                    label: `Identificadas (${identifiedTotal})`,
                  },
                  {
                    id: 'em-identificacao',
                    label: `Em identificação (${pendingTotal})`,
                  },
                ] as { id: StatusFilter; label: string }[]
              ).map((item) => {
                const isActive = statusFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStatusFilter(item.id)}
                    className={`px-3 py-1.5 text-xs rounded-sm border transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                      isActive
                        ? 'bg-[#13261F] text-[#DFC28D] border-[#C9A86A]/60'
                        : 'bg-transparent text-[#A2ACA6] hover:text-[#EAE6DF] border-[#C9A86A]/15'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {(activeCategory !== 'todas' || statusFilter !== 'todos') && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('todas');
                  setStatusFilter('todos');
                }}
                className="text-xs text-[#DFC28D] hover:text-[#EAE6DF] underline underline-offset-4"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Gallery Grid */}
        {visiblePlates.length === 0 ? (
          <div className="border border-[#C9A86A]/20 bg-[#0C1210] p-10 text-center space-y-3">
            <p className="font-serif text-xl text-[#EAE6DF]">
              Nenhuma prancha corresponde à combinação de filtros selecionada.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('todas');
                setStatusFilter('todos');
              }}
              className="px-4 py-2 text-xs font-medium text-[#DFC28D] border border-[#C9A86A]/35 rounded-sm hover:border-[#C9A86A]"
            >
              Mostrar todo o acervo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePlates.map((plate) => {
              const isPendingId =
                plate.identificationStatus === 'em-identificacao';

              return (
                <article
                  key={plate.id}
                  className="group border border-[#C9A86A]/20 bg-[#0C1210] flex flex-col justify-between transition-colors hover:border-[#C9A86A]/45"
                >
                  <div>
                    <div className="relative">
                      <ArchivalFrame
                        motif={plate.motif}
                        label={`${plate.plateNumber} · ${plate.categoryLabel.toUpperCase()}`}
                        sublabel={plate.archivalNote}
                        imageSrc={plate.imageSrc}
                        imageAlt={plate.imageAlt}
                        photoCredit={plate.photoCredit}
                        objectPosition={plate.objectPosition}
                        aspectClass="aspect-[4/3]"
                        compact
                      />
                      <button
                        type="button"
                        onClick={() => setLightboxPlateId(plate.id)}
                        aria-label={`Ampliar ${plate.title}`}
                        className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 bg-[#070A09]/85 border border-[#C9A86A]/35 text-[#DFC28D] hover:text-[#EAE6DF] hover:border-[#C9A86A] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                      >
                        <Expand className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="text-[#C9A86A]">
                          {plate.categoryLabel}
                        </span>
                        {plate.eraOrYear && (
                          <>
                            <span aria-hidden="true" className="text-[#A2ACA6]">
                              ·
                            </span>
                            <span className="font-mono text-[11px] text-[#A2ACA6]">
                              {plate.eraOrYear}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-[#EAE6DF] leading-snug">
                        {plate.title}
                      </h3>

                      <p className="text-xs text-[#A2ACA6]/90 truncate">
                        {plate.location}
                      </p>

                      {isPendingId && (
                        <p className="text-[11px] font-mono text-[#DFC28D]">
                          Status · Em identificação documental
                        </p>
                      )}

                      <p className="text-sm text-[#A2ACA6] leading-relaxed">
                        {plate.caption}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#C9A86A]/10 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxPlateId(plate.id)}
                      className="text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] underline underline-offset-4 decoration-[#C9A86A]/40 hover:decoration-[#C9A86A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                    >
                      Ampliar prancha
                    </button>

                    <div className="flex items-center gap-3 text-xs">
                      {plate.relatedLandmarkId && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenLandmarkDossier(plate.relatedLandmarkId!)
                          }
                          className="inline-flex items-center gap-1 text-[#A2ACA6] hover:text-[#EAE6DF] transition-colors"
                        >
                          <span>Dossiê</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A86A]" />
                        </button>
                      )}

                      {plate.relatedExplorerPointId && (
                        <button
                          type="button"
                          onClick={() =>
                            onFocusExplorerPoint(plate.relatedExplorerPointId!)
                          }
                          className="inline-flex items-center gap-1 text-[#A2ACA6] hover:text-[#EAE6DF] transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Mapa</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxPlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-sm"
          onClick={() => setLightboxPlateId(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[94vh] overflow-y-auto bg-[#0A100E] border border-[#C9A86A]/35 p-5 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#C9A86A]">
                  {lightboxPlate.plateNumber} · {lightboxPlate.location}
                  {lightboxPlate.eraOrYear ? ` · ${lightboxPlate.eraOrYear}` : ''}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#EAE6DF]"
                >
                  {lightboxPlate.title}
                </h3>
                {lightboxPlate.identificationStatus === 'em-identificacao' && (
                  <p className="text-xs font-mono text-[#DFC28D]">
                    Registro autêntico do acervo municipal · Endereço e datação em identificação documental
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {visiblePlates.length > 1 && lightboxIndex >= 0 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => goToAdjacentPlate(-1)}
                      aria-label="Prancha anterior"
                      className="inline-flex items-center justify-center w-10 h-10 border border-[#C9A86A]/30 text-[#EAE6DF] hover:text-[#DFC28D] rounded-sm transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToAdjacentPlate(1)}
                      aria-label="Próxima prancha"
                      className="inline-flex items-center justify-center w-10 h-10 border border-[#C9A86A]/30 text-[#EAE6DF] hover:text-[#DFC28D] rounded-sm transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxPlateId(null)}
                  aria-label="Fechar visualização da prancha"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#C9A86A]/30 text-[#EAE6DF] hover:text-[#DFC28D] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Contained Lightbox Image Stage (preserves portrait & landscape integrity) */}
            {lightboxPlate.imageSrc ? (
              <figure className="relative bg-[#050807] border border-[#C9A86A]/25 p-3 sm:p-4 space-y-2.5">
                <div className="flex items-center justify-center bg-[#040605]">
                  <img
                    src={lightboxPlate.imageSrc}
                    alt={lightboxPlate.imageAlt ?? lightboxPlate.title}
                    className="max-h-[60vh] w-auto max-w-full object-contain"
                  />
                </div>
                <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A2ACA6] pt-2 border-t border-[#C9A86A]/15">
                  <span>{lightboxPlate.archivalNote}</span>
                  {lightboxPlate.photoCredit && (
                    <span className="font-mono text-[#DFC28D] shrink-0">
                      {lightboxPlate.photoCredit}
                    </span>
                  )}
                </figcaption>
              </figure>
            ) : (
              <ArchivalFrame
                motif={lightboxPlate.motif}
                label={`${lightboxPlate.plateNumber} · MOLDURA OFICIAL DO ACERVO`}
                sublabel={lightboxPlate.archivalNote}
                aspectClass="aspect-[16/9]"
              />
            )}

            {/* Caption & Cross-navigation Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[#C9A86A]/15">
              <p className="text-sm text-[#EAE6DF]/90 leading-relaxed max-w-2xl">
                {lightboxPlate.caption}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {lightboxPlate.relatedLandmarkId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLandmarkDossier(lightboxPlate.relatedLandmarkId!)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#EAE6DF] bg-emerald-900 hover:bg-emerald-800 border border-[#C9A86A]/40 rounded-sm transition-colors"
                  >
                    <span>Abrir Dossiê do Prédio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DFC28D]" />
                  </button>
                )}

                {lightboxPlate.relatedExplorerPointId && (
                  <button
                    type="button"
                    onClick={() =>
                      onFocusExplorerPoint(lightboxPlate.relatedExplorerPointId!)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] bg-[#080D0B] border border-[#C9A86A]/35 rounded-sm transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ver no Mapa GPS</span>
                  </button>
                )}

                {lightboxPlate.relatedComparisonId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenComparison(lightboxPlate.relatedComparisonId!)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] bg-[#080D0B] border border-[#C9A86A]/35 rounded-sm transition-colors"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                    <span>Comparar Ontem e Hoje</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
