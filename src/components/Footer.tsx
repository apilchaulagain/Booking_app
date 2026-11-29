import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <div><div className="logo">Ugo<span>.com</span></div><p>Find places to eat and visit, sorted by how long they take to reach.</p></div>
        <div><h4>Explore</h4><Link href="/explore">All places</Link><Link href="/explore?cat=eat">Restaurants</Link><Link href="/explore?cat=park">Parks</Link></div>
        <div><h4>Account</h4><Link href="/login">Login</Link><Link href="/register">Register</Link><Link href="/saved">Saved places</Link><Link href="/owner">Post owner photos</Link></div>
        <div><h4>Ugo</h4><a href="#">About</a><a href="#">Partner with us</a><a href="#">Privacy</a><a href="#">Terms</a></div>
      </div>
      <p className="footer-note">Map data from OpenStreetMap contributors. Demo venues are fictional.</p>
    </footer>
  );
}
