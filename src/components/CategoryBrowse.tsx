'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { CATEGORIES, MODE_LABEL } from '@/lib/geo';
import { usePlaces, useSaved } from '@/lib/hooks';
import PlaceCard from './PlaceCard';

export default function CategoryBrowse() {
  const { loc, mode } = useApp();
  const { saved, toggle } = useSaved();
  const [cat, setCat] = useState('');
  const { places, loading } = usePlaces({ lat: loc.lat, lng: loc.lng, mode, max: 30, cat, limit: 6 });
  const label = CATEGORIES.find((c) => c.id === cat)?.label.toLowerCase() || 'places';
  return (
    <>
      <div className="chips" role="tablist" aria-label="Categories">
        <button role="tab" aria-selected={cat === ''} className={`chip${cat === '' ? ' on' : ''}`} onClick={() => setCat('')}>All</button>
        {CATEGORIES.map((c) => <button key={c.id} role="tab" aria-selected={cat === c.id} className={`chip${cat === c.id ? ' on' : ''}`} onClick={() => setCat(c.id)}>{c.label}</button>)}
      </div>
      <p className="muted" aria-live="polite">{loading ? 'Finding places near you…' : `${places.length} ${label} within 30 min by ${MODE_LABEL[mode].toLowerCase()}, nearest first`}</p>
      <div className="row-scroll">
        {places.map((p) => <PlaceCard key={p.id} place={p} saved={saved.includes(p.id)} onToggle={toggle} />)}
      </div>
      {!loading && !places.length && <div className="empty"><h3>Nothing close by</h3><p>Try another category or travel mode.</p></div>}
      <p><Link href={cat ? `/explore?cat=${cat}` : '/explore'} className="link">See all {label} on the map</Link></p>
    </>
  );
}
