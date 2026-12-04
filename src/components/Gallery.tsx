'use client';
import { useEffect, useState } from 'react';
import { Post } from '@/lib/types';

export default function Gallery({ placeId, name }: { placeId: string; name: string }) {
  const [posts, setPosts] = useState<Post[] | null>(null);
  useEffect(() => {
    fetch('/api/posts?placeId=' + encodeURIComponent(placeId)).then((r) => r.json()).then((d) => setPosts(d.posts)).catch(() => setPosts([]));
  }, [placeId]);
  return (
    <section className="gallery" aria-labelledby="gal-h">
      <h2 id="gal-h">Photos from the owner</h2>
      {posts === null && <p className="muted">Loading photos…</p>}
      {posts && !posts.length && <p className="muted">{name} hasn’t posted photos yet.</p>}
      <div className="gal-grid">
        {posts?.map((p) => (
          <figure key={p.id}>
            <img src={p.image} alt={p.caption || `Photo posted by ${name}`} loading="lazy" />
            <figcaption>{p.caption}<time dateTime={p.createdAt}>{new Date(p.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</time></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
