import { NextRequest, NextResponse } from 'next/server';
import { SEEDS } from '@/lib/data';
import { DEFAULT_LOC, haversineKm, minutesFor, project, reachKm } from '@/lib/geo';
import { GOOGLE_CATEGORIES, googleDetail, googleNearby, usingGoogle, validPlaceId } from '@/lib/google';
import { demoImage } from '@/lib/demoImages';
import { Category, Mode, Place } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const num = (k: string, d: number) => { const v = parseFloat(sp.get(k) || ''); return Number.isFinite(v) ? v : d; };
  const origin = { lat: num('lat', DEFAULT_LOC.lat), lng: num('lng', DEFAULT_LOC.lng) };
  const mode = (['walk', 'cycle', 'drive'].includes(sp.get('mode') || '') ? sp.get('mode') : null) as Mode | null;
  const max = num('max', 999);
  const cat = sp.get('cat') || '';
  const q = (sp.get('q') || '').trim().toLowerCase();
  const single = sp.get('id') || '';
  const ids = (sp.get('ids') || single).split(',').filter(Boolean);
  const limit = num('limit', 50);

  let places: Place[];
  try {
    if (usingGoogle()) {
      if (ids.length) {
        const found = await Promise.all(ids.slice(0, 12).filter(validPlaceId).map((id) => googleDetail(id, origin, !!single)));
        places = found.filter((p): p is Place => !!p);
      } else if (sp.get('offers')) {
        places = []; // Google has no offer data. Offers come from your own database.
      } else {
        const cats = cat ? [cat as Category] : GOOGLE_CATEGORIES;
        const radius = mode ? Math.min(50000, Math.max(500, reachKm(mode, max) * 1000)) : 5000;
        const lists = await Promise.all(cats.map((c) => googleNearby(origin, c, radius, cat ? 20 : 8)));
        const seen = new Set<string>();
        places = lists.flat().filter((p) => !seen.has(p.id) && !!seen.add(p.id));
      }
    } else {
      places = SEEDS.map((s) => {
        const pos = project(origin, s.dx, s.dy);
        const km = haversineKm(origin, pos);
        return { ...s, ...pos, km, source: 'demo' as const, minutes: { walk: minutesFor(km, 'walk'), cycle: minutesFor(km, 'cycle'), drive: minutesFor(km, 'drive') } };
      });
      if (single) places = places.map((p) => ({ ...p, photos: [0, 1, 2].map((i) => ({ src: demoImage(p.name, i), attributions: [] })) }));
    }
  } catch {
    return NextResponse.json({ places: [], error: 'Could not load places from Google Maps.' }, { status: 502 });
  }
  if (ids.length) places = places.filter((p) => ids.includes(p.id));
  if (cat) places = places.filter((p) => p.category === cat);
  if (q) places = places.filter((p) => `${p.name} ${p.blurb} ${p.category}`.toLowerCase().includes(q));
  if (sp.get('offers')) places = places.filter((p) => p.offer);
  if (mode) places = places.filter((p) => p.minutes[mode] <= max);
  places.sort((a, b) => (mode ? a.minutes[mode] - b.minutes[mode] : a.km - b.km));
  return NextResponse.json({ places: places.slice(0, limit), source: usingGoogle() ? 'google' : 'demo' });
}
