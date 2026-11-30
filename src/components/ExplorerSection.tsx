import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Route as RouteIcon,
} from 'lucide-react';
import {
  EXPLORER_FILTERS,
  EXPLORER_POINTS,
  EXPLORER_ROUTES,
} from '../data/piratiniData';
import { ExplorerCategory } from '../types/portal';
import { ArchivalFrame } from './ArchivalFrame';
import { PiratiniMap } from './PiratiniMap';

interface ExplorerSectionProps {
  selectedPointId: string;
  onSelectPointId: (pointId: string) => void;
  onOpenLandmarkDossier: (landmarkId: string) => void;
  onInspectGalleryPlate?: (plateId: string) => void;
}

type GpsStatus =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'ready'; lat: number; lng: number; accuracy: number }
  | { state: 'error'; message: string };

export const ExplorerSection: React.FC<ExplorerSectionProps> = ({
  selectedPointId,
  onSelectPointId,
  onOpenLandmarkDossier,
  onInspectGalleryPlate,
}) => {
  const [activeFilter, setActiveFilter] = useState<ExplorerCategory>('todos');
  const [activeRouteId, setActiveRouteId] = useState<string | null>(null);
  const [gpsStatus, setGpsStatus] = useState<GpsStatus>({ state: 'idle' });
  const [focusUserTick, setFocusUserTick] = useState(0);

  const activeRoute = useMemo(
    () => EXPLORER_ROUTES.find((r) => r.id === activeRouteId) ?? null,
    [activeRouteId]
  );

  const visiblePoints = useMemo(() => {
    if (activeRoute) {
      return activeRoute.pointIds
        .map((id) => EXPLORER_POINTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));
    }
    if (activeFilter === 'todos') {
      return EXPLORER_POINTS;
    }
    return EXPLORER_POINTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter, activeRoute]);

  useEffect(() => {
    const existsAnywhere = EXPLORER_POINTS.some((p) => p.id === selectedPointId);
    if (!existsAnywhere) return;

    const isVisible = visiblePoints.some((p) => p.id === selectedPointId);
    if (!isVisible) {
      setActiveRouteId(null);
      setActiveFilter('todos');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPointId]);

  const selectedPoint =
    visiblePoints.find((p) => p.id === selectedPointId) ??
    visiblePoints[0] ??
    EXPLORER_POINTS[0];

  const confirmedCount = visiblePoints.filter(
    (p) => p.coordinateStatus === 'confirmada'
  ).length;
  const pendingCount = visiblePoints.length - confirmedCount;

  const handleSelectFilter = (category: ExplorerCategory) => {
    setActiveRouteId(null);
    setActiveFilter(category);
    const nextList =
      category === 'todos'
        ? EXPLORER_POINTS
        : EXPLORER_POINTS.filter((p) => p.categories.includes(category));
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPointId)) {
      onSelectPointId(nextList[0].id);
    }
  };

  const handleSelectRoute = (routeId: string) => {
    if (activeRouteId === routeId) {
      setActiveRouteId(null);
      return;
    }
    setActiveRouteId(routeId);
    const route = EXPLORER_ROUTES.find((r) => r.id === routeId);
    if (route && route.pointIds.length > 0) {
      onSelectPointId(route.pointIds[0]);
    }
  };

  const handleRequestGps = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGpsStatus({
        state: 'error',
        message:
          'Este navegador ou dispositivo não oferece suporte à geolocalização.',
      });
      return;
    }

    setGpsStatus({ state: 'loading' });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const isValidReading =
          Number.isFinite(latitude) &&
          Number.isFinite(longitude) &&
          latitude >= -90 &&
          latitude <= 90 &&
          longitude >= -180 &&
          longitude <= 180;

        if (!isValidReading) {
          setGpsStatus({
            state: 'error',
            message:
              'Os dados de localização recebidos são inválidos. Tente novamente.',
          });
          return;
        }

        setGpsStatus({
          state: 'ready',
          lat: latitude,
          lng: longitude,
          accuracy: Math.max(0, Number.isFinite(accuracy) ? accuracy : 0),
        });
        setFocusUserTick((prev) => prev + 1);
      },
      (error) => {
        let message =
          'Não foi possível obter a sua localização no momento.';
        if (error.code === error.PERMISSION_DENIED) {
          message =
            'Permissão de localização negada. Nenhuma coordenada pessoal foi coletada.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message =
            'Sinal de GPS ou localização indisponível neste dispositivo.';
        } else if (error.code === error.TIMEOUT) {
          message =
            'Tempo esgotado ao tentar localizar o dispositivo. Tente novamente.';
        }
        setGpsStatus({ state: 'error', message });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleClearGps = () => {
    setGpsStatus({ state: 'idle' });
  };

  const hasValidPointCoords =
    selectedPoint.coordinateStatus === 'confirmada' &&
    Boolean(selectedPoint.coordinates) &&
    Number.isFinite(selectedPoint.coordinates!.lat) &&
    Number.isFinite(selectedPoint.coordinates!.lng) &&
    selectedPoint.coordinates!.lat >= -90 &&
    selectedPoint.coordinates!.lat <= 90 &&
    selectedPoint.coordinates!.lng >= -180 &&
    selectedPoint.coordinates!.lng <= 180;

  const externalMapHref = hasValidPointCoords
    ? `https://www.openstreetmap.org/?mlat=${selectedPoint.coordinates!.lat.toFixed(6)}&mlon=${selectedPoint.coordinates!.lng.toFixed(6)}#map=17/${selectedPoint.coordinates!.lat.toFixed(6)}/${selectedPoint.coordinates!.lng.toFixed(6)}`
    : null;

  return (
    <section
      id="explorador"
      className="py-16 sm:py-22 bg-[#0A110C] border-b border-[#243B2C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-7">
        {/* APK-aligned Header: Mapa de Piratini + GPS Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-wide uppercase text-[#3CD08E]">
              03B · Mapa de Piratini · Explorador Territorial
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#F2F4F0] leading-tight">
              Mapa de Piratini
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#3CD08E] tabular-nums">
              31°26′52″S 53°06′14″O · Serra do Sudeste
            </p>
            <p className="text-sm sm:text-base text-[#B5C0B8] leading-relaxed pt-1">
              Navegue pelo mapa interativo em OpenStreetMap com marcos georreferenciados, filtre pontos por categoria ou roteiro temático e acesse diretamente os dossiês históricos e pranchas da galeria.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRequestGps}
                disabled={gpsStatus.state === 'loading'}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#E5BF63] hover:text-[#0A110C] bg-[#132018] hover:bg-[#D4A843] border border-[#D4A843]/55 disabled:opacity-60 rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>
                  {gpsStatus.state === 'loading'
                    ? 'Obtendo GPS...'
                    : 'GPS · Minha localização'}
                </span>
              </button>

              {gpsStatus.state === 'ready' && (
                <button
                  type="button"
                  onClick={handleClearGps}
                  className="px-3.5 py-2.5 text-xs font-semibold text-[#B5C0B8] hover:text-[#F2F4F0] border border-[#243B2C] bg-[#132018] rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  Ocultar GPS
                </button>
              )}
            </div>

            {gpsStatus.state === 'ready' && (
              <p className="text-xs text-[#3CD08E]">
                Localização exibida apenas nesta sessão (não armazenada).
              </p>
            )}
            {gpsStatus.state === 'error' && (
              <p className="text-xs text-[#E5BF63] flex items-center gap-1.5 max-w-sm lg:text-right">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{gpsStatus.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Category Filters & Thematic Routes */}
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#9BA89F]">
              Filtrar por categoria
            </span>
            <div
              role="group"
              aria-label="Filtros de categorias do Explorador"
              className="flex flex-wrap gap-2"
            >
              {EXPLORER_FILTERS.map((f) => {
                const isActive = !activeRoute && activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSelectFilter(f.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392] ${
                      isActive
                        ? 'bg-[#195538] text-[#F2F4F0] border-[#42D392]/60'
                        : 'bg-[#132018] text-[#B5C0B8] hover:text-[#F2F4F0] border-[#243B2C]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-3 border-t border-[#243B2C]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#D4A843]">
                Roteiros temáticos
              </span>
              {activeRoute && (
                <button
                  type="button"
                  onClick={() => setActiveRouteId(null)}
                  className="text-xs font-medium text-[#3CD08E] hover:text-[#F2F4F0] underline underline-offset-4"
                >
                  Limpar roteiro ativo
                </button>
              )}
            </div>
            <div
              role="group"
              aria-label="Selecionar roteiro temático"
              className="flex flex-wrap gap-2"
            >
              {EXPLORER_ROUTES.map((route) => {
                const isSelected = activeRouteId === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => handleSelectRoute(route.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] ${
                      isSelected
                        ? 'bg-[#C9A044] text-[#0A110C] border-[#D4A843]'
                        : 'bg-[#132018] text-[#B5C0B8] hover:text-[#F2F4F0] border-[#243B2C]'
                    }`}
                  >
                    <RouteIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{route.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Route Notice */}
        {activeRoute && (
          <div className="p-5 rounded-2xl bg-[#132018] border border-[#D4A843]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#D4A843]">
                Roteiro Ativo · {activeRoute.categoryLabel}
              </p>
              <p className="font-serif text-xl font-semibold text-[#F2F4F0]">
                {activeRoute.title}
              </p>
              <p className="text-sm text-[#D6DDD7]">{activeRoute.summary}</p>
            </div>
            <p className="text-xs text-[#9BA89F] md:max-w-xs leading-relaxed border-t md:border-t-0 md:border-l border-[#243B2C] pt-3 md:pt-0 md:pl-4">
              {activeRoute.verificationNote}
            </p>
          </div>
        )}

        {/* Map + Quick Strip + Synchronized List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Map Canvas, Quick Horizontal Pill Strip & Selected Point Card */}
          <div className="lg:col-span-7 space-y-4">
            <PiratiniMap
              points={visiblePoints}
              selectedPointId={selectedPoint.id}
              onSelectPoint={onSelectPointId}
              activeRoute={activeRoute}
              userLocation={
                gpsStatus.state === 'ready'
                  ? {
                      lat: gpsStatus.lat,
                      lng: gpsStatus.lng,
                      accuracy: gpsStatus.accuracy,
                    }
                  : null
              }
              focusUserTick={focusUserTick}
            />

            {/* APK-style Horizontal Quick-Select Strip (Gold Active Chip) */}
            <div
              aria-label="Atalho horizontal de pontos no mapa"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              {visiblePoints.map((point) => {
                const isSelected = point.id === selectedPoint.id;
                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => onSelectPointId(point.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] ${
                      isSelected
                        ? 'bg-[#C9A044] text-[#0A110C] border-[#D4A843]'
                        : 'bg-[#132018] text-[#D6DDD7] hover:text-[#F2F4F0] border-[#243B2C]'
                    }`}
                  >
                    {point.name}
                  </button>
                );
              })}
            </div>

            {/* Selected Point Detail Card (Matches APK Map Card) */}
            <article className="rounded-2xl border border-[#243B2C] bg-[#132018] p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-5">
                  <ArchivalFrame
                    motif={selectedPoint.motif}
                    label={
                      selectedPoint.coordinateStatus === 'confirmada'
                        ? 'Ponto Georreferenciado'
                        : 'Localização Pendente'
                    }
                    sublabel="Espaço reservado aguardando fotografia autêntica deste local em Piratini"
                    imageSrc={selectedPoint.imageSrc}
                    imageAlt={selectedPoint.imageAlt}
                    photoCredit={selectedPoint.photoCredit}
                    objectPosition={selectedPoint.objectPosition}
                    aspectClass="aspect-[4/3]"
                    compact
                  />
                </div>

                <div className="sm:col-span-7 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#3CD08E]">
                      {selectedPoint.primaryCategoryLabel}
                    </span>
                    {selectedPoint.coordinateStatus === 'confirmada' &&
                    selectedPoint.coordinates ? (
                      <span className="font-mono font-medium text-[#D4A843] tabular-nums">
                        {selectedPoint.coordinates.lat.toFixed(5)}°,{' '}
                        {selectedPoint.coordinates.lng.toFixed(5)}°
                      </span>
                    ) : (
                      <span className="font-medium text-[#E5BF63]">
                        Coordenadas pendentes
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#F2F4F0] leading-snug">
                    {selectedPoint.name}
                  </h3>

                  <p className="text-xs font-medium text-[#3CD08E] flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{selectedPoint.addressOrArea}</span>
                  </p>

                  <p className="text-sm text-[#D6DDD7] leading-relaxed">
                    {selectedPoint.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#243B2C] pt-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#D4A843]">
                  Contexto Histórico e Territorial
                </p>
                <p className="text-sm text-[#B5C0B8] leading-relaxed">
                  {selectedPoint.historicalContext}
                </p>
              </div>

              {selectedPoint.coordinateStatus === 'confirmada' &&
              selectedPoint.coordinates ? (
                <p className="text-xs text-[#9BA89F] tabular-nums">
                  Fonte cartográfica: {selectedPoint.coordinates.source}
                </p>
              ) : (
                <p className="text-xs text-[#E5BF63] bg-[#1A160C] border border-[#D4A843]/30 rounded-xl p-3 leading-relaxed">
                  <strong className="font-semibold">Status geográfico:</strong>{' '}
                  {selectedPoint.pendingReason}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#243B2C]">
                {selectedPoint.landmarkId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLandmarkDossier(selectedPoint.landmarkId!)
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                  >
                    <span>Ver detalhes e dossiê</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {selectedPoint.galleryPlateId && onInspectGalleryPlate && (
                  <button
                    type="button"
                    onClick={() =>
                      onInspectGalleryPlate(selectedPoint.galleryPlateId!)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F2F4F0] hover:text-[#42D392] border border-[#243B2C] hover:border-[#3CD08E]/60 bg-[#0C150F] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                  >
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver na Galeria</span>
                  </button>
                )}

                {!selectedPoint.landmarkId && selectedPoint.sectionAnchor && (
                  <a
                    href={selectedPoint.sectionAnchor}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Ver Seção Relacionada</span>
                  </a>
                )}

                {externalMapHref && (
                  <a
                    href={externalMapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#3CD08E] hover:text-[#F2F4F0] border border-[#243B2C] hover:border-[#3CD08E]/60 bg-[#0C150F] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir GPS externo</span>
                  </a>
                )}
              </div>
            </article>
          </div>

          {/* Right: Synchronized List */}
          <div className="lg:col-span-5 rounded-2xl border border-[#243B2C] bg-[#132018] flex flex-col overflow-hidden">
            <div className="p-5 border-b border-[#243B2C] flex items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#F2F4F0]">
                  Lista Sincronizada
                </h3>
                <p className="text-xs text-[#3CD08E] mt-0.5 tabular-nums">
                  {confirmedCount} no mapa · {pendingCount} pendente(s) de coordenada exata
                </p>
              </div>
            </div>

            <div
              role="list"
              aria-label="Locais de Piratini conectados ao mapa"
              className="divide-y divide-[#243B2C] max-h-[780px] overflow-y-auto"
            >
              {visiblePoints.map((point, idx) => {
                const isSelected = point.id === selectedPoint.id;
                const isConfirmed = point.coordinateStatus === 'confirmada';

                return (
                  <div key={point.id} role="listitem">
                    <button
                      type="button"
                      onClick={() => onSelectPointId(point.id)}
                      className={`w-full text-left p-4 sm:p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#42D392] ${
                        isSelected
                          ? 'bg-[#195538]/65'
                          : 'bg-transparent hover:bg-[#17291E]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold tabular-nums shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-[#C9A044] text-[#0A110C]'
                              : 'bg-[#134D32] text-[#42D392]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                            <span className="text-[#D4A843] truncate">
                              {point.primaryCategoryLabel}
                            </span>
                            <span
                              className={`shrink-0 ${
                                isConfirmed ? 'text-[#3CD08E]' : 'text-[#E5BF63]'
                              }`}
                            >
                              {isConfirmed ? 'No mapa' : 'Pendente'}
                            </span>
                          </div>

                          <p className="font-serif text-lg sm:text-xl font-semibold text-[#F2F4F0] leading-snug">
                            {point.name}
                          </p>

                          <p className="text-xs text-[#9BA89F] leading-relaxed">
                            {point.addressOrArea}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
