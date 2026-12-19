import { Category, LatLng, Mode, Place, PlaceSeed } from './types';

export const DEFAULT_LOC: LatLng = { lat: 51.5074, lng: -0.1278 };
export const MODES: Mode[] = ['walk', 'cycle', 'drive'];
export const MODE_LABEL: Record<Mode, string> = { walk: 'Walk', cycle: 'Cycle', drive: 'Drive' };
export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'hotel', label: 'Hotels' }, { id: 'eat', label: 'Restaurants' }, { id: 'cafe', label: 'Cafés' }, { id: 'park', label: 'Parks' },
  { id: 'museum', label: 'Museums' }, { id: 'nightlife', label: 'Nightlife' }, { id: 'market', label: 'Markets' },
];
export const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label])) as Record<Category, string>;

const SPEED: Record<Mode, number> = { walk: 5, cycle: 15, drive: 28 }; // km/h
const DETOUR: Record<Mode, number> = { walk: 1.25, cycle: 1.3, drive: 1.4 };

export function haversineKm(a: LatLng, b: LatLng) {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 +
    Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
export function project(origin: LatLng, dxKm: number, dyKm: number): LatLng {
  return { lat: origin.lat + dyKm / 111.32, lng: origin.lng + dxKm / (111.32 * Math.cos((origin.lat * Math.PI) / 180)) };
}
export function minutesFor(km: number, mode: Mode) {
  return Math.max(1, Math.ceil(((km * DETOUR[mode]) / SPEED[mode]) * 60) + (mode === 'drive' ? 2 : 0));
}
export function reachKm(mode: Mode, minutes: number) {
  return Math.max(0.2, ((minutes - (mode === 'drive' ? 2 : 0)) / 60) * SPEED[mode] / DETOUR[mode]);
}
export function isOpen(p: Pick<PlaceSeed, 'open' | 'close'>, d = new Date()) {
  const h = d.getHours() + d.getMinutes() / 60;
  return p.close > 24 ? h >= p.open || h < p.close - 24 : h >= p.open && h < p.close;
}
const pad = (n: number) => String(n % 24).padStart(2, '0');
export const hoursLabel = (p: Pick<PlaceSeed, 'open' | 'close'>) =>
  p.open === 0 && p.close === 24 ? 'Open all day' : `${pad(p.open)}:00 to ${pad(p.close)}:00`;

// Only hotels use online booking. Every other place shows contact details.
export const isBookable = (c: Category) => c === 'hotel';

export function openStatus(p: Place, d = new Date()): boolean | null {
  if (p.openNow !== undefined) return p.openNow;
  if (p.open !== undefined && p.close !== undefined) return isOpen({ open: p.open, close: p.close }, d);
  return null;
}
export function hoursText(p: Place, d = new Date()): string | null {
  if (p.hours?.length) return p.hours[(d.getDay() + 6) % 7] ?? null; // Google lists Monday first
  if (p.open !== undefined && p.close !== undefined) return hoursLabel({ open: p.open, close: p.close });
  return null;
}
export function filterPlaces(list: Place[], o: { mode?: Mode; max?: number; cat?: string; offers?: boolean; limit?: number }) {
  let r = list;
  if (o.cat) r = r.filter((p) => p.category === o.cat);
  if (o.offers) r = r.filter((p) => p.offer);
  const m = o.mode;
  if (m) r = r.filter((p) => p.minutes[m] <= (o.max ?? 999));
  r = [...r].sort((a, b) => (m ? a.minutes[m] - b.minutes[m] : a.km - b.km));
  return o.limit ? r.slice(0, o.limit) : r;
}
