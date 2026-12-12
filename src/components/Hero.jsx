import { useState } from 'react';
import { HERO_IMAGE } from '../data/travelData';

export default function Hero({
  heroTitle = 'Your Next Adventure Begins Here',
  onSearchPackages,
  onOpenServices,
  onOpenPackages,
}) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchPackages(query.trim());
  };

  return (
    <section className="relative bg-deep-midnight-blue overflow-hidden">
      <div className="relative min-h-[500px] lg:min-h-[min(calc(100vh-108px),640px)] flex items-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={HERO_IMAGE}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 md:px-6 pt-8 pb-20 md:pt-10 md:pb-24">
          <div className="max-w-2xl flex flex-col gap-4 md:gap-5">
            <div className="animate-hero-1 inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-deep-midnight-blue/80 border border-champagne-gold/60">
              <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                flight_takeoff
              </span>
              <span className="font-label text-label-md text-champagne-gold">
                Seashell Tours &amp; Travels • Flights • Visa Assistance • Holiday Packages
              </span>
            </div>

            <h1 className="animate-hero-2 font-display text-display-lg-mobile md:text-display-md lg:text-[52px] lg:leading-[58px] text-gradient-hero text-balance drop-shadow-[0_3px_12px_rgba(7,53,102,0.85)]">
              {heroTitle}
            </h1>

            <p className="animate-hero-3 font-body text-body-lg text-white max-w-prose text-pretty drop-shadow-[0_2px_8px_rgba(7,53,102,0.85)]">
              Discover extraordinary <span className="text-champagne-gold font-semibold">international holidays</span> with thoughtfully designed <span className="text-[#7DD3FC] font-semibold">flights, visa assistance &amp; tour packages</span> from Nepal.
            </p>

            <div className="animate-hero-4 flex flex-wrap items-center gap-3 md:gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenPackages}
                className="inline-flex items-center justify-center gap-2 bg-champagne-gold text-deep-midnight-blue px-5 py-3 rounded font-label transition-colors duration-state-change hover:bg-light-secondary-container"
              >
                <span className="font-label text-label-lg">Explore International Packages</span>
              </button>
              <button
                type="button"
                onClick={onOpenServices}
                className="inline-flex items-center justify-center gap-2 bg-deep-midnight-blue/60 text-champagne-gold border border-champagne-gold/70 px-5 py-3 rounded font-label transition-colors duration-state-change hover:bg-champagne-gold/15"
              >
                <span className="font-label text-label-lg">Our Services</span>
              </button>
              <a
                href="#planner"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-light-on-primary border border-light-on-primary/60 px-5 py-3 rounded font-label transition-colors duration-state-change hover:bg-light-on-primary/10"
              >
                <span className="font-label text-label-lg">Custom Tour</span>
              </a>
            </div>

            {/* Compact Package Search Bar inside Hero */}
            <form
              onSubmit={handleSubmit}
              className="animate-hero-panel max-w-lg w-full bg-light-surface-container-low/95 backdrop-blur-sm border border-champagne-gold/40 rounded-full p-1.5 pl-4 shadow-lg flex items-center gap-2 mt-1"
            >
              <span
                className="material-symbols-outlined text-[19px] text-gold-text shrink-0"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search packages or destinations..."
                aria-label="Search holiday packages"
                className="flex-1 min-w-0 border-0 bg-transparent px-1 py-1.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    onSearchPackages('');
                  }}
                  aria-label="Clear search"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-soft-sky-blue transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 bg-light-primary text-light-on-primary px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change hover:bg-light-primary-container shrink-0"
              >
                <span>Search</span>
              </button>
            </form>
          </div>
        </div>

        {/* Animated Ocean Wave Transition Divider */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="w-[200%] h-14 md:h-20 animate-wave-slow block"
          >
            <path
              d="M0,45 C180,90 360,0 540,45 C720,90 900,0 1080,45 C1260,90 1350,22 1440,45 L1440,90 L0,90 Z"
              fill="#0A8FD3"
              fillOpacity="0.35"
            />
          </svg>
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="w-[200%] h-12 md:h-16 -mt-12 md:-mt-16 animate-wave-fast block"
          >
            <path
              d="M0,52 C200,8 400,88 600,48 C800,8 1000,88 1200,48 C1320,24 1380,44 1440,52 L1440,90 L0,90 Z"
              fill="#E3F2FA"
              fillOpacity="0.65"
            />
          </svg>
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="w-full h-8 md:h-12 -mt-8 md:-mt-12 relative z-10 block"
          >
            <path
              d="M0,32 C320,72 640,0 960,36 C1180,60 1330,20 1440,32 L1440,70 L0,70 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
