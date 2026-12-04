'use client';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { CATEGORIES } from '@/lib/geo';
import { CalIcon, SearchIcon } from './Icons';

export default function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState(''); const [cat, setCat] = useState(''); const [date, setDate] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const sp = new URLSearchParams();
    if (q.trim()) sp.set('q', q.trim()); if (cat) sp.set('cat', cat); if (date) sp.set('date', date);
    router.push('/explore?' + sp);
  };
  return (
    <form className="searchbar" onSubmit={submit} role="search">
      <label className="field grow2"><SearchIcon /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search food, sights, stays" aria-label="Search" /></label>
      <label className="field"><select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
        <option value="">Anything</option>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
      </select></label>
      <label className="field"><CalIcon /><input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Date" /></label>
      <button className="btn-butter" type="submit">Enter</button>
    </form>
  );
}
