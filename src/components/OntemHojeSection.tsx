import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, MapPin } from 'lucide-react';
import { HISTORIC_LANDMARKS, ONTEM_HOJE_COMPARISONS } from '../data/piratiniData';
import { ArchivalFrame } from './ArchivalFrame';

interface OntemHojeSectionProps {
  selectedComparisonId?: string;
  onSelectComparisonId?: (id: string) => void;
  onOpenLandmarkDossier: (landmarkId: string) => void;
  onFocusExplorerPoint?: (pointId: string) => void;
}

export const OntemHojeSection: React.FC<OntemHojeSectionProps> = ({
  selectedComparisonId,
  onSelectComparisonId,
  onOpenLandmarkDossier,
  onFocusExplorerPoint,
}) => {
  const [internalSelectedId, setInternalSelectedId] = useState(
    ONTEM_HOJE_COMPARISONS[0].id
  );
  const [sliderPercent, setSliderPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const resolvedId = selectedComparisonId ?? internalSelectedId;

  const setSelectedId = (id: string) => {
    if (onSelectComparisonId) {
      onSelectComparisonId(id);
    } else {
      setInternalSelectedId(id);
    }
  };

  useEffect(() => {
    setSliderPercent(50);
  }, [resolvedId]);

  const current =
    ONTEM_HOJE_COMPARISONS.find((item) => item.id === resolvedId) ??
    ONTEM_HOJE_COMPARISONS[0];

  const linkedLandmark = HISTORIC_LANDMARKS.find(
    (lm) => lm.id === current.landmarkId
  );

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, Math.round(raw)));
    setSliderPercent(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="ontem-e-hoje"
      className="py-20 sm:py-24 bg-[#070A09] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              02C · PIRATINI: ONTEM E HOJE
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
              Comparador histórico dos monumentos da cidade
            </h2>
            <p className="text-base text-[#A2ACA6] leading-relaxed">
              Deslize o cursor ou utilize os controles para contrastar a memória histórica de cada local com sua preservação contemporânea. Somente anos e contextos confirmados são exibidos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto shrink-0">
            {linkedLandmark?.explorerPointId && onFocusExplorerPoint && (
              <button
                type="button"
                onClick={() =>
                  onFocusExplorerPoint(linkedLandmark.explorerPointId!)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] border border-[#C9A86A]/30 hover:border-[#C9A86A]/65 bg-[#0C1210] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver no Mapa GPS</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenLandmarkDossier(current.landmarkId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] border border-[#C9A86A]/30 hover:border-[#C9A86A]/65 bg-[#0C1210] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
            >
              <span>Abrir Dossiê Completo</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Monument Selector */}
        <div
          role="group"
          aria-label="Selecionar monumento para comparar Ontem e Hoje"
          className="flex flex-wrap gap-2"
        >
          {ONTEM_HOJE_COMPARISONS.map((item) => {
            const isSelected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setSliderPercent(50);
                }}
                className={`px-4 py-2.5 text-xs font-medium rounded-sm border transition-colors text-left sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                  isSelected
                    ? 'bg-emerald-900 text-[#EAE6DF] border-[#C9A86A]/50'
                    : 'bg-[#0C1210] text-[#A2ACA6] hover:text-[#EAE6DF] border-[#C9A86A]/20'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Sliding Comparator Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full aspect-[16/10] overflow-hidden border border-[#C9A86A]/30 bg-[#080D0B] cursor-ew-resize select-none touch-none"
              aria-label={`Comparador interativo Ontem e Hoje de ${current.title}`}
            >
              {/* Base Layer: HOJE (Contemporary Emerald-Obsidian Plate) */}
              <div className="absolute inset-0">
                <ArchivalFrame
                  motif={current.motif}
                  label={`HOJE · ${current.todayYear.toUpperCase()}`}
                  sublabel="Espaço reservado aguardando fotografia atual verificada de Piratini, RS"
                  imageSrc={current.todayImageSrc}
                  imageAlt={current.todayImageAlt}
                  photoCredit={current.todayPhotoCredit}
                  aspectClass="h-full w-full"
                />
              </div>

              {/* Clipped Overlay Layer: ONTEM (Sepia/Brass Historical Plate) */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - sliderPercent}% 0 0)`,
                }}
              >
                {current.yesterdayImageSrc ? (
                  <div className="relative w-full h-full border-r border-[#DFC28D] sepia-[0.35]">
                    <ArchivalFrame
                      motif={current.motif}
                      label={`ONTEM · ${current.yesterdayYear.toUpperCase()}`}
                      imageSrc={current.yesterdayImageSrc}
                      imageAlt={current.yesterdayImageAlt}
                      photoCredit={current.yesterdayPhotoCredit}
                      aspectClass="h-full w-full"
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-gradient-to-br from-[#1A150F] via-[#120E0A] to-[#090705] border-r border-[#DFC28D] flex flex-col justify-between p-4 sm:p-5">
                    <div className="pointer-events-none absolute inset-2.5 border border-[#C9A86A]/25" />
                    <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-mono tracking-wider text-[#DFC28D] px-1">
                      <span className="truncate">
                        ONTEM · {current.yesterdayYear.toUpperCase()}
                      </span>
                      <span className="shrink-0 text-[#C9A86A]/80">
                        ARQUIVO HISTÓRICO
                      </span>
                    </div>

                    <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 gap-2">
                      <p className="text-xs font-mono tracking-wider text-[#DFC28D]">
                        FOTOGRAFIA DE ÉPOCA EM CURADORIA
                      </p>
                      <p className="text-xs text-[#C9A86A]/80 max-w-sm leading-relaxed">
                        Espaço reservado aguardando fotografia histórica autêntica de arquivo para comparação no mesmo ângulo.
                      </p>
                    </div>

                    <div className="relative z-10 border-t border-[#C9A86A]/20 pt-2.5 px-1">
                      <p className="text-xs text-[#DFC28D]/85 leading-snug">
                        {current.yesterdayYear} · Piratini, RS
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Vertical Divider Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#DFC28D]"
                style={{ left: `${sliderPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#070A09] border border-[#DFC28D] flex items-center justify-center text-[#DFC28D] shadow-lg">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Accessible Slider + Quick View Presets */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-[#C9A86A]/20 bg-[#0C1210]">
              <div className="flex items-center gap-3 flex-1">
                <label
                  htmlFor="ontem-hoje-range"
                  className="text-xs font-mono text-[#C9A86A] whitespace-nowrap"
                >
                  PROPORÇÃO ({sliderPercent}%)
                </label>
                <input
                  id="ontem-hoje-range"
                  type="range"
                  min={4}
                  max={96}
                  value={sliderPercent}
                  onChange={(e) => setSliderPercent(Number(e.target.value))}
                  className="w-full accent-[#C9A86A] cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSliderPercent(92)}
                  className="px-3 py-1.5 text-xs font-medium bg-[#080D0B] hover:bg-[#102019] text-[#DFC28D] border border-[#C9A86A]/25 rounded-sm transition-colors"
                >
                  Ontem
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPercent(50)}
                  className="px-3 py-1.5 text-xs font-medium bg-[#080D0B] hover:bg-[#102019] text-[#EAE6DF] border border-[#C9A86A]/25 rounded-sm transition-colors"
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPercent(8)}
                  className="px-3 py-1.5 text-xs font-medium bg-[#080D0B] hover:bg-[#102019] text-[#DFC28D] border border-[#C9A86A]/25 rounded-sm transition-colors"
                >
                  Hoje
                </button>
              </div>
            </div>
          </div>

          {/* Right Context Panel */}
          <div className="lg:col-span-4 border border-[#C9A86A]/20 bg-[#0C1210] p-6 space-y-6">
            <div className="space-y-1 border-b border-[#C9A86A]/15 pb-4">
              <p className="text-xs font-mono text-[#C9A86A]">IDENTIFICAÇÃO</p>
              <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF]">
                {current.title}
              </h3>
              <p className="text-xs text-[#A2ACA6]">{current.location}</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-[#14110C] border border-[#C9A86A]/20 space-y-1.5">
                <p className="text-[11px] font-mono text-[#DFC28D]">
                  ONTEM · {current.yesterdayYear}
                </p>
                <p className="text-sm text-[#EAE6DF]/90 leading-relaxed">
                  {current.yesterdayContext}
                </p>
              </div>

              <div className="p-4 bg-[#0D1A15] border border-[#C9A86A]/20 space-y-1.5">
                <p className="text-[11px] font-mono text-[#C9A86A]">
                  HOJE · {current.todayYear}
                </p>
                <p className="text-sm text-[#EAE6DF]/90 leading-relaxed">
                  {current.todayContext}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#A2ACA6] leading-relaxed border-t border-[#C9A86A]/15 pt-4">
              {current.archivalStatusNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
