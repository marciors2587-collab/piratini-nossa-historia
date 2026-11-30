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
      className="py-16 sm:py-22 bg-[#0A110C] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
              02C · Piratini: Ontem e Hoje
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
              Comparador histórico dos monumentos da cidade
            </h2>
            <p className="text-base text-[#B5C0B8] leading-relaxed">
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
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#E5BF63] hover:text-[#F2F4F0] border border-[#D4A843]/45 hover:border-[#D4A843] bg-[#132018] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver no Mapa GPS</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenLandmarkDossier(current.landmarkId)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
            >
              <span>Abrir Dossiê Completo</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Monument Selector (APK Gold active strip) */}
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
                className={`px-4 py-2.5 text-xs font-semibold rounded-full border transition-colors text-left sm:whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] ${
                  isSelected
                    ? 'bg-[#C9A044] text-[#0A110C] border-[#D4A843]'
                    : 'bg-[#132018] text-[#B5C0B8] hover:text-[#F2F4F0] border-[#243B2C]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Sliding Comparator Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-[#243B2C] bg-[#0B140E] cursor-ew-resize select-none touch-none"
              aria-label={`Comparador interativo Ontem e Hoje de ${current.title}`}
            >
              {/* Base Layer: HOJE */}
              <div className="absolute inset-0">
                <ArchivalFrame
                  motif={current.motif}
                  label={`Hoje · ${current.todayYear}`}
                  sublabel="Espaço reservado aguardando fotografia atual verificada de Piratini, RS"
                  imageSrc={current.todayImageSrc}
                  imageAlt={current.todayImageAlt}
                  photoCredit={current.todayPhotoCredit}
                  aspectClass="h-full w-full"
                  rounded={false}
                />
              </div>

              {/* Clipped Overlay Layer: ONTEM */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - sliderPercent}% 0 0)`,
                }}
              >
                {current.yesterdayImageSrc ? (
                  <div className="relative w-full h-full border-r-2 border-[#D4A843] sepia-[0.25]">
                    <ArchivalFrame
                      motif={current.motif}
                      label={`Ontem · ${current.yesterdayYear}`}
                      imageSrc={current.yesterdayImageSrc}
                      imageAlt={current.yesterdayImageAlt}
                      photoCredit={current.yesterdayPhotoCredit}
                      aspectClass="h-full w-full"
                      rounded={false}
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-gradient-to-br from-[#1A160D] via-[#121009] to-[#0A110C] border-r-2 border-[#D4A843] flex flex-col justify-between p-4 sm:p-5">
                    <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-medium text-[#E5BF63]">
                      <span className="truncate">
                        Ontem · {current.yesterdayYear}
                      </span>
                      <span className="shrink-0 text-[#D4A843]/80">
                        Arquivo Histórico
                      </span>
                    </div>

                    <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 gap-2">
                      <p className="text-xs font-semibold tracking-wide text-[#E5BF63]">
                        Fotografia de Época em Curadoria
                      </p>
                      <p className="text-xs text-[#B5C0B8] max-w-sm leading-relaxed">
                        Espaço reservado aguardando fotografia histórica autêntica de arquivo para comparação no mesmo ângulo.
                      </p>
                    </div>

                    <div className="relative z-10 border-t border-[#D4A843]/25 pt-2.5">
                      <p className="text-xs text-[#E5BF63]/85 leading-snug">
                        {current.yesterdayYear} · Piratini, RS
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Vertical Divider Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#D4A843]"
                style={{ left: `${sliderPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#132018] border-2 border-[#D4A843] flex items-center justify-center text-[#E5BF63] shadow-lg">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Accessible Slider + Quick View Presets */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-[#243B2C] bg-[#132018]">
              <div className="flex items-center gap-3 flex-1">
                <label
                  htmlFor="ontem-hoje-range"
                  className="text-xs font-semibold text-[#D4A843] whitespace-nowrap tabular-nums"
                >
                  Proporção ({sliderPercent}%)
                </label>
                <input
                  id="ontem-hoje-range"
                  type="range"
                  min={4}
                  max={96}
                  value={sliderPercent}
                  onChange={(e) => setSliderPercent(Number(e.target.value))}
                  className="w-full accent-[#42D392] cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setSliderPercent(92)}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#0C150F] hover:bg-[#195538]/40 text-[#E5BF63] border border-[#243B2C] rounded-full transition-colors"
                >
                  Ontem
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPercent(50)}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#0C150F] hover:bg-[#195538]/40 text-[#F2F4F0] border border-[#243B2C] rounded-full transition-colors"
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPercent(8)}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#0C150F] hover:bg-[#195538]/40 text-[#3CD08E] border border-[#243B2C] rounded-full transition-colors"
                >
                  Hoje
                </button>
              </div>
            </div>
          </div>

          {/* Right Context Panel */}
          <div className="lg:col-span-4 rounded-2xl border border-[#243B2C] bg-[#132018] p-6 space-y-5">
            <div className="space-y-1 border-b border-[#243B2C] pb-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#3CD08E]">
                Identificação
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0]">
                {current.title}
              </h3>
              <p className="text-xs text-[#9BA89F]">{current.location}</p>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 rounded-xl bg-[#1A160C] border border-[#D4A843]/30 space-y-1.5">
                <p className="text-xs font-semibold text-[#E5BF63]">
                  Ontem · {current.yesterdayYear}
                </p>
                <p className="text-sm text-[#EAECE7] leading-relaxed">
                  {current.yesterdayContext}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0E1E15] border border-[#3CD08E]/25 space-y-1.5">
                <p className="text-xs font-semibold text-[#3CD08E]">
                  Hoje · {current.todayYear}
                </p>
                <p className="text-sm text-[#EAECE7] leading-relaxed">
                  {current.todayContext}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#9BA89F] leading-relaxed border-t border-[#243B2C] pt-4">
              {current.archivalStatusNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
