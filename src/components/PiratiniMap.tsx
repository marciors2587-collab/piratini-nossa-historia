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
  container.style.minWidth = '180px';

  const categoryEl = document.createElement('p');
  categoryEl.style.margin = '0 0 4px 0';
  categoryEl.style.fontSize = '11px';
  categoryEl.style.color = '#C9A86A';
  categoryEl.style.fontFamily = "'IBM Plex Mono', monospace";
  categoryEl.textContent = point.primaryCategoryLabel;

  const titleEl = document.createElement('p');
  titleEl.style.margin = '0 0 4px 0';
  titleEl.style.fontSize = '14px';
  titleEl.style.fontWeight = '600';
  titleEl.style.color = '#EAE6DF';
  titleEl.textContent = point.name;

  const addressEl = document.createElement('p');
  addressEl.style.margin = '0';
  addressEl.style.fontSize = '11px';
  addressEl.style.color = '#A2ACA6';
  addressEl.textContent = point.addressOrArea;

  container.append(categoryEl, titleEl, addressEl);
  return container;
}

function createUserLocationPopupElement(): HTMLElement {
  const messageEl = document.createElement('p');
  messageEl.style.margin = '0';
  messageEl.style.fontSize = '12px';
  messageEl.style.color = '#EAE6DF';
  messageEl.textContent =
    'Sua localização atual (somente nesta sessão)';
  return messageEl;
}

function createPinIcon(isSelected: boolean, indexLabel: string): L.DivIcon {
  const bg = isSelected ? '#C9A86A' : '#0F3D2E';
  const text = isSelected ? '#070A09' : '#DFC28D';
  const border = isSelected ? '#EAE6DF' : '#C9A86A';
  const scale = isSelected ? 'scale(1.14)' : 'scale(1)';
  const safeLabel = indexLabel.replace(/[^0-9]/g, '').slice(0, 3);

  const markerEl = document.createElement('div');
  markerEl.style.width = '32px';
  markerEl.style.height = '32px';
  markerEl.style.borderRadius = '50%';
  markerEl.style.background = bg;
  markerEl.style.color = text;
  markerEl.style.border = `2px solid ${border}`;
  markerEl.style.display = 'flex';
  markerEl.style.alignItems = 'center';
  markerEl.style.justifyContent = 'center';
  markerEl.style.fontFamily = "'IBM Plex Mono', monospace";
  markerEl.style.fontSize = '11px';
  markerEl.style.fontWeight = '600';
  markerEl.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.55)';
  markerEl.style.transform = scale;
  markerEl.style.transition = 'transform 150ms ease';
  markerEl.textContent = safeLabel;

  return L.divIcon({
    className: 'piratini-custom-marker',
    html: markerEl,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18],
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

  // Initialize Leaflet map once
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

  // Render confirmed markers & active schematic route line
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

    // Draw conceptual dashed line only when a route has >= 2 confirmed points
    if (activeRoute && confirmedPoints.length >= 2) {
      const latLngs: [number, number][] = confirmedPoints.map((p) => [
        p.coordinates!.lat,
        p.coordinates!.lng,
      ]);
      L.polyline(latLngs, {
        color: '#C9A86A',
        weight: 2,
        opacity: 0.78,
        dashArray: '6 6',
      }).addTo(routeLayer);
    }
  }, [points, selectedPointId, activeRoute]);

  // Smoothly center map on selected point when it has confirmed coordinates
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

  // Render user's temporary session GPS position if authorized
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
      color: '#10B981',
      fillColor: '#10B981',
      fillOpacity: 0.14,
      weight: 1,
    }).addTo(userLayer);

    L.circleMarker([userLocation.lat, userLocation.lng], {
      radius: 7,
      color: '#EAE6DF',
      fillColor: '#10B981',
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
    <div className="relative isolate z-0 w-full h-[380px] sm:h-[440px] lg:h-[520px] border border-[#C9A86A]/30 bg-[#08110D] overflow-hidden">
      <div
        ref={mapElementRef}
        className="piratini-leaflet w-full h-full z-10"
        aria-label="Mapa interativo de Piratini, Rio Grande do Sul"
      />

      {/* Pending coordinate indicator when user inspects an unpinned territorial point */}
      {selectedIsPending && (
        <div
          role="status"
          className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-6rem)] px-3 py-1.5 bg-[#070A09]/92 border border-[#C9A86A]/35 text-[11px] font-mono text-[#DFC28D] pointer-events-none"
        >
          Ponto selecionado sem marcador pontual fixo (localização em verificação)
        </div>
      )}

      {/* Recenter button */}
      <button
        type="button"
        onClick={handleRecenterPiratini}
        title="Centralizar no Centro Histórico de Piratini"
        className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#DFC28D] hover:text-[#EAE6DF] bg-[#070A09]/92 border border-[#C9A86A]/35 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
      >
        <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Centro de Piratini</span>
      </button>
    </div>
  );
};
