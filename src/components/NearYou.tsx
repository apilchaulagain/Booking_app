'use client';
import { useState } from 'react';
import { useApp } from '../lib/AppContext';
import { usePlaces } from '../lib/hooks';
import { MODES, MODE_LABEL } from '../lib/geo';
import { ChevronIcon, ModeIcon } from './Icons';

export default function NearYou() {
  const { loc, mode, setMode, source, locate } = useApp();
  const [open, setOpen] = useState(true);
  const { places } = usePlaces({ lat: loc.lat, lng: loc.lng });
  const count = (m: (typeof MODES)[number]) => places.filter((p) => p.minutes[m] <= 15).length;
  return (
    <div className={`nearyou${open ? ' open' : ''}`}>
      <button className="ny-pill" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>Near you · {MODE_LABEL[mode]}</span><span className="ny-chev"><ChevronIcon /></span>
      </button>
      <div className="ny-list" role="radiogroup" aria-label="How are you travelling?">
        {MODES.map((m, i) => (
          <button key={m} role="radio" aria-checked={mode === m} className={`ny-row${mode === m ? ' on' : ''}`}
            style={{ ['--i' as string]: i }} onClick={() => setMode(m)} tabIndex={open ? 0 : -1}>
            <span className="ny-slot"><span className="ny-drop"><ModeIcon mode={m} /></span></span>
            <span className="ny-label">{MODE_LABEL[m]} <em>{count(m)} places within 15 min</em></span>
          </button>
        ))}
      </div>
      {open && source !== 'device' && (
        <p className="ny-note">
          {source === 'locating' ? 'Finding your location…' : 'Showing a demo location.'}{' '}
          {source === 'default' && <button className="link" onClick={locate}>Use my location</button>}
        </p>
      )}
    </div>
  );
}
