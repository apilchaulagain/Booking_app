'use client';
import Link from 'next/link';
import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import BookingForm from '@/components/BookingForm';
import ContactCard from '@/components/ContactCard';
import Gallery from '@/components/Gallery';
import { HeartIcon, ModeIcon } from '@/components/Icons';
import MapView from '@/components/MapView';
import { useApp } from '@/lib/AppContext';
import { CAT_LABEL, MODES, MODE_LABEL, hoursLabel, isBookable, isOpen } from '@/lib/geo';
import { usePlaces, useSaved } from '@/lib/hooks';

function Detail() {
  const { id } = useParams<{ id: string }>();
  const { loc, mode } = useApp();
  const { saved, toggle } = useSaved();
  const { places, loading } = usePlaces({ id, lat: loc.lat, lng: loc.lng });
  const p = places[0];
  if (loading) return <p className="section">Loading…</p>;
  if (!p) return <div className="section empty"><h1>We can't find that place</h1><Link className="link" href="/explore">Back to Explore</Link></div>;
  const open = isOpen(p);
  return (
    <div className="detail">
      <div>
        <Link href="/explore" className="link">Back to Explore</Link>
        <span className={`tag cat-${p.category} lone`}>{CAT_LABEL[p.category]}</span>
        <h1>{p.name}</h1>
        <p className="lead">{p.blurb}</p>
        {p.offer && <span className="offer">{p.offer}</span>}
        <div className="modes">
          {MODES.map((m) => <div key={m} className={`mode${m === mode ? ' cur' : ''}`}><ModeIcon mode={m} /><strong>{p.minutes[m]} min</strong><span>{MODE_LABEL[m]}</span></div>)}
        </div>
        <p><span className={`status ${open ? 'open' : 'closed'}`}>{open ? 'Open now' : 'Closed now'}</span> {hoursLabel(p)}. About {p.km.toFixed(1)} km away.</p>
        <button className="btn-outline" aria-pressed={saved.includes(p.id)} onClick={() => toggle(p.id)}><HeartIcon on={saved.includes(p.id)} />{saved.includes(p.id) ? 'Saved' : 'Save place'}</button>
        <Gallery placeId={p.id} name={p.name} />
        <div className="detail-map"><MapView center={loc} places={[p]} selectedId={p.id} zoom={15} /></div>
      </div>
      {isBookable(p.category) ? <BookingForm place={p} /> : <ContactCard place={p} />}
    </div>
  );
}
export default function Page() { return <Suspense fallback={<p className="section">Loading…</p>}><Detail /></Suspense>; }
