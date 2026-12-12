import { FESTIVE_OFFER_IMAGE, SEASONAL_OFFERS } from '../data/travelData';

export default function OffersSection({ onSelectOffer }) {
  return (
    <section id="offers" className="py-16 lg:py-24 max-w-[1280px] mx-auto px-4 md:px-6">
      <div className="max-w-2xl flex flex-col gap-2 mb-10">
        <span className="font-label text-label-md text-gold-text uppercase">
          Seasonal Departures
        </span>
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
          Special Offers and Seasonal Holidays
        </h2>
      </div>

      {/* Hero Seasonal Banner: Festive Dubai Packages */}
      <div className="relative rounded-md overflow-hidden bg-deep-midnight-blue mb-6 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="self-start px-3 py-1 rounded-full bg-champagne-gold text-deep-midnight-blue font-label text-label-md">
              Featured Seasonal Offer
            </span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
              Festive Dubai Packages
            </h3>
            <p className="font-body text-body-lg text-soft-sky-blue max-w-prose">
              Celebrate the festive season in Dubai with complimentary Miracle Garden passes, 5-star Downtown stay, and priority UAE visa processing from Kathmandu.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#planner"
              onClick={() =>
                onSelectOffer('Dubai, UAE', 'Interested in the Festive Dubai Package (Save NPR 12,000 per couple).')
              }
              className="inline-flex items-center justify-center gap-2 bg-champagne-gold text-deep-midnight-blue px-6 py-3 rounded font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change"
            >
              <span>Claim Festive Offer</span>
            </a>
            <span className="font-title text-title-md text-champagne-gold tabular-nums">
              Save NPR 12,000 per couple
            </span>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[240px] relative">
          <img
            src={FESTIVE_OFFER_IMAGE}
            alt="Luxury Dubai desert terrace with warm lanterns at twilight"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 4 Seasonal Offer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {SEASONAL_OFFERS.map((offer) => (
          <div
            key={offer.title}
            className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 hover:border-champagne-gold transition-colors duration-state-change"
          >
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-gold-text">{offer.period}</span>
              <h3 className="font-title text-title-md text-light-primary">{offer.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {offer.description}
              </p>
            </div>
            <a
              href="#planner"
              onClick={() => onSelectOffer(offer.presetCountry, `Enquiry for ${offer.title} (${offer.period}).`)}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-gold-text transition-colors duration-state-change"
            >
              <span>Enquire Now</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
