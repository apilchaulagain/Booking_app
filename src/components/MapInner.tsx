
'use client';

import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';
import {
  Circle,
  MapContainer,
  Marker,
  TileLayer,
  useMap,
} from 'react-leaflet';
import { LatLng, Place } from '../lib/types';

export interface MapProps {
  center: LatLng;
  places: Place[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  radiusKm?: number;
  zoom?: number;
}

const pin = (active: boolean) =>
  L.divIcon({
    className: '',
    html: `<div class="pin${active ? ' active' : ''}"><i></i></div>`,
    iconSize: [30, 38],
    iconAnchor: [15, 38],
  });

const me = L.divIcon({
  className: '',
  html: '<div class="me"></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function Recenter({ c, zoom }: { c: LatLng; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    map.setView([c.lat, c.lng], zoom);
  }, [c.lat, c.lng, zoom, map]);

  return null;
}

export default function MapInner({
  center,
  places,
  selectedId,
  onSelect,
  radiusKm,
  zoom,
}: MapProps) {
  const z =
    zoom ??
    (radiusKm && radiusKm > 2.5
      ? 13
      : radiusKm && radiusKm > 1.2
        ? 14
        : 15);

        console.log('MapInner render', {
  leafletVersion: L.version,
  center,
  placesCount: places.length,
});

  return (
    <MapContainer
      key="ugo-leaflet-map"
      center={[center.lat, center.lng]}
      zoom={z}
      scrollWheelZoom={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Recenter c={center} zoom={z} />

      {radiusKm ? (
        <Circle
          center={[center.lat, center.lng]}
          radius={radiusKm * 1000}
          pathOptions={{
            color: '#C9402B',
            weight: 1.5,
            dashArray: '6 8',
            fillOpacity: 0.07,
          }}
        />
      ) : null}

      <Marker
        position={[center.lat, center.lng]}
        icon={me}
        interactive={false}
      />

      {places.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={pin(p.id === selectedId)}
          title={p.name}
          eventHandlers={{
            click: () => onSelect?.(p.id),
          }}
        />
      ))}
    </MapContainer>
  );
}
