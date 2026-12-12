import { useState } from 'react';
import {
  DESTINATIONS as DEFAULT_DESTINATIONS,
  PACKAGES as DEFAULT_PACKAGES,
} from '../data/travelData';
import Reveal from './Reveal';

const DESTINATION_META = {
  singapore: {
    region: 'Southeast Asia',
    bestTime: 'Feb – Oct',
    visaType: 'Singapore e-Visa (3–5 days)',
    flightTime: '4h 45m direct from KTM',
  },
  switzerland: {
    region: 'Europe & Oceania',
    bestTime: 'Apr – Oct & Dec – Feb',
    visaType: 'Schengen VFS Visa',
    flightTime: '1-stop via Doha / Dubai',
  },
  thailand: {
    region: 'Southeast Asia',
    bestTime: 'Nov – Apr',
    visaType: 'Thailand Tourist Visa / e-Visa',
    flightTime: '3h 30m direct from KTM',
  },
  dubai: {
    region: 'Middle East',
    bestTime: 'Oct – Apr',
    visaType: 'UAE 30-Day Tourist e-Visa',
    flightTime: '4h 50m direct from KTM',
  },
  malaysia: {
    region: 'Southeast Asia',
    bestTime: 'Dec – Sep',
    visaType: 'Malaysia e-Visa',
    flightTime: '4h 40m direct from KTM',
  },
  bali: {
    region: 'Southeast Asia',
    bestTime: 'Apr – Oct',
    visaType: 'Indonesia e-VOA / Tourist Visa',
    flightTime: '1-stop via KUL / SIN',
  },
  vietnam: {
    region: 'Southeast Asia',
    bestTime: 'Oct – Apr',
    visaType: 'Vietnam e-Visa',
    flightTime: '1-stop via BKK / KUL',
  },
  japan: {
    region: 'East Asia',
    bestTime: 'Mar – May & Oct – Nov',
    visaType: 'Japan Embassy Visa',
    flightTime: '1-stop / direct charter',
  },
  'south-korea': {
    region: 'East Asia',
    bestTime: 'Mar – May & Sep – Nov',
    visaType: 'South Korea Embassy Visa',
    flightTime: '6h 30m direct from KTM',
  },
  australia: {
    region: 'Europe & Oceania',
    bestTime: 'Sep – Apr',
    visaType: 'Australia Subclass 600 e-Visa',
    flightTime: '1-stop via SIN / KUL',
  },
};

const REGIONS = [
  'All Destinations',
  'Southeast Asia',
  'Middle East',
  'East Asia',
  'Europe & Oceania',
];

export default function DestinationsPage({
  destinations = DEFAULT_DESTINATIONS,
  packages = DEFAULT_PACKAGES,
  onBackHome,
  onExploreDestinationPackages,
  onEnquireDestination,
}) {
  const [selectedRegion, setSelectedRegion] = useState('All Destinations');

  const enrichedDestinations = destinations.map((dest) => {
    const meta = DESTINATION_META[dest.id] || {
      region: 'International',
      bestTime: 'Year-round',
      visaType: 'Visa Assistance Included',
      flightTime: 'Departing Kathmandu',
    };
    const matchingPackages = packages.filter((pkg) => pkg.destination === dest.filterKey);
    return {
      ...dest,
      ...meta,
      matchingPackages,
    };
  });

  const visibleDestinations =
    selectedRegion === 'All Destinations'
      ? enrichedDestinations
      : enrichedDestinations.filter((d) => d.region === selectedRegion);

  return (
    <div className="flex-1">
      {/* Destinations Hero Banner */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src="/images/switzerland.jpg"
          alt="Scenic Swiss Alps mountain panorama"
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
              Departing Kathmandu, Pokhara &amp; Bhairahawa
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/90 border border-champagne-gold/50">
                <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                  public
                </span>
                <span className="font-label text-label-md text-champagne-gold">
                  Seashell International Network
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
                Explore International Destinations
              </h1>
              <p className="font-body text-body-lg text-soft-sky-blue max-w-2xl text-pretty">
                Browse all 10 flagship destinations with flight times from Nepal, visa requirements, best travel seasons, and ready-to-book holiday packages.
              </p>
            </div>

            {/* 3-Image Destinations Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/dubai.jpg"
                  alt="Dubai skyline"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Dubai, UAE
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/japan.jpg"
                  alt="Kyoto Japan"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Japan
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-32 sm:h-36 col-span-2 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/switzerland.jpg"
                  alt="Swiss Alps"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Switzerland &amp; Europe
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Region Filters + Destination Cards */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter destinations by region">
            {REGIONS.map((region) => {
              const isActive = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    isActive
                      ? 'bg-deep-midnight-blue text-champagne-gold border border-deep-midnight-blue'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Showing {visibleDestinations.length} destination{visibleDestinations.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleDestinations.map((dest, idx) => {
            const startingPrice = dest.matchingPackages[0]?.price;
            return (
              <Reveal key={dest.id} delay={(idx % 3) * 80} className="h-full">
                <article
                  className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between hover:border-champagne-gold hover:shadow-md hover:-translate-y-1 transition-all duration-card-hover"
                >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-deep-midnight-blue/90 text-champagne-gold font-label text-label-md">
                      {dest.region}
                    </span>
                    {startingPrice && (
                      <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-light-surface-container-low/95 text-light-primary font-label text-label-md tabular-nums shadow-sm">
                        From {startingPrice}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <h2 className="font-headline text-headline-sm text-light-primary">
                        {dest.name}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {dest.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px] text-gold-text shrink-0" aria-hidden="true">
                          flight_takeoff
                        </span>
                        <span>{dest.flightTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px] text-gold-text shrink-0" aria-hidden="true">
                          fact_check
                        </span>
                        <span>{dest.visaType}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[16px] text-gold-text shrink-0" aria-hidden="true">
                          calendar_month
                        </span>
                        <span>Best season: {dest.bestTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <footer className="px-6 py-4 bg-light-surface-container border-t border-light-outline-variant flex items-center gap-3">
                  {dest.matchingPackages.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => onExploreDestinationPackages(dest.filterKey)}
                      className="flex-1 inline-flex items-center justify-center border border-light-primary text-light-primary px-4 py-2.5 rounded font-label text-label-lg hover:bg-soft-sky-blue transition-colors duration-state-change"
                    >
                      <span>View Packages ({dest.matchingPackages.length})</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireDestination(
                        dest.name,
                        `Interested in a custom ${dest.name} holiday package (${dest.visaType}).`
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-4 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                  >
                    <span>Plan {dest.name} Trip</span>
                  </button>
                </footer>
              </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
