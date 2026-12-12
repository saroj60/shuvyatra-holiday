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

export default function PackagesSection({
  packages = DEFAULT_PACKAGES,
  activeDestination,
  searchQuery = '',
  searchSummary,
  onFilterChange,
  onViewItinerary,
  onEnquirePackage,
  onViewAllPackages,
}) {
  const q = searchQuery.trim().toLowerCase();
  const filteredPackages = packages.filter((pkg) => {
    const matchesDest =
      activeDestination === 'all' || pkg.destination === activeDestination;
    const matchesQuery =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.destination.toLowerCase().includes(q) ||
      pkg.locationLabel.toLowerCase().includes(q) ||
      pkg.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesDest && matchesQuery;
  });

  return (
    <section id="packages" className="py-16 lg:py-24 bg-light-surface-container">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-md text-gold-text uppercase">
              Handcrafted Itineraries
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
              Featured International Tour Packages
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {searchSummary ||
                (activeDestination === 'all'
                  ? 'All-inclusive holiday departures from Kathmandu with flights, curated hotels, airport transfers, and visa support.'
                  : `Showing ${filteredPackages.length} curated package(s) for ${activeDestination} departing from Kathmandu.`)}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            {onViewAllPackages && (
              <button
                type="button"
                onClick={onViewAllPackages}
                className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-gold-text transition-colors duration-state-change"
              >
                <span>Open Packages Page</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            )}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter packages by destination">
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeDestination === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onFilterChange(option)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change ${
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
          </div>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-8 text-center flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-[36px] text-gold-text" aria-hidden="true">
              travel_explore
            </span>
            <div className="max-w-md flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-light-primary">
                Custom {activeDestination} Packages Available
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We craft bespoke {activeDestination} departures from Kathmandu year-round. Request a custom NPR quote or view all featured packages.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onFilterChange('all')}
                className="border border-light-primary text-light-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-soft-sky-blue transition-colors"
              >
                Show All Packages
              </button>
              <a
                href="#planner"
                onClick={() => onEnquirePackage(activeDestination)}
                className="bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Request {activeDestination} Quote
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={(idx % 3) * 80} className="h-full">
                <article
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full transition-all duration-card-hover hover:shadow-md hover:-translate-y-1 hover:border-champagne-gold"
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
                      <h3 className="font-title text-title-lg text-light-primary hover:text-[#0A8FD3] transition-colors">
                        {pkg.title}
                      </h3>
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
                  <a
                    href="#planner"
                    onClick={() => onEnquirePackage(pkg.title)}
                    className="flex-1 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-4 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    <span>Enquire Now</span>
                  </a>
                </footer>
              </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
