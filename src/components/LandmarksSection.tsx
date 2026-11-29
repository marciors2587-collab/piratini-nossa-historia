import React, { useEffect, useMemo, useState } from 'react';
import {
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
      className="py-20 sm:py-24 bg-[#0C1210] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              03 · PRÉDIOS, SOBRADOS E DOSSIÊS HISTÓRICOS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
              Patrimônio edificado e marcos históricos de Piratini
            </h2>
          </div>
          <p className="text-sm text-[#A2ACA6] max-w-md leading-relaxed">
            Cada prédio, sobrado ou local histórico identificado possui ficha individual com arquitetura, estado de preservação, fontes documentais, múltiplas fotografias quando disponíveis e conexão direta ao mapa GPS.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          role="group"
          aria-label="Filtrar prédios e marcos históricos"
          className="flex flex-wrap items-center gap-2 mb-10"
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
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors text-left sm:whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                  isActive
                    ? 'bg-emerald-900 text-[#EAE6DF] border-[#C9A86A]/50'
                    : 'bg-[#080D0B] text-[#A2ACA6] hover:text-[#EAE6DF] border-[#C9A86A]/20'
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
            const photoCount = landmark.galleryImages?.length ?? (landmark.imageSrc ? 1 : 0);

            return (
              <article
                key={landmark.id}
                className={`group flex flex-col justify-between border border-[#C9A86A]/20 bg-[#080D0B] hover:border-[#C9A86A]/45 transition-colors ${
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
                    aspectClass={isLead ? 'aspect-[16/8]' : 'aspect-[16/10]'}
                    compact={!isLead}
                  />

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                      <span className="font-mono text-[#C9A86A]">
                        {landmark.era}
                      </span>
                      {photoCount > 1 && (
                        <>
                          <span aria-hidden="true" className="text-[#A2ACA6]">
                            ·
                          </span>
                          <span className="font-mono text-[#A2ACA6] tabular-nums">
                            {photoCount} fotografias
                          </span>
                        </>
                      )}
                      {landmark.coordinates && (
                        <>
                          <span aria-hidden="true" className="text-[#A2ACA6]">
                            ·
                          </span>
                          <span className="font-mono text-emerald-400">
                            GPS verificado
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#EAE6DF] leading-snug">
                      {landmark.name}
                    </h3>

                    {landmark.alternateName && (
                      <p className="text-xs font-mono text-[#A2ACA6]">
                        {landmark.alternateName}
                      </p>
                    )}

                    <p className="text-sm text-[#A2ACA6] leading-relaxed">
                      {landmark.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#C9A86A]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#A2ACA6] truncate">
                    {landmark.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectLandmarkId(landmark.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] whitespace-nowrap shrink-0 py-1.5 px-3 border border-[#C9A86A]/25 hover:border-[#C9A86A]/60 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                  >
                    <span>Abrir Dossiê</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/88 backdrop-blur-sm"
          onClick={() => onSelectLandmarkId(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0B120F] border border-[#C9A86A]/35 p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#C9A86A]/15 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#C9A86A]">
                  {selectedLandmark.code} · {selectedLandmark.era} · DOSSIÊ HISTÓRICO
                </p>
                <h3
                  id="landmark-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#EAE6DF]"
                >
                  {selectedLandmark.name}
                </h3>
                {selectedLandmark.alternateName && (
                  <p className="text-sm text-[#DFC28D]">
                    {selectedLandmark.alternateName}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectLandmarkId(null)}
                aria-label="Fechar dossiê histórico"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#C9A86A]/30 text-[#EAE6DF] hover:text-[#DFC28D] hover:border-[#C9A86A] rounded-sm transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Photo / Archival Placeholder */}
            <div className="space-y-3">
              <ArchivalFrame
                motif={selectedLandmark.motif}
                label={`${selectedLandmark.code} · REGISTRO VISUAL`}
                sublabel={`Espaço reservado aguardando fotografia autêntica verificada de: ${selectedLandmark.name}`}
                imageSrc={activeModalImage?.src}
                imageAlt={activeModalImage?.alt ?? selectedLandmark.name}
                photoCredit={activeModalImage?.credit}
                aspectClass="aspect-[16/9]"
              />

              {activeModalImage?.caption && (
                <p className="text-xs text-[#A2ACA6] leading-relaxed">
                  {activeModalImage.caption}
                </p>
              )}

              {/* Multi-photo Selector Strip */}
              {modalImages.length > 1 && (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#C9A86A]">
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      OUTRAS FOTOGRAFIAS E ÂNGULOS DESTE PATRIMÔNIO ({modalImages.length})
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
                          className={`relative aspect-[4/3] overflow-hidden border rounded-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                            isCurrent
                              ? 'border-[#C9A86A] opacity-100'
                              : 'border-[#C9A86A]/20 opacity-65 hover:opacity-100'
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
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-[#C9A86A]/15 text-sm">
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-mono text-[#C9A86A]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LOCALIZAÇÃO VERIFICADA</span>
                </dt>
                <dd className="text-[#EAE6DF]">{selectedLandmark.location}</dd>
              </div>
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-mono text-[#C9A86A]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>PROTEÇÃO PATRIMONIAL</span>
                </dt>
                <dd className="text-[#EAE6DF]">{selectedLandmark.protection}</dd>
              </div>
              {selectedLandmark.preservationStatus && (
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-mono text-[#C9A86A]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>ESTADO DE PRESERVAÇÃO</span>
                  </dt>
                  <dd className="text-[#EAE6DF]/90 text-xs sm:text-sm leading-relaxed">
                    {selectedLandmark.preservationStatus}
                  </dd>
                </div>
              )}
              {selectedLandmark.historicalSource && (
                <div className="space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs font-mono text-[#C9A86A]">
                    <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>FONTES DOCUMENTAIS</span>
                  </dt>
                  <dd className="text-[#A2ACA6] text-xs sm:text-sm leading-relaxed">
                    {selectedLandmark.historicalSource}
                  </dd>
                </div>
              )}
            </dl>

            {/* GPS Action Bar */}
            {selectedLandmark.explorerPointId && onFocusExplorerPoint && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-[#080D0B] border border-[#C9A86A]/20">
                <div className="text-xs text-[#A2ACA6]">
                  {selectedLandmark.coordinates ? (
                    <span className="font-mono tabular-nums">
                      GPS confirmado: {selectedLandmark.coordinates.lat.toFixed(6)},{' '}
                      {selectedLandmark.coordinates.lng.toFixed(6)}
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#EAE6DF] bg-emerald-900 hover:bg-emerald-800 border border-[#C9A86A]/40 rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#DFC28D]" />
                  <span>Ver no Mapa GPS</span>
                </button>
              </div>
            )}

            {/* Dossier Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Seções do dossiê histórico"
              className="flex flex-wrap gap-1.5 p-1 bg-[#070A09] border border-[#C9A86A]/20 rounded-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={dossierTab === 'historia'}
                onClick={() => setDossierTab('historia')}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors sm:whitespace-nowrap ${
                  dossierTab === 'historia'
                    ? 'bg-emerald-900 text-[#EAE6DF] border border-[#C9A86A]/35'
                    : 'text-[#A2ACA6] hover:text-[#EAE6DF]'
                }`}
              >
                História &amp; Visitação
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dossierTab === 'arquitetura'}
                onClick={() => setDossierTab('arquitetura')}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors sm:whitespace-nowrap ${
                  dossierTab === 'arquitetura'
                    ? 'bg-emerald-900 text-[#EAE6DF] border border-[#C9A86A]/35'
                    : 'text-[#A2ACA6] hover:text-[#EAE6DF]'
                }`}
              >
                Arquitetura &amp; Cultura
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dossierTab === 'curiosidades'}
                onClick={() => setDossierTab('curiosidades')}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors sm:whitespace-nowrap ${
                  dossierTab === 'curiosidades'
                    ? 'bg-emerald-900 text-[#EAE6DF] border border-[#C9A86A]/35'
                    : 'text-[#A2ACA6] hover:text-[#EAE6DF]'
                }`}
              >
                Curiosidades &amp; Conexões
              </button>
            </div>

            {/* Tab 1: História & Visitação */}
            {dossierTab === 'historia' && (
              <div className="space-y-4">
                <div className="space-y-4 text-sm sm:text-base text-[#EAE6DF]/90 leading-relaxed">
                  {selectedLandmark.fullDescription.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
                {selectedLandmark.visitingInfo && (
                  <div className="p-4 bg-[#102019] border border-[#C9A86A]/20 text-sm text-[#DFC28D]">
                    <strong className="font-medium text-[#EAE6DF]">
                      Visitação:
                    </strong>{' '}
                    {selectedLandmark.visitingInfo}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Arquitetura & Importância Cultural */}
            {dossierTab === 'arquitetura' && (
              <div className="space-y-5">
                <div className="p-5 bg-[#080D0B] border border-[#C9A86A]/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C9A86A]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>CARACTERÍSTICAS ARQUITETÔNICAS</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#EAE6DF]/90 leading-relaxed">
                    {selectedLandmark.architecture}
                  </p>
                </div>

                <div className="p-5 bg-[#080D0B] border border-[#C9A86A]/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C9A86A]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>IMPORTÂNCIA CULTURAL E HISTÓRICA</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#EAE6DF]/90 leading-relaxed">
                    {selectedLandmark.culturalImportance}
                  </p>
                </div>
              </div>
            )}

            {/* Tab 3: Curiosidades Documentadas & Lugares Relacionados */}
            {dossierTab === 'curiosidades' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#C9A86A]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>CURIOSIDADES DOCUMENTADAS</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#EAE6DF]/90 leading-relaxed">
                    {selectedLandmark.documentedCuriosities.map((item, idx) => (
                      <li
                        key={idx}
                        className="p-3.5 bg-[#080D0B] border border-[#C9A86A]/15 flex items-start gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 bg-[#C9A86A] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {relatedLandmarks.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-[#C9A86A]/15">
                    <p className="text-xs font-mono text-[#C9A86A]">
                      LUGARES RELACIONADOS NO CIRCUITO HISTÓRICO
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {relatedLandmarks.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => onSelectLandmarkId(rel.id)}
                          className="flex items-center justify-between gap-2 p-3.5 text-left bg-[#080D0B] hover:bg-[#102019] border border-[#C9A86A]/20 hover:border-[#C9A86A]/55 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                        >
                          <div className="min-w-0">
                            <span className="block text-[11px] font-mono text-[#C9A86A]">
                              {rel.code}
                            </span>
                            <span className="block text-sm font-medium text-[#EAE6DF] truncate">
                              {rel.name}
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#DFC28D] shrink-0" />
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
