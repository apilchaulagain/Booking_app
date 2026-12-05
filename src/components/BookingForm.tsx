'use client';
import { FormEvent, useState } from 'react';
import { useApp } from '@/lib/AppContext';
import { Place } from '@/lib/types';

const today = () => new Date().toLocaleDateString('en-CA');
const addDays = (s: string, n: number) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const nightsBetween = (a: string, b: string) => Math.max(0, Math.round((Date.parse(b) - Date.parse(a)) / 86400000));

export default function BookingForm({ place }: { place: Place }) {
  const { user } = useApp();
  const [f, setF] = useState({ name: '', email: '', phone: '', checkIn: today(), checkOut: addDays(today(), 1), guests: 2, rooms: 1 });
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const [done, setDone] = useState('');
  const v = { ...f, name: f.name || user?.name || '', email: f.email || user?.email || '' };
  const nights = nightsBetween(v.checkIn, v.checkOut);
  const total = place.priceFrom ? nights * v.rooms * place.priceFrom : 0;
  const set = (k: string, val: string | number) => setF({ ...f, [k]: val });
  const setIn = (val: string) => setF({ ...f, checkIn: val, checkOut: f.checkOut <= val ? addDays(val, 1) : f.checkOut });

  const submit = async (e: FormEvent) => {
    e.preventDefault(); setError(''); setBusy(true);
    const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, placeId: place.id }) });
    const data = await res.json(); setBusy(false);
    if (!res.ok) return setError(data.error || 'Something went wrong. Try again.');
    setDone(data.id);
  };
  if (done) return (
    <div className="panel success" role="status">
      <h3>Booking request sent</h3>
      <p>{place.name}: {v.checkIn} to {v.checkOut}, {v.rooms} room{v.rooms > 1 ? 's' : ''}, {v.guests} guest{v.guests > 1 ? 's' : ''}. Your reference is <strong>{done}</strong>.</p>
      <button className="btn-outline" onClick={() => setDone('')}>Make another booking</button>
    </div>
  );
  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h3>Book {place.name}</h3>
      {place.priceFrom && <p className="muted">From NPR {place.priceFrom.toLocaleString()} per night</p>}
      <label>Name<input value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" /></label>
      <label>Email<input type="email" value={v.email} onChange={(e) => set('email', e.target.value)} placeholder="name@company.com" autoComplete="email" /></label>
      <label>Phone (optional)<input type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" /></label>
      <div className="two">
        <label>Check-in<input type="date" min={today()} value={v.checkIn} onChange={(e) => setIn(e.target.value)} /></label>
        <label>Check-out<input type="date" min={addDays(v.checkIn, 1)} value={v.checkOut} onChange={(e) => set('checkOut', e.target.value)} /></label>
      </div>
      <div className="two">
        <label>Guests<input type="number" min={1} max={12} value={v.guests} onChange={(e) => set('guests', Number(e.target.value))} /></label>
        <label>Rooms<input type="number" min={1} max={5} value={v.rooms} onChange={(e) => set('rooms', Number(e.target.value))} /></label>
      </div>
      {total > 0 && <p className="estimate">{nights} night{nights > 1 ? 's' : ''} from about <strong>NPR {total.toLocaleString()}</strong>. The hotel confirms the final price.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn-coral wide" disabled={busy}>{busy ? 'Sending…' : 'Request booking'}</button>
    </form>
  );
}


