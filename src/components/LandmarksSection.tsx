import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Building2,
  Camera,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { HISTORIC_LANDMARKS } from '../data/piratiniData';
import { LandmarkImage } from '../types/portal';
import { ArchivalFrame } from './ArchivalFrame';

interface LandmarksSectionProps {
  selectedLandmarkId: string | null;
  onSelectLandmarkId: (id: string | null) => void;
  onFocusExplorerPoint?: (pointId: string) => void;
}

type DossierTab = 'historia' | 'arquitetura' | 'curiosidades';
type LandmarkFilter = 'todos' | 'com-foto' | 'com-gps' | 'tombados';

export const LandmarksSection: React.FC<LandmarksSectionProps> = ({
  selectedLandmarkId,
  onSelectLandmarkId,
  onFocusExplorerPoint,
}) => {
  const [dossierTab, setDossierTab] = useState<DossierTab>('historia');
  const [landmarkFilter, setLandmarkFilter] = useState<LandmarkFilter>('todos');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const selectedLandmark =
    HISTORIC_LANDMARKS.find((lm) => lm.id === selectedLandmarkId) ?? null;

  useEffect(() => {
    setDossierTab('historia');
    setActiveImageIndex(0);
  }, [selectedLandmarkId]);

  useEffect(() => {
    if (!selectedLandmark) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectLandmarkId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedLandmark, onSelectLandmarkId]);

  const visibleLandmarks = useMemo(() => {
    if (landmarkFilter === 'com-foto') {
      return HISTORIC_LANDMARKS.filter((lm) => Boolean(lm.imageSrc));
    }
    if (landmarkFilter === 'com-gps') {
      return HISTORIC_LANDMARKS.filter((lm) => Boolean(lm.coordinates));
    }
    if (landmarkFilter === 'tombados') {
      return HISTORIC_LANDMARKS.filter(
        (lm) =>
          lm.protection.includes('IPHAN') || lm.protection.includes('IPHAE')
      );
    }
    return HISTORIC_LANDMARKS;
  }, [landmarkFilter]);

  const modalImages: LandmarkImage[] = useMemo(() => {
    if (!selectedLandmark) return [];
    if (
      selectedLandmark.galleryImages &&
      selectedLandmark.galleryImages.length > 0
    ) {
      return selectedLandmark.galleryImages;
    }
    if (selectedLandmark.imageSrc) {
      return [
        {
          src: selectedLandmark.imageSrc,
          alt: selectedLandmark.imageAlt ?? selectedLandmark.name,
          credit: selectedLandmark.photoCredit ?? 'Acervo Piratini',
        },
      ];
    }
    return [];
  }, [selectedLandmark]);

  const activeModalImage = modalImages[activeImageIndex] ?? modalImages[0];

  const relatedLandmarks = selectedLandmark
    ? HISTORIC_LANDMARKS.filter((lm) =>
        selectedLandmark.relatedLandmarkIds.includes(lm.id)
      )
    : [];

  return (
    <section
      id="lugares"
      className="py-16 sm:py-22 bg-[#0D1710] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
              03 · Lugares e Dossiês Históricos
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
              Patrimônio edificado e marcos históricos de Piratini
            </h2>
          </div>
          <p className="text-sm text-[#B5C0B8] max-w-md leading-relaxed">
            Cada prédio, sobrado ou local histórico identificado possui ficha individual com arquitetura, estado de preservação, fontes documentais, múltiplas fotografias e conexão direta ao mapa GPS.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filtrar prédios e marcos históricos"
          className="flex flex-wrap items-center gap-2 mb-9"
        >
          {(
            [
              { id: 'todos', label: `Todos os marcos (${HISTORIC_LANDMARKS.length})` },
              {
                id: 'com-foto',
                label: `Com fotografia (${HISTORIC_LANDMARKS.filter((l) => Boolean(l.imageSrc)).length})`,
              },
              {
                id: 'com-gps',
                label: `Com GPS no mapa (${HISTORIC_LANDMARKS.filter((l) => Boolean(l.coordinates)).length})`,
              },
              {
                id: 'tombados',
                label: 'Tombados IPHAN / IPHAE',
              },
            ] as { id: LandmarkFilter; label: string }[]
          ).map((option) => {
            const isActive = landmarkFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setLandmarkFilter(option.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-full border transition-colors text-left sm:whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                  isActive
                    ? 'bg-[#195538] text-[#F2F4F0] border-[#42D392]/60'
                    : 'bg-[#132018] text-[#B5C0B8] hover:text-[#F2F4F0] border-[#243B2C]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Landmarks Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleLandmarks.map((landmark, idx) => {
            const isLead = idx === 0 && landmarkFilter === 'todos';
            const photoCount =
              landmark.galleryImages?.length ?? (landmark.imageSrc ? 1 : 0);

            return (
              <article
                key={landmark.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#243B2C] bg-[#132018] hover:border-[#3CD08E]/50 p-2.5 transition-colors ${
                  isLead ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <ArchivalFrame
                    motif={landmark.motif}
                    label={landmark.code}
                    sublabel="Espaço reservado aguardando fotografia real verificada deste monumento em Piratini, RS"
                    imageSrc={landmark.imageSrc}
                    imageAlt={landmark.imageAlt}
                    photoCredit={landmark.photoCredit}
                    objectPosition={landmark.objectPosition}
                    aspectClass={isLead ? 'aspect-[16/8]' : 'aspect-[16/10]'}
                    compact={!isLead}
                  />

                  <div className="p-4 pt-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="font-semibold text-[#D4A843]">
                        {landmark.era}
                      </span>
                      {photoCount > 1 && (
                        <>
                          <span aria-hidden="true" className="text-[#9BA89F]">
                            ·
                          </span>
                          <span className="text-[#9BA89F] tabular-nums">
                            {photoCount} fotografias
                          </span>
                        </>
                      )}
                      {landmark.coordinates && (
                        <>
                          <span aria-hidden="true" className="text-[#9BA89F]">
                            ·
                          </span>
                          <span className="font-semibold text-[#3CD08E]">
                            GPS verificado
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0] leading-snug">
                      {landmark.name}
                    </h3>

                    {landmark.alternateName && (
                      <p className="text-xs font-medium text-[#9BA89F]">
                        {landmark.alternateName}
                      </p>
                    )}

                    <p className="text-sm text-[#B5C0B8] leading-relaxed">
                      {landmark.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-3 pt-3.5 border-t border-[#243B2C] flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-xs text-[#3CD08E] truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{landmark.location}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectLandmarkId(landmark.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] whitespace-nowrap shrink-0 py-2 px-4 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Enriched Dossiê Histórico Modal */}
      {selectedLandmark && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="landmark-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
          onClick={() => onSelectLandmarkId(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#101C14] border border-[#2C4836] p-5 sm:p-8 space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#243B2C] pb-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#D4A843]">
                  {selectedLandmark.code} · {selectedLandmark.era} · Dossiê Histórico
                </p>
                <h3
                  id="landmark-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2F4F0]"
                >
                  {selectedLandmark.name}
                </h3>
                {selectedLandmark.alternateName && (
                  <p className="text-sm font-medium text-[#3CD08E]">
                    {selectedLandmark.alternateName}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectLandmarkId(null)}
                aria-label="Fechar dossiê histórico"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#243B2C] bg-[#132018] text-[#F2F4F0] hover:text-[#42D392] hover:border-[#3CD08E] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Photo / Archival Placeholder */}
            <div className="space-y-3">
              <ArchivalFrame
                motif={selectedLandmark.motif}
                label={`${selectedLandmark.code} · Registro Visual`}
                sublabel={`Espaço reservado aguardando fotografia autêntica verificada de: ${selectedLandmark.name}`}
                imageSrc={activeModalImage?.src}
                imageAlt={activeModalImage?.alt ?? selectedLandmark.name}
                photoCredit={activeModalImage?.credit}
                objectPosition={selectedLandmark.objectPosition}
                aspectClass="aspect-[16/9]"
              />

              {activeModalImage?.caption && (
                <p className="text-xs text-[#B5C0B8] leading-relaxed">
                  {activeModalImage.caption}
                </p>
              )}

              {/* Multi-photo Selector Strip */}
              {modalImages.length > 1 && (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D4A843]">
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      Outras fotografias e ângulos ({modalImages.length})
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {modalImages.map((img, i) => {
                      const isCurrent = i === activeImageIndex;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveImageIndex(i)}
                          aria-label={img.caption ?? `Ver fotografia ${i + 1}`}
                          className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                            isCurrent
                              ? 'border-[#42D392] opacity-100'
                              : 'border-[#243B2C] opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Verified Location, Protection, Preservation & Sources */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-[#243B2C] text-sm">
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#3CD08E]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Localização Verificada</span>
                </dt>
                <dd className="text-[#F2F4F0]">{selectedLandmark.location}</dd>
              </div>
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#3CD08E]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Proteção Patrimonial</span>
                </dt>
                <dd className="text-[#F2F4F0]">{selectedLandmark.protection}</dd>
              </div>
              {selectedLandmark.preservationStatus && (
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#D4A843]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Estado de Preservação</span>
                  </dt>
                  <dd className="text-[#D6DDD7] text-xs sm:text-sm leading-relaxed">
                    {selectedLandmark.preservationStatus}
                  </dd>
                </div>
              )}
              {selectedLandmark.historicalSource && (
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#D4A843]">
                    <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Fontes Documentais</span>
                  </dt>
                  <dd className="text-[#B5C0B8] text-xs sm:text-sm leading-relaxed">
                    {selectedLandmark.historicalSource}
                  </dd>
                </div>
              )}
            </dl>

            {/* GPS Action Bar */}
            {selectedLandmark.explorerPointId && onFocusExplorerPoint && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#132018] border border-[#243B2C]">
                <div className="text-xs text-[#B5C0B8]">
                  {selectedLandmark.coordinates ? (
                    <span className="font-mono text-[#E5BF63] tabular-nums">
                      GPS confirmado: {selectedLandmark.coordinates.lat.toFixed(5)}°,{' '}
                      {selectedLandmark.coordinates.lng.toFixed(5)}°
                    </span>
                  ) : (
                    <span>
                      Registro disponível na lista territorial (coordenadas pontuais em verificação)
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onFocusExplorerPoint(selectedLandmark.explorerPointId!)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Ver no Mapa GPS</span>
                </button>
              </div>
            )}

            {/* Dossier Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Seções do dossiê histórico"
              className="flex flex-wrap gap-1.5 p-1.5 bg-[#0C150F] border border-[#243B2C] rounded-full"
            >
              <button
                type="button"
                role="tab"
                aria-selected={dossierTab === 'historia'}
                onClick={() => setDossierTab('historia')}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors sm:whitespace-nowrap ${
                  dossierTab === 'historia'
                    ? 'bg-[#195538] text-[#F2F4F0]'
                    : 'text-[#B5C0B8] hover:text-[#F2F4F0]'
                }`}
              >
                História &amp; Visitação
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dossierTab === 'arquitetura'}
                onClick={() => setDossierTab('arquitetura')}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors sm:whitespace-nowrap ${
                  dossierTab === 'arquitetura'
                    ? 'bg-[#195538] text-[#F2F4F0]'
                    : 'text-[#B5C0B8] hover:text-[#F2F4F0]'
                }`}
              >
                Arquitetura &amp; Cultura
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dossierTab === 'curiosidades'}
                onClick={() => setDossierTab('curiosidades')}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors sm:whitespace-nowrap ${
                  dossierTab === 'curiosidades'
                    ? 'bg-[#195538] text-[#F2F4F0]'
                    : 'text-[#B5C0B8] hover:text-[#F2F4F0]'
                }`}
              >
                Curiosidades &amp; Conexões
              </button>
            </div>

            {/* Tab 1 */}
            {dossierTab === 'historia' && (
              <div className="space-y-4">
                <div className="space-y-4 text-sm sm:text-base text-[#D6DDD7] leading-relaxed">
                  {selectedLandmark.fullDescription.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                {selectedLandmark.visitingInfo && (
                  <div className="p-4 rounded-xl bg-[#132018] border border-[#243B2C] text-sm text-[#E5BF63]">
                    <strong className="font-semibold text-[#F2F4F0]">
                      Visitação:
                    </strong>{' '}
                    {selectedLandmark.visitingInfo}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2 */}
            {dossierTab === 'arquitetura' && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-[#132018] border border-[#243B2C] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3CD08E]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Características Arquitetônicas</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#D6DDD7] leading-relaxed">
                    {selectedLandmark.architecture}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#132018] border border-[#243B2C] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#D4A843]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Importância Cultural e Histórica</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#D6DDD7] leading-relaxed">
                    {selectedLandmark.culturalImportance}
                  </p>
                </div>
              </div>
            )}

            {/* Tab 3 */}
            {dossierTab === 'curiosidades' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#D4A843]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Curiosidades Documentadas</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#D6DDD7] leading-relaxed">
                    {selectedLandmark.documentedCuriosities.map((item, idx) => (
                      <li
                        key={idx}
                        className="p-4 rounded-xl bg-[#132018] border border-[#243B2C] flex items-start gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#42D392] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {relatedLandmarks.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-[#243B2C]">
                    <p className="text-xs font-semibold text-[#3CD08E]">
                      Lugares Relacionados no Circuito Histórico
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {relatedLandmarks.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => onSelectLandmarkId(rel.id)}
                          className="flex items-center justify-between gap-2 p-3.5 text-left bg-[#132018] hover:bg-[#195538]/40 border border-[#243B2C] hover:border-[#3CD08E]/50 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                        >
                          <div className="min-w-0">
                            <span className="block text-[11px] font-semibold text-[#D4A843]">
                              {rel.code}
                            </span>
                            <span className="block text-sm font-semibold text-[#F2F4F0] truncate">
                              {rel.name}
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#42D392] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
