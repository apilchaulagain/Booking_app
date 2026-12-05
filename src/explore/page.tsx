'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import MapView from '@/components/MapView';
import PlaceCard from '@/components/PlaceCard';
import { ModeIcon } from '@/components/Icons';
import { useApp } from '@/lib/AppContext';
import { CATEGORIES, MODES, MODE_LABEL, reachKm } from '@/lib/geo';
import { usePlaces, useSaved } from '@/lib/hooks';

function Explore() {
  const sp = useSearchParams();
  const { loc, mode, setMode } = useApp();
  const { saved, toggle } = useSaved();
  const [max, setMax] = useState(15);
  const [cat, setCat] = useState(sp.get('cat') || '');
  const [q, setQ] = useState(sp.get('q') || '');
  const [sel, setSel] = useState<string | null>(null);
  const { places, loading } = usePlaces({ lat: loc.lat, lng: loc.lng, mode, max, cat, q });
  return (
    <div className="explore">
      <div className="explore-list">
        <h1>Explore nearby</h1>
        <div className="filters">
          <div className="seg" role="radiogroup" aria-label="Travel mode">
            {MODES.map((m) => <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}><ModeIcon mode={m} />{MODE_LABEL[m]}</button>)}
          </div>
          <label>Within<select value={max} onChange={(e) => setMax(Number(e.target.value))}>{[5, 10, 15, 20, 30, 45].map((n) => <option key={n} value={n}>{n} min</option>)}</select></label>
          <label className="grow">Search<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Noodles, coffee, museum" /></label>
        </div>
        <div className="chips">
          <button className={`chip${cat === '' ? ' on' : ''}`} onClick={() => setCat('')}>All</button>
          {CATEGORIES.map((c) => <button key={c.id} className={`chip${cat === c.id ? ' on' : ''}`} onClick={() => setCat(c.id)}>{c.label}</button>)}
        </div>
        <p className="muted" aria-live="polite">{loading ? 'Searching…' : `${places.length} place${places.length === 1 ? '' : 's'} within ${max} min by ${MODE_LABEL[mode].toLowerCase()}`}</p>
        <div className="list">
          {places.map((p) => <PlaceCard key={p.id} place={p} saved={saved.includes(p.id)} onToggle={toggle} active={sel === p.id} onHover={setSel} />)}
          {!loading && !places.length && <div className="empty"><h3>Nothing in range</h3><p>Try a longer travel time or clear the filters.</p></div>}
        </div>
      </div>
      <div className="explore-map"><MapView center={loc} places={places} selectedId={sel} onSelect={setSel} radiusKm={reachKm(mode, max)} /></div>
    </div>
  );
}
export default function Page() { return <Suspense fallback={<p className="section">Loading…</p>}><Explore /></Suspense>; }
