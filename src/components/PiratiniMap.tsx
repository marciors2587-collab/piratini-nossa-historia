import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Crosshair } from 'lucide-react';
import { PIRATINI_MAP_CENTER } from '../data/piratiniData';
import { ExplorerPoint, ExplorerRoute } from '../types/portal';

interface UserGeoLocation {
  lat: number;
  lng: number;
  accuracy: number;
}

interface PiratiniMapProps {
  points: ExplorerPoint[];
  selectedPointId: string;
  onSelectPoint: (pointId: string) => void;
  activeRoute: ExplorerRoute | null;
  userLocation: UserGeoLocation | null;
  focusUserTick: number;
}

function isValidCoordinate(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

function createMarkerPopupElement(point: ExplorerPoint): HTMLElement {
  const container = document.createElement('div');
  container.style.minWidth = '185px';
  container.style.fontFamily = "'Plus Jakarta Sans', sans-serif";

  const categoryEl = document.createElement('p');
  categoryEl.style.margin = '0 0 4px 0';
  categoryEl.style.fontSize = '11px';
  categoryEl.style.fontWeight = '600';
  categoryEl.style.color = '#3CD08E';
  categoryEl.textContent = point.primaryCategoryLabel;

  const titleEl = document.createElement('p');
  titleEl.style.margin = '0 0 4px 0';
  titleEl.style.fontSize = '14px';
  titleEl.style.fontWeight = '600';
  titleEl.style.color = '#F2F4F0';
  titleEl.textContent = point.name;

  const addressEl = document.createElement('p');
  addressEl.style.margin = '0';
  addressEl.style.fontSize = '11px';
  addressEl.style.color = '#B5C0B8';
  addressEl.textContent = point.addressOrArea;

  container.append(categoryEl, titleEl, addressEl);
  return container;
}

function createUserLocationPopupElement(): HTMLElement {
  const messageEl = document.createElement('p');
  messageEl.style.margin = '0';
  messageEl.style.fontSize = '12px';
  messageEl.style.color = '#F2F4F0';
  messageEl.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
  messageEl.textContent =
    'Sua localização atual (somente nesta sessão)';
  return messageEl;
}

function createPinIcon(isSelected: boolean, indexLabel: string): L.DivIcon {
  const bg = isSelected ? '#C9A044' : '#136F48';
  const text = isSelected ? '#0A110C' : '#F2F4F0';
  const border = isSelected ? '#F2F4F0' : '#42D392';
  const ringShadow = isSelected
    ? '0 0 0 4px rgba(201, 160, 68, 0.3), 0 6px 16px rgba(0, 0, 0, 0.55)'
    : '0 4px 14px rgba(0, 0, 0, 0.5)';
  const scale = isSelected ? 'scale(1.16)' : 'scale(1)';
  const safeLabel = indexLabel.replace(/[^0-9]/g, '').slice(0, 3);

  const markerEl = document.createElement('div');
  markerEl.style.width = '34px';
  markerEl.style.height = '34px';
  markerEl.style.borderRadius = '50%';
  markerEl.style.background = bg;
  markerEl.style.color = text;
  markerEl.style.border = `2px solid ${border}`;
  markerEl.style.display = 'flex';
  markerEl.style.alignItems = 'center';
  markerEl.style.justifyContent = 'center';
  markerEl.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
  markerEl.style.fontSize = '11px';
  markerEl.style.fontWeight = '700';
  markerEl.style.boxShadow = ringShadow;
  markerEl.style.transform = scale;
  markerEl.style.transition = 'transform 150ms ease';
  markerEl.textContent = safeLabel;

  return L.divIcon({
    className: 'piratini-custom-marker',
    html: markerEl,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -19],
  });
}

export const PiratiniMap: React.FC<PiratiniMapProps> = ({
  points,
  selectedPointId,
  onSelectPoint,
  activeRoute,
  userLocation,
  focusUserTick,
}) => {
  const mapElementRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const userLayerRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectPoint);

  useEffect(() => {
    onSelectRef.current = onSelectPoint;
  }, [onSelectPoint]);

  useEffect(() => {
    if (!mapElementRef.current || mapInstanceRef.current) return;

    const map = L.map(mapElementRef.current, {
      center: PIRATINI_MAP_CENTER,
      zoom: 16,
      minZoom: 10,
      maxZoom: 19,
      zoomControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const routeLayer = L.layerGroup().addTo(map);
    const markersLayer = L.layerGroup().addTo(map);
    const userLayer = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    routeLayerRef.current = routeLayer;
    markersLayerRef.current = markersLayer;
    userLayerRef.current = userLayer;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      routeLayerRef.current = null;
      userLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    const routeLayer = routeLayerRef.current;
    if (!map || !markersLayer || !routeLayer) return;

    markersLayer.clearLayers();
    routeLayer.clearLayers();

    const confirmedPoints = points.filter(
      (p) =>
        p.coordinateStatus === 'confirmada' &&
        p.coordinates &&
        isValidCoordinate(p.coordinates.lat, p.coordinates.lng)
    );

    confirmedPoints.forEach((point, idx) => {
      if (!point.coordinates) return;
      const isSelected = point.id === selectedPointId;
      const marker = L.marker([point.coordinates.lat, point.coordinates.lng], {
        icon: createPinIcon(isSelected, String(idx + 1).padStart(2, '0')),
        title: point.name,
        keyboard: true,
      });

      marker.bindPopup(createMarkerPopupElement(point), { autoPan: false });

      marker.on('click', () => {
        onSelectRef.current(point.id);
      });

      marker.addTo(markersLayer);

      if (isSelected) {
        marker.openPopup();
      }
    });

    if (activeRoute && confirmedPoints.length >= 2) {
      const latLngs: [number, number][] = confirmedPoints.map((p) => [
        p.coordinates!.lat,
        p.coordinates!.lng,
      ]);
      L.polyline(latLngs, {
        color: '#D4A843',
        weight: 2.5,
        opacity: 0.85,
        dashArray: '6 6',
      }).addTo(routeLayer);
    }
  }, [points, selectedPointId, activeRoute]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const selected = points.find((p) => p.id === selectedPointId);
    if (
      selected?.coordinateStatus === 'confirmada' &&
      selected.coordinates &&
      isValidCoordinate(selected.coordinates.lat, selected.coordinates.lng)
    ) {
      const isRuralDistrict =
        Math.abs(selected.coordinates.lat - PIRATINI_MAP_CENTER[0]) > 0.05;
      map.flyTo(
        [selected.coordinates.lat, selected.coordinates.lng],
        isRuralDistrict ? 13 : 16,
        {
          duration: 0.65,
        }
      );
    }
  }, [selectedPointId, points]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const userLayer = userLayerRef.current;
    if (!map || !userLayer) return;

    userLayer.clearLayers();
    if (
      !userLocation ||
      !isValidCoordinate(userLocation.lat, userLocation.lng)
    ) {
      return;
    }

    const safeAccuracy = Math.max(
      0,
      Number.isFinite(userLocation.accuracy) ? userLocation.accuracy : 0
    );

    L.circle([userLocation.lat, userLocation.lng], {
      radius: Math.min(safeAccuracy, 250),
      color: '#42D392',
      fillColor: '#42D392',
      fillOpacity: 0.16,
      weight: 1.5,
    }).addTo(userLayer);

    L.circleMarker([userLocation.lat, userLocation.lng], {
      radius: 7,
      color: '#F2F4F0',
      fillColor: '#42D392',
      fillOpacity: 1,
      weight: 2,
    })
      .bindPopup(createUserLocationPopupElement(), { autoPan: false })
      .addTo(userLayer);

    if (focusUserTick > 0) {
      map.flyTo([userLocation.lat, userLocation.lng], 15, { duration: 0.7 });
    }
  }, [userLocation, focusUserTick]);

  const handleRecenterPiratini = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.flyTo(PIRATINI_MAP_CENTER, 16, { duration: 0.6 });
  };

  const selectedPoint = points.find((p) => p.id === selectedPointId);
  const selectedIsPending = selectedPoint?.coordinateStatus === 'pendente';

  return (
    <div className="relative isolate z-0 w-full h-[380px] sm:h-[440px] lg:h-[500px] rounded-2xl border border-[#243B2C] bg-[#0B140E] overflow-hidden shadow-xl">
      <div
        ref={mapElementRef}
        className="piratini-leaflet w-full h-full z-10"
        aria-label="Mapa interativo de Piratini, Rio Grande do Sul"
      />

      {/* APK-inspired Map Legend Pill */}
      <div className="hidden sm:flex items-center gap-2 absolute top-3 left-14 z-20 px-3.5 py-1.5 rounded-full bg-[#132018]/92 backdrop-blur-md border border-[#243B2C] text-[11px] font-medium text-[#D6DDD7] pointer-events-none">
        <span className="text-[#3CD08E]">Verde = verificado</span>
        <span aria-hidden="true">·</span>
        <span className="text-[#E5BF63]">Dourado = selecionado</span>
      </div>

      {/* Pending coordinate indicator */}
      {selectedIsPending && (
        <div
          role="status"
          className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-6rem)] px-3.5 py-2 rounded-xl bg-[#132018]/95 border border-[#D4A843]/40 text-xs font-medium text-[#E5BF63] pointer-events-none"
        >
          Ponto selecionado sem marcador pontual fixo (localização em verificação)
        </div>
      )}

      {/* Recenter button (APK circular pill style) */}
      <button
        type="button"
        onClick={handleRecenterPiratini}
        title="Centralizar no Centro Histórico de Piratini"
        className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#E5BF63] hover:text-[#F2F4F0] bg-[#132018]/95 backdrop-blur-md border border-[#243B2C] hover:border-[#D4A843]/60 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843]"
      >
        <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Centro de Piratini</span>
      </button>
    </div>
  );
};
