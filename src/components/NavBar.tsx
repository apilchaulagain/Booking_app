'use client';
import Link from 'next/link';
import { useApp } from '@/lib/AppContext';
import { UserIcon } from './Icons';

export default function NavBar() {
  const { user, logout } = useApp();
  return (
    <header className="nav">
      <Link href="/" className="logo">Ugo<span>.com</span></Link>
      <nav className="nav-links" aria-label="Main">
        <Link href="/explore">Explore</Link>
        <Link href="/saved">Saved</Link>
        {user && <Link href="/bookings">My bookings</Link>}
      </nav>
      <div className="nav-right">
        {user ? (
          <>
            <span className="nav-name">{user.name}</span>
            <button className="btn-ghost-light" onClick={logout}>Log out</button>
            <span className="avatar" aria-label={`Signed in as ${user.name}`}>{user.name[0]?.toUpperCase()}</span>
          </>
        ) : (
          <>
            <Link href="/register" className="btn-ghost-light">Register</Link>
            <Link href="/login" className="btn-coral">Login</Link>
            <span className="avatar" aria-hidden="true"><UserIcon /></span>
          </>
        )}
      </div>
    </header>
  );
}
