'use client';
import { useApp } from '../lib/AppContext';
import { usePlaces } from '../lib/hooks';
import { reachKm} from '../lib/geo';
import MapView from './MapView';
import NearYou from './NearYou';

export default function HeroMap() {
  const { loc, mode } = useApp();
  const { places } = usePlaces({ lat: loc.lat, lng: loc.lng, mode, max: 15 });
  return (
    <section className="hero">
      <div className="hero-map"><MapView center={loc} places={places} radiusKm={reachKm(mode, 15)} /></div>
      <NearYou />
    </section>
  );
}
