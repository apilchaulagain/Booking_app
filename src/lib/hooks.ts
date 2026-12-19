'use client';
import { useCallback, useEffect, useState } from 'react';
import { useApp } from './AppContext';
import { Place } from './types';

export function usePlaces(params: Record<string, string | number | undefined>) {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const key = JSON.stringify(params);
  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => { if (v !== undefined && v !== '') sp.set(k, String(v)); });
    fetch('/api/places?' + sp, { signal: ac.signal })
      .then((r) => r.json()).then((d) => { setPlaces(d.places || []); setLoading(false); })
      .catch((e) => { if (e.name !== 'AbortError') setLoading(false); });
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { places, loading };
}

export function useSaved() {
  const { user } = useApp();
  const uid = user?.id;
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    if (uid) fetch('/api/saved').then((r) => r.json()).then((d) => setSaved(d.ids || [])).catch(() => {});
    else { try { setSaved(JSON.parse(localStorage.getItem('ugo_saved') || '[]')); } catch {} }
  }, [uid]);
  const toggle = useCallback((id: string) => {
    setSaved((cur) => cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
    if (uid) {
      // Logged in: saved places live in the database
      fetch('/api/saved', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ placeId: id }) })
        .then((r) => r.json()).then((d) => d.ids && setSaved(d.ids)).catch(() => {});
    } else {
      setSaved((cur) => { try { localStorage.setItem('ugo_saved', JSON.stringify(cur)); } catch {} return cur; });
    }
  }, [uid]);
  return { saved, toggle };
}
