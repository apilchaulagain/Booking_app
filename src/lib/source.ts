import { SEEDS } from './data';
import { googleDetail, usingGoogle, validPlaceId } from './google';
import { Category } from './types';

// Finds a place by id from whichever data source is active (used to check bookings).
export async function categoryOf(id: string): Promise<{ name: string; category: Category } | null> {
  if (usingGoogle()) {
    if (!validPlaceId(id)) return null;
    const p = await googleDetail(id, { lat: 0, lng: 0 }, false);
    return p ? { name: p.name, category: p.category } : null;
  }
  const s = SEEDS.find((x) => x.id === id);
  return s ? { name: s.name, category: s.category } : null;
}
