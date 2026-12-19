'use client';
import { useApp } from '@/lib/AppContext';
import { filterPlaces, reachKm } from '@/lib/geo';
import MapView from './MapView';
import NearYou from './NearYou';

export default function HeroMap() {
  const { loc, mode, nearby } = useApp();
  return (
    <section className="hero">
      <div className="hero-map"><MapView center={loc} places={filterPlaces(nearby, { mode, max: 15 })} radiusKm={reachKm(mode, 15)} /></div>
      <NearYou />
    </section>
  );
}
