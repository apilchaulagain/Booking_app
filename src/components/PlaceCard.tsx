'use client';
import Link from 'next/link';
import { useApp } from '@/lib/AppContext';
import { CAT_LABEL, MODES, MODE_LABEL, openStatus } from '@/lib/geo';
import { Place } from '@/lib/types';
import { HeartIcon } from './Icons';

interface Props { place: Place; saved: boolean; onToggle: (id: string) => void; active?: boolean; onHover?: (id: string | null) => void }
export default function PlaceCard({ place: p, saved, onToggle, active, onHover }: Props) {
  const { mode } = useApp();
  const open = openStatus(p);
  return (
    <Link href={`/place/${p.id}`} className={`card cat-${p.category}${active ? ' active' : ''}`}
      onMouseEnter={() => onHover?.(p.id)} onMouseLeave={() => onHover?.(null)}>
      <div className="card-top">
        <span className="tag">{CAT_LABEL[p.category]}</span>
        <button className={`heart${saved ? ' on' : ''}`} aria-label={saved ? 'Remove from saved' : 'Save place'} aria-pressed={saved}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggle(p.id); }}><HeartIcon on={saved} /></button>
      </div>
      <h3>{p.name}</h3>
      <p>{p.blurb}</p>
      {p.rating !== undefined && <span className="rating">★ {p.rating.toFixed(1)}{p.ratingCount ? ` (${p.ratingCount}) on Google` : ''}</span>}
      {p.priceFrom && <p className="price">From NPR {p.priceFrom.toLocaleString()} / night · online booking</p>}
      {p.offer && <span className="offer">{p.offer}</span>}
      <div className="times">
        {MODES.map((m) => <span key={m} className={m === mode ? 'cur' : ''}>{MODE_LABEL[m]} {p.minutes[m]} min</span>)}
      </div>
      {open !== null && <span className={`status ${open ? 'open' : 'closed'}`}>{open ? 'Open now' : 'Closed now'}</span>}
    </Link>
  );
}
