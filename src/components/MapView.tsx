'use client';
import dynamic from 'next/dynamic';
import type { MapProps } from './MapInner';

const Inner = dynamic(() => import('./MapInner'), { ssr: false, loading: () => <div className="map-loading">Loading map…</div> });
export default function MapView(props: MapProps) { return <Inner {...props} />; }
