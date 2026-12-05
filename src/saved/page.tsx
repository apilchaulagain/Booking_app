'use client';
import Link from 'next/link';
import PlaceCard from '@/components/PlaceCard';
import { useApp } from '@/lib/AppContext';
import { usePlaces, useSaved } from '@/lib/hooks';

export default function Saved() {
  const { loc } = useApp();
  const { saved, toggle } = useSaved();
  const { places } = usePlaces({ ids: saved.join(',') || 'none', lat: loc.lat, lng: loc.lng });
  const shown = places.filter((p) => saved.includes(p.id));
  return (
    <section className="section">
      <h1>Saved places</h1>
      {shown.length ? <div className="list">{shown.map((p) => <PlaceCard key={p.id} place={p} saved onToggle={toggle} />)}</div>
        : <div className="empty"><h3>Save your first place</h3><p>Tap the heart on any place to keep it here.</p><Link className="btn-coral" href="/explore">Explore nearby</Link></div>}
    </section>
  );
}
