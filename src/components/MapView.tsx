'use client';

import dynamic from 'next/dynamic';
import { MapProps } from './MapInner';

const MapInner = dynamic(() => import('./MapInner'), {
  ssr: false,
});

export default function MapView(props: MapProps) {
  return (
    <div style={{ height: '500px', width: '100%' }}>
      <MapInner {...props} />
    </div>
  );
}