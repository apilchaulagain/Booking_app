import { CAT_LABEL, haversineKm, minutesFor } from './geo';
import { Category, LatLng, Place } from './types';

// Google Places API (New). Server-side only: the key never reaches the browser.
const BASE = process.env.GOOGLE_PLACES_BASE || 'https://places.googleapis.com/v1';
export const usingGoogle = () => !!process.env.GOOGLE_MAPS_API_KEY;
export const GOOGLE_CATEGORIES: Category[] = ['hotel', 'eat', 'cafe', 'park', 'museum', 'nightlife'];
const TYPES: Partial<Record<Category, string[]>> = {
  hotel: ['lodging'], eat: ['restaurant'], cafe: ['cafe', 'bakery'], park: ['park'],
  museum: ['museum', 'art_gallery'], nightlife: ['bar', 'night_club'],
};
export const validPlaceId = (s: string) => /^[A-Za-z0-9_-]{10,200}$/.test(s);

export function typeToCategory(types: string[] = []): Category {
  if (types.some((t) => ['lodging', 'hotel', 'guest_house', 'hostel', 'resort_hotel', 'motel', 'bed_and_breakfast', 'inn'].includes(t))) return 'hotel';
  if (types.some((t) => ['cafe', 'coffee_shop', 'bakery'].includes(t))) return 'cafe';
  if (types.some((t) => ['bar', 'night_club'].includes(t))) return 'nightlife';
  if (types.some((t) => ['museum', 'art_gallery'].includes(t))) return 'museum';
  if (types.includes('park')) return 'park';
  return 'eat';
}

async function call(url: string, init: RequestInit, mask: string) {
  const res = await fetch(url, {
    ...init, cache: 'no-store', // never cache Google content on our side
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': process.env.GOOGLE_MAPS_API_KEY!, 'X-Goog-FieldMask': mask },
  });
  if (!res.ok) throw new Error('Google Places error ' + res.status);
  return res.json();
}

function toPlace(g: any, origin: LatLng, full: boolean, forced?: Category): Place {
  const pos = { lat: g.location.latitude, lng: g.location.longitude };
  const km = haversineKm(origin, pos);
  const category = forced ?? typeToCategory(g.types);
  return {
    id: g.id, name: g.displayName?.text || 'Unnamed place', category,
    blurb: g.editorialSummary?.text || g.primaryTypeDisplayName?.text || CAT_LABEL[category],
    ...pos, km, source: 'google',
    minutes: { walk: minutesFor(km, 'walk'), cycle: minutesFor(km, 'cycle'), drive: minutesFor(km, 'drive') },
    rating: g.rating, ratingCount: g.userRatingCount, mapsUrl: g.googleMapsUri,
    openNow: g.currentOpeningHours?.openNow, hours: g.regularOpeningHours?.weekdayDescriptions,
    phone: g.nationalPhoneNumber, website: g.websiteUri,
    // Photo names expire and must not be stored, so they are only used within this response.
    photos: full ? (g.photos || []).slice(0, 6).map((p: any) => ({
      src: `/api/photo?name=${encodeURIComponent(p.name)}`,
      attributions: (p.authorAttributions || []).map((a: any) => ({ name: a.displayName, uri: String(a.uri || '').startsWith('//') ? 'https:' + a.uri : a.uri })),
    })) : undefined,
  };
}

const LIST_MASK = 'places.id,places.displayName,places.location,places.types,places.primaryTypeDisplayName,places.rating,places.userRatingCount,places.googleMapsUri,places.currentOpeningHours';
export async function googleNearby(origin: LatLng, cat: Category, radiusM: number, count: number): Promise<Place[]> {
  const types = TYPES[cat];
  if (!types) return [];
  const data = await call(`${BASE}/places:searchNearby`, {
    method: 'POST',
    body: JSON.stringify({ includedTypes: types, maxResultCount: count, rankPreference: 'DISTANCE',
      locationRestriction: { circle: { center: { latitude: origin.lat, longitude: origin.lng }, radius: radiusM } } }),
  }, LIST_MASK);
  return (data.places || []).map((g: any) => toPlace(g, origin, false, cat));
}

const LITE = 'id,displayName,location,types,primaryTypeDisplayName,rating,userRatingCount,googleMapsUri,currentOpeningHours';
const FULL = LITE + ',editorialSummary,photos,nationalPhoneNumber,websiteUri,regularOpeningHours';
export async function googleDetail(id: string, origin: LatLng, full: boolean): Promise<Place | null> {
  try { return toPlace(await call(`${BASE}/places/${encodeURIComponent(id)}`, { method: 'GET' }, full ? FULL : LITE), origin, full); }
  catch { return null; }
}

export async function googlePhoto(name: string, width: number) {
  return fetch(`${BASE}/${name}/media?maxWidthPx=${width}&key=${process.env.GOOGLE_MAPS_API_KEY}`, { redirect: 'follow', cache: 'no-store' });
}
