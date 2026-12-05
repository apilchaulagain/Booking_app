import HeroMap from '@/components/HeroMap';
import OffersGrid from '@/components/OfferGrid';
import CategoryBrowse from '@/components/CategoryBrowse';
import SearchBar from '@/components/SearchBar';

export default function Home() {
  return (
    <>
      <HeroMap />
      <SearchBar />
      <section className="section">
        <div className="section-head"><h2 className="hl">Offers</h2><p className="muted">Deals from places close to where you are</p></div>
        <OffersGrid />
      </section>
      <section className="section">
        <div className="section-head"><h2>Browse by category</h2><p className="muted">Showing places near you</p></div>
        <CategoryBrowse />
      </section>
      <section className="section">
        <div className="section-head"><h2>How Ugo works</h2></div>
        <ol className="steps">
          <li><h3>Share your location</h3><p>Ugo finds where you are, or you can use the demo spot.</p></li>
          <li><h3>Pick how you're travelling</h3><p>Walk, cycle or drive. Every place shows its own travel time.</p></li>
          <li><h3>Book or get in touch</h3><p>Book a hotel online, or call and message restaurants and attractions directly.</p></li>
        </ol>
      </section>
    </>
  );
}
