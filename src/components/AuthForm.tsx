'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { useApp } from '@/lib/AppContext';

export default function AuthForm({ kind }: { kind: 'login' | 'register' }) {
  const { setUser } = useApp(); const router = useRouter();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const reg = kind === 'register';
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (reg && !name.trim()) return setError('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (pw.length < 8) return setError('Use a password with at least 8 characters.');
    setBusy(true); setError('');
    const res = await fetch(`/api/auth/${kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password: pw }) }).catch(() => null);
    const data = res ? await res.json() : null; setBusy(false);
    if (!res || !res.ok) return setError(data?.error || 'Something went wrong. Try again.');
    setUser(data.user); router.push('/');
  };
  return (
    <form className="panel auth" onSubmit={submit} noValidate>
      <h1>{reg ? 'Create your account' : 'Welcome back'}</h1>
      {reg && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>}
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" autoComplete="email" /></label>
      <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={reg ? 'new-password' : 'current-password'} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn-coral wide" disabled={busy}>{busy ? 'Please wait…' : reg ? 'Register' : 'Login'}</button>
      <p className="muted">{reg ? 'Already have an account?' : 'New to Ugo?'} <Link className="link" href={reg ? '/login' : '/register'}>{reg ? 'Login' : 'Register'}</Link></p>
      <p className="muted small">Passwords are stored as salted hashes, never in plain text.</p>
    </form>
  );
}
