import { NextRequest, NextResponse } from 'next/server';
import { SEEDS } from '@/lib/data';
import { DEFAULT_LOC, haversineKm, minutesFor, project } from '@/lib/geo';
import { Mode, Place } from '@/lib/types';

export const dynamic = 'force-dynamic';

export function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const num = (k: string, d: number) => { const v = parseFloat(sp.get(k) || ''); return Number.isFinite(v) ? v : d; };
  const origin = { lat: num('lat', DEFAULT_LOC.lat), lng: num('lng', DEFAULT_LOC.lng) };
  const mode = (['walk', 'cycle', 'drive'].includes(sp.get('mode') || '') ? sp.get('mode') : null) as Mode | null;
  const max = num('max', 999);
  const cat = sp.get('cat') || '';
  const q = (sp.get('q') || '').trim().toLowerCase();
  const ids = (sp.get('ids') || sp.get('id') || '').split(',').filter(Boolean);
  const limit = num('limit', 50);

  let places: Place[] = SEEDS.map((s) => {
    const pos = project(origin, s.dx, s.dy);
    const km = haversineKm(origin, pos);
    return { ...s, ...pos, km, minutes: { walk: minutesFor(km, 'walk'), cycle: minutesFor(km, 'cycle'), drive: minutesFor(km, 'drive') } };
  });
  if (ids.length) places = places.filter((p) => ids.includes(p.id));
  if (cat) places = places.filter((p) => p.category === cat);
  if (q) places = places.filter((p) => `${p.name} ${p.blurb} ${p.category}`.toLowerCase().includes(q));
  if (sp.get('offers')) places = places.filter((p) => p.offer);
  if (mode) places = places.filter((p) => p.minutes[mode] <= max);
  places.sort((a, b) => (mode ? a.minutes[mode] - b.minutes[mode] : a.km - b.km));
  return NextResponse.json({ places: places.slice(0, limit) });
}
