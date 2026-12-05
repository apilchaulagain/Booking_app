'use client';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { usePlaces } from '@/lib/hooks';

async function toJpeg(file: File, max = 900) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.8);
}

export default function Owner() {
  const { user } = useApp();
  const { places } = usePlaces({});
  const [placeId, setPlaceId] = useState(''); const [caption, setCaption] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const pid = placeId || places[0]?.id || '';

  if (!user) return (
    <section className="section center"><div className="panel auth"><h1>Owner area</h1><p className="muted">Log in to post photos of your place.</p><Link className="btn-coral wide" href="/login">Login</Link></div></section>
  );
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setError(''); setMsg('');
    if (!file) return setError('Choose a photo to post.');
    setBusy(true);
    try {
      const image = await toJpeg(file);
      const res = await fetch('/api/posts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ placeId: pid, caption, image }) });
      const data = await res.json();
      if (!res.ok) setError(data.error || 'Could not post that photo.');
      else { setMsg('Posted. It now shows on your place page.'); setCaption(''); setFile(null); (document.getElementById('photo') as HTMLInputElement).value = ''; }
    } catch { setError('That file could not be read as an image.'); }
    setBusy(false);
  };
  return (
    <section className="section center">
      <form className="panel auth" onSubmit={submit} noValidate>
        <h1>Post a photo</h1>
        <p className="muted">Photos you post appear in the “Photos from the owner” section of your place.</p>
        <label>Your place<select value={pid} onChange={(e) => setPlaceId(e.target.value)}>{places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label>Photo<input id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] || null)} /></label>
        <label>Caption<input value={caption} maxLength={200} onChange={(e) => setCaption(e.target.value)} placeholder="What is in this photo?" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        {msg && <p role="status">{msg} <Link className="link" href={`/place/${pid}`}>View place</Link></p>}
        <button className="btn-coral wide" disabled={busy}>{busy ? 'Posting…' : 'Post photo'}</button>
        <p className="muted small">Demo: any signed-in user can post to any place. In production, link each owner account to their own venue.</p>
      </form>
    </section>
  );
}
