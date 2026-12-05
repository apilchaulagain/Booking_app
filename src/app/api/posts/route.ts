import { NextRequest, NextResponse } from 'next/server';
import { SEEDS } from '@/lib/data';
import { seedPosts } from '@/lib/posts';
import { Post } from '@/lib/types';

export const dynamic = 'force-dynamic';
// In-memory for the demo. Use a database table plus object storage (S3, Cloudinary) in production.
const store: Post[] = ((globalThis as any).__ugoPosts ??= seedPosts());

export function GET(req: NextRequest) {
  const placeId = req.nextUrl.searchParams.get('placeId');
  const posts = store.filter((p) => !placeId || p.placeId === placeId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => null);
  const bad = (error: string) => NextResponse.json({ error }, { status: 400 });
  if (!b || !SEEDS.some((s) => s.id === b.placeId)) return bad('Choose a valid place.');
  if (typeof b.caption !== 'string' || b.caption.length > 200) return bad('Captions can be up to 200 characters.');
  if (typeof b.image !== 'string' || !/^data:image\/(jpeg|png|webp);base64,/.test(b.image)) return bad('Upload a JPEG, PNG or WebP image.');
  if (b.image.length > 600_000) return bad('That image is too large. Try a smaller one.');
  const post: Post = { id: 'p-' + Date.now().toString(36), placeId: b.placeId, caption: b.caption.trim(), image: b.image, createdAt: new Date().toISOString() };
  store.push(post);
  return NextResponse.json({ post }, { status: 201 });
}
