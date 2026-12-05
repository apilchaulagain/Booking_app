import { NextRequest, NextResponse } from 'next/server';
import { SEEDS } from '@/lib/data';
import { isBookable } from '@/lib/geo';

export const dynamic = 'force-dynamic';
// In-memory store for the demo. Swap for a database table in production.
const store: { id: string; [k: string]: unknown }[] = ((globalThis as any).__ugoBookings ??= []);
const isDate = (s: unknown) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null);
  const bad = (error: string) => NextResponse.json({ error }, { status: 400 });
  const place = b && SEEDS.find((s) => s.id === b.placeId);
  if (!place) return bad('Choose a valid place.');
  if (!isBookable(place.category)) return bad('Online booking is only available for hotels. Please contact this place directly.');
  if (!b.name?.trim()) return bad('Enter your name.');
  if (!/^\S+@\S+\.\S+$/.test(b.email || '')) return bad('Enter a valid email address.');
  if (!isDate(b.checkIn) || !isDate(b.checkOut)) return bad('Choose check-in and check-out dates.');
  if (b.checkOut <= b.checkIn) return bad('Check-out must be after check-in.');
  const guests = Number(b.guests), rooms = Number(b.rooms);
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) return bad('Guests must be between 1 and 12.');
  if (!Number.isInteger(rooms) || rooms < 1 || rooms > 5) return bad('Rooms must be between 1 and 5.');
  const booking = { id: 'UGO-' + Math.random().toString(36).slice(2, 8).toUpperCase(), ...b, guests, rooms };
  store.push(booking);
  return NextResponse.json({ id: booking.id }, { status: 201 });
}
