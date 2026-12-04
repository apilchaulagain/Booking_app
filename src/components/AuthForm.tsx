'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { useApp } from '../lib/AppContext';

export default function AuthForm({ kind }: { kind: 'login' | 'register' }) {
  const { login } = useApp(); const router = useRouter();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [error, setError] = useState('');
  const reg = kind === 'register';
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (reg && !name.trim()) return setError('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (pw.length < 8) return setError('Use a password with at least 8 characters.');
    login({ name: name.trim() || email.split('@')[0], email });
    router.push('/');
  };
  return (
    <form className="panel auth" onSubmit={submit} noValidate>
      <h1>{reg ? 'Create your account' : 'Welcome back'}</h1>
      {reg && <label>Name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>}
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" autoComplete="email" /></label>
      <label>Password<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={reg ? 'new-password' : 'current-password'} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn-coral wide">{reg ? 'Register' : 'Login'}</button>
      <p className="muted">{reg ? 'Already have an account?' : 'New to Ugo?'} <Link className="link" href={reg ? '/login' : '/register'}>{reg ? 'Login' : 'Register'}</Link></p>
      <p className="muted small">Demo sign-in: details stay in this browser only. Connect Auth.js or Clerk for real accounts.</p>
    </form>
  );
}
