import { db, hasDb } from './db';

export interface User { id: number; name: string; email: string; role: string }
export interface UserRow extends User { password_hash: string }
export interface BookingInput { reference: string; placeId: string; userId: number | null; guestName: string; email: string; phone: string; checkIn: string; checkOut: string; guests: number; rooms: number }
export interface BookingRow { reference: string; place_id: string; guest_name: string; check_in: string; check_out: string; guests: number; rooms: number; created_at: string }

// In-memory fallback (no DATABASE_URL). Lost on restart.
const mem = ((globalThis as any).__ugoMem ??= { users: [] as UserRow[], bookings: [] as (BookingInput & { created_at: string })[], saved: new Map<number, Set<string>>() }) as {
  users: UserRow[]; bookings: (BookingInput & { created_at: string })[]; saved: Map<number, Set<string>>;
};
const pub = ({ id, name, email, role }: UserRow): User => ({ id, name, email, role });

export async function createUser(name: string, email: string, hash: string): Promise<User | null> {
  if (hasDb()) {
    try {
      const r = await (await db()).query('INSERT INTO users (name, email, password_hash) VALUES ($1,$2,$3) RETURNING id, name, email, role', [name, email, hash]);
      return r.rows[0];
    } catch (e: any) { if (e.code === '23505') return null; throw e; }
  }
  if (mem.users.some((u) => u.email === email)) return null;
  const u: UserRow = { id: mem.users.length + 1, name, email, role: 'tourist', password_hash: hash };
  mem.users.push(u);
  return pub(u);
}
export async function findUserByEmail(email: string): Promise<UserRow | null> {
  if (hasDb()) return (await (await db()).query('SELECT id, name, email, role, password_hash FROM users WHERE email = $1', [email])).rows[0] || null;
  return mem.users.find((u) => u.email === email) || null;
}
export async function getUser(id: number): Promise<User | null> {
  if (hasDb()) return (await (await db()).query('SELECT id, name, email, role FROM users WHERE id = $1', [id])).rows[0] || null;
  const u = mem.users.find((x) => x.id === id);
  return u ? pub(u) : null;
}

export async function createBooking(b: BookingInput) {
  if (hasDb()) {
    await (await db()).query(
      'INSERT INTO bookings (reference, place_id, user_id, guest_name, email, phone, check_in, check_out, guests, rooms) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
      [b.reference, b.placeId, b.userId, b.guestName, b.email, b.phone || null, b.checkIn, b.checkOut, b.guests, b.rooms]);
  } else mem.bookings.push({ ...b, created_at: new Date().toISOString() });
}
export async function listBookings(userId: number): Promise<BookingRow[]> {
  if (hasDb()) {
    return (await (await db()).query(
      `SELECT reference, place_id, guest_name, to_char(check_in,'YYYY-MM-DD') AS check_in, to_char(check_out,'YYYY-MM-DD') AS check_out, guests, rooms, created_at
       FROM bookings WHERE user_id = $1 ORDER BY created_at DESC LIMIT 100`, [userId])).rows;
  }
  return mem.bookings.filter((b) => b.userId === userId).reverse()
    .map((b) => ({ reference: b.reference, place_id: b.placeId, guest_name: b.guestName, check_in: b.checkIn, check_out: b.checkOut, guests: b.guests, rooms: b.rooms, created_at: b.created_at }));
}

export async function savedIds(userId: number): Promise<string[]> {
  if (hasDb()) return (await (await db()).query('SELECT place_id FROM saved_places WHERE user_id = $1', [userId])).rows.map((r) => r.place_id);
  return [...(mem.saved.get(userId) || [])];
}
export async function toggleSaved(userId: number, placeId: string): Promise<string[]> {
  if (hasDb()) {
    const pool = await db();
    const del = await pool.query('DELETE FROM saved_places WHERE user_id = $1 AND place_id = $2', [userId, placeId]);
    if (!del.rowCount) await pool.query('INSERT INTO saved_places (user_id, place_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [userId, placeId]);
  } else {
    const s = mem.saved.get(userId) ?? new Set<string>();
    s.has(placeId) ? s.delete(placeId) : s.add(placeId);
    mem.saved.set(userId, s);
  }
  return savedIds(userId);
}
