import { Photo } from '@/lib/types';

interface Props { photos?: Photo[]; source: 'demo' | 'google'; name: string; mapsUrl?: string }
export default function Gallery({ photos, source, name, mapsUrl }: Props) {
  const g = source === 'google';
  return (
    <section className="gallery" aria-labelledby="gal-h">
      <h2 id="gal-h">{g ? 'Photos from Google Maps' : 'Photos'}</h2>
      {!photos?.length && <p className="muted">{g ? 'No photos are available for this place on Google Maps.' : 'No photos yet.'}</p>}
      <div className="gal-grid">
        {photos?.map((ph, i) => (
          <figure key={i}>
            <img src={ph.src} alt={`${name}, photo ${i + 1}`} loading="lazy" />
            {ph.attributions.length > 0 && (
              <figcaption>Photo: {ph.attributions.map((a, j) => <span key={j}>{j > 0 && ', '}<a href={a.uri} target="_blank" rel="noopener noreferrer">{a.name}</a></span>)}</figcaption>
            )}
          </figure>
        ))}
      </div>
      <p className="muted small gal-note">
        {g ? <>Photos and ratings from Google Maps. {mapsUrl && <a className="link" href={mapsUrl} target="_blank" rel="noopener noreferrer">View on Google Maps</a>}</>
          : 'Sample photos. Set GOOGLE_MAPS_API_KEY to show real photos from Google Maps.'}
      </p>
    </section>
  );
}
