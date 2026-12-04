import { hoursLabel } from '@/lib/geo';
import { Place } from '@/lib/types';

export default function ContactCard({ place: p }: { place: Place }) {
  const osm = `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=18/${p.lat}/${p.lng}`;
  return (
    <section className="panel contact" aria-labelledby="contact-h">
      <h3 id="contact-h">Contact {p.name}</h3>
      <p className="muted">Reservations are made directly with this place.</p>
      <dl>
        <div><dt>Phone</dt><dd><a href={`tel:${p.phone.replace(/\s/g, '')}`}>{p.phone}</a></dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${p.email}`}>{p.email}</a></dd></div>
        <div><dt>Website</dt><dd><a href={p.website} target="_blank" rel="noopener noreferrer">{p.website.replace('https://', '')}</a></dd></div>
        <div><dt>Hours</dt><dd>{hoursLabel(p)}</dd></div>
      </dl>
      <a className="btn-coral wide" href={`tel:${p.phone.replace(/\s/g, '')}`}>Call now</a>
      <a className="btn-outline wide" href={osm} target="_blank" rel="noopener noreferrer">Open in map</a>
    </section>
  );
}
