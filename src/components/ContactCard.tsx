import { hoursText } from '@/lib/geo';
import { Place } from '@/lib/types';

export default function ContactCard({ place: p }: { place: Place }) {
  const map = p.mapsUrl || `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=18/${p.lat}/${p.lng}`;
  const tel = p.phone ? `tel:${p.phone.replace(/[^\d+]/g, '')}` : '';
  const hours = hoursText(p);
  const none = !p.phone && !p.email && !p.website;
  return (
    <section className="panel contact" aria-labelledby="contact-h">
      <h3 id="contact-h">Contact {p.name}</h3>
      <p className="muted">Reservations are made directly with this place.</p>
      <dl>
        {p.phone && <div><dt>Phone</dt><dd><a href={tel}>{p.phone}</a></dd></div>}
        {p.email && <div><dt>Email</dt><dd><a href={`mailto:${p.email}`}>{p.email}</a></dd></div>}
        {p.website && <div><dt>Website</dt><dd><a href={p.website} target="_blank" rel="noopener noreferrer">{p.website.replace(/^https?:\/\//, '')}</a></dd></div>}
        {hours && <div><dt>Hours</dt><dd>{hours}</dd></div>}
      </dl>
      {none && <p className="muted">No contact details are listed for this place yet. Try the map link below.</p>}
      {p.phone && <a className="btn-coral wide" href={tel}>Call now</a>}
      <a className="btn-outline wide" href={map} target="_blank" rel="noopener noreferrer">{p.mapsUrl ? 'Open in Google Maps' : 'Open in map'}</a>
    </section>
  );
}
