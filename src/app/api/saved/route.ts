import { NextRequest, NextResponse } from 'next/server';
import { sessionUserId } from '@/lib/auth';
import { savedIds, toggleSaved } from '@/lib/store';

export const dynamic = 'force-dynamic';
const authed = (req: NextRequest) => sessionUserId(req);
export async function GET(req: NextRequest) {
  const id = authed(req);
  if (!id) return NextResponse.json({ error: 'Log in to see saved places.' }, { status: 401 });
  return NextResponse.json({ ids: await savedIds(id) });
}
export async function POST(req: NextRequest) {
  const id = authed(req);
  if (!id) return NextResponse.json({ error: 'Log in to save places.' }, { status: 401 });
  const b = await req.json().catch(() => null);
  const placeId = String(b?.placeId || '');
  if (!/^[A-Za-z0-9_-]{3,200}$/.test(placeId)) return NextResponse.json({ error: 'Bad place.' }, { status: 400 });
  return NextResponse.json({ ids: await toggleSaved(id, placeId) });
}
