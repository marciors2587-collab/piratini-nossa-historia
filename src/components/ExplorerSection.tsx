import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  LocateFixed,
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

  // Compute filtered list (by thematic route or by category filter)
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

  // If external cross-navigation selects a point outside active filter/route, reveal all points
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
      className="py-20 sm:py-24 bg-[#070A09] border-b border-[#C9A86A]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Section Header + GPS Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              03B · EXPLORADOR DE PIRATINI · MAPA TERRITORIAL E GPS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#EAE6DF] leading-tight">
              Descubra o território histórico e cultural de Piratini
            </h2>
            <p className="text-base text-[#A2ACA6] leading-relaxed">
              Navegue pelo mapa interativo em OpenStreetMap com marcos georreferenciados, filtre pontos por categoria ou roteiro temático e acesse diretamente os dossiês históricos e pranchas da galeria. Locais sem coordenada pontual confirmada são exibidos como pendentes, sem marcadores fictícios.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRequestGps}
                disabled={gpsStatus.state === 'loading'}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#070A09] bg-[#C9A86A] hover:bg-[#DFC28D] disabled:opacity-60 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC28D]"
              >
                <LocateFixed className="w-4 h-4" aria-hidden="true" />
                <span>
                  {gpsStatus.state === 'loading'
                    ? 'Obtendo localização...'
                    : 'Encontrar minha localização'}
                </span>
              </button>

              {gpsStatus.state === 'ready' && (
                <button
                  type="button"
                  onClick={handleClearGps}
                  className="px-3 py-2.5 text-xs font-medium text-[#A2ACA6] hover:text-[#EAE6DF] border border-[#C9A86A]/25 bg-[#0C1210] rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Ocultar GPS
                </button>
              )}
            </div>

            {gpsStatus.state === 'ready' && (
              <p className="text-xs text-emerald-400">
                Localização exibida apenas nesta sessão (não armazenada).
              </p>
            )}
            {gpsStatus.state === 'error' && (
              <p className="text-xs text-[#DFC28D] flex items-center gap-1.5 max-w-sm lg:text-right">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{gpsStatus.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-mono text-[#A2ACA6]">
              FILTRAR POR CATEGORIA
            </span>
            <div
              role="group"
              aria-label="Filtros de categorias do Explorador"
              className="flex flex-wrap gap-1.5"
            >
              {EXPLORER_FILTERS.map((f) => {
                const isActive = !activeRoute && activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSelectFilter(f.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                      isActive
                        ? 'bg-emerald-900 text-[#EAE6DF] border-[#C9A86A]/50'
                        : 'bg-[#0C1210] text-[#A2ACA6] hover:text-[#EAE6DF] border-[#C9A86A]/20'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thematic Routes Selector */}
          <div className="flex flex-col gap-2 pt-2 border-t border-[#C9A86A]/10">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-mono text-[#C9A86A]">
                ROTEIROS TEMÁTICOS
              </span>
              {activeRoute && (
                <button
                  type="button"
                  onClick={() => setActiveRouteId(null)}
                  className="text-xs text-[#DFC28D] hover:text-[#EAE6DF] underline underline-offset-4"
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
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A] ${
                      isSelected
                        ? 'bg-[#13261F] text-[#DFC28D] border-[#C9A86A]'
                        : 'bg-[#0C1210] text-[#A2ACA6] hover:text-[#EAE6DF] border-[#C9A86A]/20'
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
          <div className="p-4 sm:p-5 bg-[#0D1A15] border border-[#C9A86A]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-[#C9A86A]">
                ROTEIRO ATIVO · {activeRoute.categoryLabel.toUpperCase()}
              </p>
              <p className="font-serif text-xl font-semibold text-[#EAE6DF]">
                {activeRoute.title}
              </p>
              <p className="text-sm text-[#EAE6DF]/85">{activeRoute.summary}</p>
            </div>
            <p className="text-xs text-[#A2ACA6] md:max-w-xs leading-relaxed border-t md:border-t-0 md:border-l border-[#C9A86A]/20 pt-3 md:pt-0 md:pl-4">
              {activeRoute.verificationNote}
            </p>
          </div>
        )}

        {/* Map + Synchronized List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Real OpenStreetMap Interactive Canvas + Selected Point Card */}
          <div className="lg:col-span-7 space-y-6">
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

            {/* Selected Point Detail Panel */}
            <article className="border border-[#C9A86A]/25 bg-[#0C1210] p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-5">
                  <ArchivalFrame
                    motif={selectedPoint.motif}
                    label={
                      selectedPoint.coordinateStatus === 'confirmada'
                        ? 'PONTO GEORREFERENCIADO'
                        : 'LOCALIZAÇÃO PENDENTE'
                    }
                    sublabel="Espaço reservado aguardando fotografia autêntica deste local em Piratini"
                    imageSrc={selectedPoint.imageSrc}
                    imageAlt={selectedPoint.imageAlt}
                    photoCredit={selectedPoint.photoCredit}
                    aspectClass="aspect-[4/3]"
                    compact
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-[#C9A86A]">
                      {selectedPoint.primaryCategoryLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#A2ACA6]">
                      ·
                    </span>
                    <span
                      className={
                        selectedPoint.coordinateStatus === 'confirmada'
                          ? 'text-emerald-400'
                          : 'text-[#DFC28D]'
                      }
                    >
                      {selectedPoint.coordinateStatus === 'confirmada'
                        ? 'Coordenadas confirmadas'
                        : 'Coordenadas pendentes'}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#EAE6DF] leading-snug">
                    {selectedPoint.name}
                  </h3>

                  <p className="text-xs text-[#A2ACA6] flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A86A] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{selectedPoint.addressOrArea}</span>
                  </p>

                  <p className="text-sm text-[#EAE6DF]/90 leading-relaxed">
                    {selectedPoint.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#C9A86A]/15 pt-4 space-y-2">
                <p className="text-xs font-mono text-[#C9A86A]">
                  CONTEXTO HISTÓRICO E TERRITORIAL
                </p>
                <p className="text-sm text-[#A2ACA6] leading-relaxed">
                  {selectedPoint.historicalContext}
                </p>
              </div>

              {selectedPoint.coordinateStatus === 'confirmada' &&
              selectedPoint.coordinates ? (
                <p className="text-xs font-mono text-[#A2ACA6] tabular-nums">
                  Lat/Lng: {selectedPoint.coordinates.lat.toFixed(6)},{' '}
                  {selectedPoint.coordinates.lng.toFixed(6)} · Fonte:{' '}
                  {selectedPoint.coordinates.source}
                </p>
              ) : (
                <p className="text-xs text-[#DFC28D] bg-[#14120B] border border-[#C9A86A]/20 p-3 leading-relaxed">
                  <strong className="font-medium">Status geográfico:</strong>{' '}
                  {selectedPoint.pendingReason}
                </p>
              )}

              {/* Actions: Open Existing Dossiê + Gallery Plate + External Map */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#C9A86A]/15">
                {selectedPoint.landmarkId && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLandmarkDossier(selectedPoint.landmarkId!)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#EAE6DF] bg-emerald-900 hover:bg-emerald-800 border border-[#C9A86A]/40 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                  >
                    <span>Abrir Dossiê Histórico</span>
                    <ArrowUpRight className="w-4 h-4 text-[#DFC28D]" />
                  </button>
                )}

                {selectedPoint.galleryPlateId && onInspectGalleryPlate && (
                  <button
                    type="button"
                    onClick={() =>
                      onInspectGalleryPlate(selectedPoint.galleryPlateId!)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] border border-[#C9A86A]/30 hover:border-[#C9A86A] bg-[#080D0B] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                  >
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver na Galeria</span>
                  </button>
                )}

                {!selectedPoint.landmarkId && selectedPoint.sectionAnchor && (
                  <a
                    href={selectedPoint.sectionAnchor}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#EAE6DF] bg-emerald-900 hover:bg-emerald-800 border border-[#C9A86A]/40 rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                  >
                    <Compass className="w-4 h-4 text-[#DFC28D]" />
                    <span>Ver Seção Relacionada</span>
                  </a>
                )}

                {externalMapHref && (
                  <a
                    href={externalMapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] border border-[#C9A86A]/30 hover:border-[#C9A86A] bg-[#080D0B] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir no mapa externo</span>
                  </a>
                )}
              </div>
            </article>
          </div>

          {/* Right: Synchronized List */}
          <div className="lg:col-span-5 border border-[#C9A86A]/20 bg-[#0C1210] flex flex-col">
            <div className="p-5 border-b border-[#C9A86A]/15 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#EAE6DF]">
                  Lista Sincronizada
                </h3>
                <p className="text-xs text-[#A2ACA6] mt-0.5 tabular-nums">
                  {confirmedCount} no mapa · {pendingCount} pendente(s) de coordenada exata
                </p>
              </div>
            </div>

            <div
              role="list"
              aria-label="Locais de Piratini conectados ao mapa"
              className="divide-y divide-[#C9A86A]/15 max-h-[760px] overflow-y-auto"
            >
              {visiblePoints.map((point, idx) => {
                const isSelected = point.id === selectedPoint.id;
                const isConfirmed = point.coordinateStatus === 'confirmada';

                return (
                  <div key={point.id} role="listitem">
                    <button
                      type="button"
                      onClick={() => onSelectPointId(point.id)}
                      className={`w-full text-left p-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A86A] ${
                        isSelected
                          ? 'bg-[#12241D]'
                          : 'bg-transparent hover:bg-[#0F1914]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                            <span className="text-[#C9A86A] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true" className="text-[#A2ACA6]">
                              ·
                            </span>
                            <span className="text-[#A2ACA6] truncate">
                              {point.primaryCategoryLabel}
                            </span>
                          </div>

                          <p className="font-serif text-xl font-medium text-[#EAE6DF] leading-snug">
                            {point.name}
                          </p>

                          <p className="text-xs text-[#A2ACA6] leading-relaxed">
                            {point.addressOrArea}
                          </p>
                        </div>

                        <span
                          className={`text-[11px] font-mono shrink-0 pt-0.5 ${
                            isConfirmed ? 'text-emerald-400' : 'text-[#DFC28D]'
                          }`}
                        >
                          {isConfirmed ? 'No mapa' : 'Pendente'}
                        </span>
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
