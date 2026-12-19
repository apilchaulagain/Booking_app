import { Pool } from 'pg';

// PostgreSQL (Neon, Supabase or local). Set DATABASE_URL to turn it on.
// Without it the app keeps data in memory so local demos still work.
export const hasDb = () => !!process.env.DATABASE_URL;

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'tourist',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  reference TEXT UNIQUE NOT NULL,
  place_id TEXT NOT NULL,
  user_id INT REFERENCES users(id) ON DELETE SET NULL,
  guest_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INT NOT NULL,
  rooms INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS saved_places (
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  place_id TEXT NOT NULL,
  PRIMARY KEY (user_id, place_id)
);`;

const g = globalThis as any;
export async function db(): Promise<Pool> {
  const pool: Pool = (g.__ugoPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3 }));
  // Tables are created on first use. Place data from Google is never stored, only place IDs.
  g.__ugoSchema ??= pool.query(SCHEMA).catch((e) => { g.__ugoSchema = null; throw e; });
  await g.__ugoSchema;
  return pool;
}
