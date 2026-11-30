import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Search,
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
  const [searchQuery, setSearchQuery] = useState('');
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

  // Ensure externally requested plate is always discoverable even if filters or search were active
  useEffect(() => {
    if (!resolvedPlateId) return;
    const existsInAll = GALLERY_PLATES.some((p) => p.id === resolvedPlateId);
    if (!existsInAll) return;

    const normalized = searchQuery.trim().toLowerCase();
    const matchesCurrent = GALLERY_PLATES.some((plate) => {
      const matchesCat =
        activeCategory === 'todas' || plate.tags.includes(activeCategory);
      const matchesStat =
        statusFilter === 'todos' || plate.identificationStatus === statusFilter;
      const matchesQuery =
        !normalized ||
        plate.title.toLowerCase().includes(normalized) ||
        plate.location.toLowerCase().includes(normalized) ||
        plate.caption.toLowerCase().includes(normalized) ||
        (plate.eraOrYear ?? '').toLowerCase().includes(normalized);
      return (
        plate.id === resolvedPlateId && matchesCat && matchesStat && matchesQuery
      );
    });

    if (!matchesCurrent) {
      setActiveCategory('todas');
      setStatusFilter('todos');
      setSearchQuery('');
    }
  }, [resolvedPlateId, activeCategory, statusFilter, searchQuery]);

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
    const normalized = searchQuery.trim().toLowerCase();
    return GALLERY_PLATES.filter((plate) => {
      const matchesCategory =
        activeCategory === 'todas' || plate.tags.includes(activeCategory);
      const matchesStatus =
        statusFilter === 'todos' || plate.identificationStatus === statusFilter;
      const matchesQuery =
        !normalized ||
        plate.title.toLowerCase().includes(normalized) ||
        plate.location.toLowerCase().includes(normalized) ||
        plate.caption.toLowerCase().includes(normalized) ||
        plate.categoryLabel.toLowerCase().includes(normalized) ||
        (plate.eraOrYear ?? '').toLowerCase().includes(normalized);
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [activeCategory, statusFilter, searchQuery]);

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

  const hasActiveFilters =
    activeCategory !== 'todas' ||
    statusFilter !== 'todos' ||
    searchQuery.trim().length > 0;

  return (
    <section
      id="galeria"
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* APK-inspired Acervo Fotográfico Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
              04 · Acervo Fotográfico · Galeria Histórica Completa
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
              Acervo Fotográfico
            </h2>
            <p className="text-sm font-medium text-[#3CD08E]">
              Fotografias reais históricas e atuais de Piratini, RS
            </p>
            <p className="text-sm sm:text-base text-[#B5C0B8] leading-relaxed pt-1">
              Fotografias de época e registros contemporâneos do acervo oficial da Prefeitura Municipal de Piratini, coleções iconográficas e arquivos públicos.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-1 text-xs font-semibold tabular-nums shrink-0">
            <span className="text-[#E5BF63]">
              {visiblePlates.length} de {GALLERY_PLATES.length} pranchas exibidas
            </span>
            <span className="text-[#9BA89F]">
              {identifiedTotal} identificadas · {pendingTotal} em identificação documental
            </span>
          </div>
        </div>

        {/* APK Rounded Search Bar + Category & Status Pills */}
        <div className="space-y-4 mb-9">
          <div className="relative max-w-xl">
            <Search
              className="w-4 h-4 text-[#3CD08E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar prédio, rua, praça, época..."
              aria-label="Buscar fotografias no acervo"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[#132018] border border-[#243B2C] focus:border-[#42D392] text-sm text-[#F2F4F0] placeholder-[#8B9990] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#B5C0B8] hover:text-[#F2F4F0]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrar galeria por tema ou época"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              const count = categoryCounts[option.id] ?? 0;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                    isActive
                      ? 'bg-[#195538] text-[#F2F4F0] border-[#42D392]/60'
                      : 'bg-[#132018] text-[#B5C0B8] hover:text-[#F2F4F0] border-[#243B2C]'
                  }`}
                >
                  {option.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#243B2C]">
            <div
              role="group"
              aria-label="Filtrar por situação documental"
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-xs font-semibold text-[#9BA89F] mr-1">
                Curadoria:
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
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] ${
                      isActive
                        ? 'bg-[#C9A044] text-[#0A110C] border-[#D4A843]'
                        : 'bg-[#132018] text-[#B5C0B8] hover:text-[#F2F4F0] border-[#243B2C]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('todas');
                  setStatusFilter('todos');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#3CD08E] hover:text-[#F2F4F0] underline underline-offset-4"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Gallery Grid (APK Rounded-2xl Photo Cards) */}
        {visiblePlates.length === 0 ? (
          <div className="rounded-2xl border border-[#243B2C] bg-[#132018] p-10 text-center space-y-3">
            <p className="font-serif text-xl text-[#F2F4F0]">
              Nenhuma prancha corresponde à busca ou aos filtros selecionados.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('todas');
                setStatusFilter('todos');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors"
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
                  className="group rounded-2xl border border-[#243B2C] bg-[#132018] hover:border-[#3CD08E]/50 flex flex-col justify-between overflow-hidden transition-colors"
                >
                  <div>
                    <div className="relative p-2.5 pb-0">
                      <ArchivalFrame
                        motif={plate.motif}
                        label={`${plate.plateNumber} · Piratini, RS`}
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
                        className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0A110C]/85 backdrop-blur-sm border border-[#243B2C] text-xs font-medium text-[#F2F4F0] hover:text-[#42D392] hover:border-[#3CD08E] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                      >
                        <Expand className="w-3.5 h-3.5 text-[#3CD08E]" />
                        <span>Ampliar</span>
                      </button>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="font-semibold text-[#3CD08E]">
                          {plate.categoryLabel}
                        </span>
                        {plate.eraOrYear && (
                          <>
                            <span aria-hidden="true" className="text-[#9BA89F]">
                              ·
                            </span>
                            <span className="font-medium text-[#D4A843]">
                              {plate.eraOrYear}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-[#F2F4F0] leading-snug">
                        {plate.title}
                      </h3>

                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#3CD08E] truncate">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{plate.location}</span>
                      </p>

                      {isPendingId && (
                        <p className="text-xs font-medium text-[#E5BF63]">
                          Em identificação documental
                        </p>
                      )}

                      <p className="text-sm text-[#B5C0B8] leading-relaxed">
                        {plate.caption}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#243B2C] flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxPlateId(plate.id)}
                      className="text-xs font-semibold text-[#42D392] hover:text-[#F2F4F0] underline underline-offset-4 decoration-[#42D392]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                    >
                      Ampliar prancha
                    </button>

                    <div className="flex items-center gap-3 text-xs font-medium">
                      {plate.relatedLandmarkId && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenLandmarkDossier(plate.relatedLandmarkId!)
                          }
                          className="inline-flex items-center gap-1 text-[#D6DDD7] hover:text-[#F2F4F0] transition-colors"
                        >
                          <span>Dossiê</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4A843]" />
                        </button>
                      )}

                      {plate.relatedExplorerPointId && (
                        <button
                          type="button"
                          onClick={() =>
                            onFocusExplorerPoint(plate.relatedExplorerPointId!)
                          }
                          className="inline-flex items-center gap-1 text-[#D6DDD7] hover:text-[#F2F4F0] transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#3CD08E]" />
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
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-sm"
          onClick={() => setLightboxPlateId(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[94vh] overflow-y-auto rounded-3xl bg-[#101C14] border border-[#2C4836] p-5 sm:p-8 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#D4A843]">
                  {lightboxPlate.plateNumber} · {lightboxPlate.location}
                  {lightboxPlate.eraOrYear ? ` · ${lightboxPlate.eraOrYear}` : ''}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0]"
                >
                  {lightboxPlate.title}
                </h3>
                {lightboxPlate.identificationStatus === 'em-identificacao' && (
                  <p className="text-xs font-medium text-[#E5BF63]">
                    Registro autêntico do acervo municipal · Endereço e datação em identificação documental
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {visiblePlates.length > 1 && lightboxIndex >= 0 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => goToAdjacentPlate(-1)}
                      aria-label="Prancha anterior"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#243B2C] bg-[#132018] text-[#F2F4F0] hover:text-[#42D392] transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToAdjacentPlate(1)}
                      aria-label="Próxima prancha"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#243B2C] bg-[#132018] text-[#F2F4F0] hover:text-[#42D392] transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxPlateId(null)}
                  aria-label="Fechar visualização da prancha"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#243B2C] bg-[#132018] text-[#F2F4F0] hover:text-[#42D392] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Contained Lightbox Image Stage */}
            {lightboxPlate.imageSrc ? (
              <figure className="relative rounded-2xl bg-[#09100B] border border-[#243B2C] p-3 sm:p-4 space-y-2.5">
                <div className="flex items-center justify-center bg-[#060B08] rounded-xl overflow-hidden">
                  <img
                    src={lightboxPlate.imageSrc}
                    alt={lightboxPlate.imageAlt ?? lightboxPlate.title}
                    className="max-h-[60vh] w-auto max-w-full object-contain"
                  />
                </div>
                <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#B5C0B8] pt-2 border-t border-[#243B2C]">
                  <span>{lightboxPlate.archivalNote}</span>
                  {lightboxPlate.photoCredit && (
                    <span className="font-semibold text-[#D4A843] shrink-0">
                      {lightboxPlate.photoCredit}
                    </span>
                  )}
                </figcaption>
              </figure>
            ) : (
              <ArchivalFrame
                motif={lightboxPlate.motif}
                label={`${lightboxPlate.plateNumber} · Acervo Oficial`}
                sublabel={lightboxPlate.archivalNote}
                aspectClass="aspect-[16/9]"
              />
            )}

            {/* Caption & Cross-navigation Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[#243B2C]">
              <p className="text-sm text-[#D6DDD7] leading-relaxed max-w-2xl">
                {lightboxPlate.caption}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {lightboxPlate.relatedLandmarkId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLandmarkDossier(lightboxPlate.relatedLandmarkId!)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors"
                  >
                    <span>Abrir Dossiê do Prédio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {lightboxPlate.relatedExplorerPointId && (
                  <button
                    type="button"
                    onClick={() =>
                      onFocusExplorerPoint(lightboxPlate.relatedExplorerPointId!)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#F2F4F0] hover:text-[#42D392] bg-[#132018] border border-[#243B2C] rounded-full transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#3CD08E]" />
                    <span>Ver no Mapa GPS</span>
                  </button>
                )}

                {lightboxPlate.relatedComparisonId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenComparison(lightboxPlate.relatedComparisonId!)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#E5BF63] hover:text-[#F2F4F0] bg-[#132018] border border-[#D4A843]/40 rounded-full transition-colors"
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
