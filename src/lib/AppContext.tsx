'use client';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { DEFAULT_LOC } from './geo';
import { LatLng, Mode } from './types';

interface User { name: string; email: string }
interface Ctx {
  loc: LatLng; source: 'locating' | 'device' | 'default'; locate: () => void;
  mode: Mode; setMode: (m: Mode) => void;
  user: User | null; login: (u: User) => void; logout: () => void;
}
const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => useContext(AppCtx) as Ctx;

export function AppProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<LatLng>(DEFAULT_LOC);
  const [source, setSource] = useState<Ctx['source']>('locating');
  const [mode, setModeState] = useState<Mode>('walk');
  const [user, setUser] = useState<User | null>(null);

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
      const u = localStorage.getItem('ugo_user'); if (u) setUser(JSON.parse(u));
    } catch {}
    locate();
  }, []);

  const setMode = (m: Mode) => { setModeState(m); try { localStorage.setItem('ugo_mode', m); } catch {} };
  const login = (u: User) => { setUser(u); try { localStorage.setItem('ugo_user', JSON.stringify(u)); } catch {} };
  const logout = () => { setUser(null); try { localStorage.removeItem('ugo_user'); } catch {} };
  return <AppCtx.Provider value={{ loc, source, locate, mode, setMode, user, login, logout }}>{children}</AppCtx.Provider>;
}
