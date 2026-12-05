'use client';
import Link from 'next/link';
import { useApp } from '@/lib/AppContext';
import { usePlaces } from '@/lib/hooks';
import { CAT_LABEL, MODE_LABEL } from '@/lib/geo';

const AREAS = ['small a', 'small b', 'mid a', 'mid b', 'big'];
export default function OffersGrid() {
  const { loc, mode } = useApp();
  const { places, loading } = usePlaces({ lat: loc.lat, lng: loc.lng, mode, offers: 1, max: 30, limit: 5 });
  if (!loading && !places.length) return <p className="empty">No offers near you right now. Check back soon.</p>;
  return (
    <div className="bento">
      {places.map((p, i) => (
        <Link key={p.id} href={`/place/${p.id}`} className={`tile ${AREAS[i]} cat-${p.category}`}>
          <span className="tag">{CAT_LABEL[p.category]}</span>
          <div>
            <h3>{p.name}</h3>
            <p className="tile-time">{p.minutes[mode]} min {MODE_LABEL[mode].toLowerCase()}</p>
            <span className="offer">{p.offer}</span>
            {AREAS[i] === 'big' && <span className="btn-butter fake">Book now</span>}
          </div>
        </Link>
      ))}
    </div>
  );
}
