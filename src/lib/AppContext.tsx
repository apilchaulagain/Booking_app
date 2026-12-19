'use client';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { DEFAULT_LOC } from './geo';
import { LatLng, Mode, Place } from './types';

interface User { id: number; name: string; email: string; role: string }
interface Ctx {
  loc: LatLng; source: 'locating' | 'device' | 'default'; locate: () => void;
  mode: Mode; setMode: (m: Mode) => void;
  nearby: Place[]; nearbyLoading: boolean;
  user: User | null; setUser: (u: User | null) => void; logout: () => Promise<void>;
}
const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => useContext(AppCtx) as Ctx;

export function AppProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<LatLng>(DEFAULT_LOC);
  const [source, setSource] = useState<Ctx['source']>('locating');
  const [mode, setModeState] = useState<Mode>('walk');
  const [user, setUser] = useState<User | null>(null);
  const [nearby, setNearby] = useState<Place[]>([]);
  const [nearbyLoading, setNearbyLoading] = useState(true);

  const locate = () => {
    if (!navigator.geolocation) return setSource('default');
    setSource('locating');
    navigator.geolocation.getCurrentPosition(
      (p) => { setLoc({ lat: p.coords.latitude, lng: p.coords.longitude }); setSource('device'); },
      () => setSource('default'), { timeout: 8000 });
  };
  useEffect(() => {
    try {
      const m = localStorage.getItem('ugo_mode') as Mode | null; if (m) setModeState(m);
    } catch {}
    fetch('/api/auth/me').then((r) => r.json()).then((d) => setUser(d.user || null)).catch(() => {});
    locate();
  }, []);

  // One shared request for everything near the user. Home page sections filter it locally,
  // so the places service is called once per location instead of once per component.
  useEffect(() => {
    if (source === 'locating') return;
    const ac = new AbortController();
    setNearbyLoading(true);
    fetch(`/api/places?lat=${loc.lat}&lng=${loc.lng}`, { signal: ac.signal })
      .then((r) => r.json()).then((d) => { setNearby(d.places || []); setNearbyLoading(false); })
      .catch((e) => { if (e.name !== 'AbortError') setNearbyLoading(false); });
    return () => ac.abort();
  }, [loc.lat, loc.lng, source]);

  const setMode = (m: Mode) => { setModeState(m); try { localStorage.setItem('ugo_mode', m); } catch {} };
  const logout = async () => { await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {}); setUser(null); };
  return <AppCtx.Provider value={{ loc, source, locate, mode, setMode, nearby, nearbyLoading, user, setUser, logout }}>{children}</AppCtx.Provider>;
}
