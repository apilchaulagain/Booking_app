import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

const COOKIE = 'ugo_session';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s && process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET is not set');
  return s || 'dev-only-secret-change-me';
}
export function hashPassword(pw: string) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(pw, salt, 64).toString('hex')}`;
}
export function verifyPassword(pw: string, stored: string) {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, 'hex'), b = scryptSync(pw, salt, 64);
  return a.length === b.length && timingSafeEqual(a, b);
}
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('hex');

export function setSession(res: NextResponse, userId: number) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const v = `${userId}.${exp}`;
  res.cookies.set(COOKIE, `${v}.${sign(v)}`, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: MAX_AGE });
}
export function clearSession(res: NextResponse) { res.cookies.set(COOKIE, '', { path: '/', maxAge: 0 }); }

export function sessionUserId(req: NextRequest): number | null {
  const [id, exp, sig] = (req.cookies.get(COOKIE)?.value || '').split('.');
  if (!id || !exp || !sig) return null;
  const expected = Buffer.from(sign(`${id}.${exp}`)), given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  if (Number(exp) < Date.now() / 1000) return null;
  return Number(id) || null;
}
