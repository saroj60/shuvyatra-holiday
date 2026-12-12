import { useState } from 'react';
import { PACKAGES as DEFAULT_PACKAGES } from '../data/travelData';
import Reveal from './Reveal';

const FILTER_OPTIONS = [
  'all',
  'Singapore',
  'Dubai',
  'Bali',
  'Thailand',
  'Japan',
  'Switzerland',
];

export default function PackagesPage({
  packages = DEFAULT_PACKAGES,
  activeDestination,
  onFilterChange,
  onBackHome,
  onViewItinerary,
  onEnquirePackage,
}) {
  const [query, setQuery] = useState('');

  const filteredPackages = packages.filter((pkg) => {
    const matchesDest =
      activeDestination === 'all' || pkg.destination === activeDestination;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.locationLabel.toLowerCase().includes(q) ||
      pkg.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesDest && matchesQuery;
  });

  return (
    <div className="flex-1">
      {/* Packages Hero Banner */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src="/images/thailand.jpg"
          alt="Turquoise lagoon and tropical islands"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-midnight-blue/95 via-deep-midnight-blue/85 to-deep-midnight-blue/70" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 font-label text-label-lg text-champagne-gold hover:text-light-secondary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Home</span>
            </button>
            <span className="font-label text-label-md text-soft-sky-blue/85">
              All-In NPR Pricing • Visa &amp; Flight Support Included
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/90 border border-champagne-gold/50">
                <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                  luggage
                </span>
                <span className="font-label text-label-md text-champagne-gold">
                  Handcrafted International Itineraries
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
                International Holiday Packages
              </h1>
              <p className="font-body text-body-lg text-soft-sky-blue max-w-2xl text-pretty">
                Compare curated multi-day holiday packages departing from Nepal with return airfare, vetted 4-star &amp; 5-star hotels, private airport transfers, and embassy visa support.
              </p>
            </div>

            {/* 3-Image Packages Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/singapore.jpg"
                  alt="Singapore Marina Bay"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Singapore
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/thailand.jpg"
                  alt="Phi Phi Islands Thailand"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Thailand
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-32 sm:h-36 col-span-2 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/vietnam.jpg"
                  alt="Ha Long Bay Vietnam"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Vietnam &amp; Southeast Asia
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Pills + Search + Packages Grid */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter packages by destination"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeDestination === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onFilterChange(option)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    isActive
                      ? 'bg-deep-midnight-blue text-champagne-gold border border-deep-midnight-blue'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  {option === 'all' ? 'All Packages' : option}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search packages or highlights..."
              aria-label="Search holiday packages"
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low pl-9 pr-3 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-[40px] text-gold-text" aria-hidden="true">
              travel_explore
            </span>
            <div className="max-w-md flex flex-col gap-1">
              <h2 className="font-title text-title-lg text-light-primary">
                No Matching Packages Found
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Try clearing your filter or request a custom itinerary tailored to your exact dates and budget in NPR.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onFilterChange('all');
                  setQuery('');
                }}
                className="border border-light-primary text-light-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-soft-sky-blue transition-colors"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onEnquirePackage(activeDestination === 'all' ? 'Custom Holiday' : activeDestination)}
                className="bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={(idx % 3) * 80} className="h-full">
                <article
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full hover:border-champagne-gold hover:shadow-md hover:-translate-y-1 transition-all duration-card-hover"
                >
                <div
                  onClick={() => onViewItinerary(pkg)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onViewItinerary(pkg);
                  }}
                  className="cursor-pointer"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-deep-midnight-blue text-champagne-gold font-label text-label-md">
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-md text-gold-text">
                        {pkg.locationLabel}
                      </span>
                      <h2 className="font-title text-title-lg text-light-primary hover:text-[#0A8FD3] transition-colors">
                        {pkg.title}
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {['Flights', 'Visa Support', 'Hotel', 'Transfers'].map((svc) => (
                        <span
                          key={svc}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-success/10 text-success font-label text-label-sm"
                        >
                          <span
                            className="material-symbols-outlined text-[13px] icon-filled"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>{svc}</span>
                        </span>
                      ))}
                    </div>
                    <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className="material-symbols-outlined text-[16px] text-success icon-filled shrink-0"
                            aria-hidden="true"
                          >
                            check_circle
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 flex items-baseline justify-between border-t border-light-outline-variant">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        Starting from
                      </span>
                      <span className="font-title text-headline-sm text-[#0A8FD3] tabular-nums">
                        {pkg.price}
                      </span>
                    </div>
                  </div>
                </div>
                <footer className="px-6 py-4 bg-light-surface-container border-t border-light-outline-variant flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onViewItinerary(pkg)}
                    className="flex-1 inline-flex items-center justify-center border border-light-primary text-light-primary px-4 py-2.5 rounded font-label text-label-lg hover:bg-soft-sky-blue transition-colors duration-state-change"
                  >
                    <span>View Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnquirePackage(pkg.title)}
                    className="flex-1 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-4 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    <span>Enquire Now</span>
                  </button>
                </footer>
              </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
