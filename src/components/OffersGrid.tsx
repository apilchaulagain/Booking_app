'use client';
import Link from 'next/link';
import { useApp } from '@/lib/AppContext';
import { CAT_LABEL, MODE_LABEL, filterPlaces } from '@/lib/geo';

const AREAS = ['small a', 'small b', 'mid a', 'mid b', 'big'];
export default function OffersGrid() {
  const { mode, nearby, nearbyLoading } = useApp();
  const offers = filterPlaces(nearby, { mode, max: 30, offers: true, limit: 5 });
  // Without offer data (for example Google Maps results), show the nearest places instead.
  const list = offers.length ? offers : filterPlaces(nearby, { mode, max: 30, limit: 5 });
  if (!nearbyLoading && !list.length) return <p className="empty">Nothing close by right now. Try another travel mode.</p>;
  return (
    <div className="bento">
      {list.map((p, i) => (
        <Link key={p.id} href={`/place/${p.id}`} className={`tile ${AREAS[i]} cat-${p.category}`}>
          <span className="tag">{CAT_LABEL[p.category]}</span>
          <div>
            <h3>{p.name}</h3>
            <p className="tile-time">{p.minutes[mode]} min {MODE_LABEL[mode].toLowerCase()}</p>
            {p.offer ? <span className="offer">{p.offer}</span> : p.rating !== undefined && <span className="offer">★ {p.rating.toFixed(1)} on Google</span>}
            {AREAS[i] === 'big' && <span className="btn-butter fake">View place</span>}
          </div>
        </Link>
      ))}
    </div>
  );
}
