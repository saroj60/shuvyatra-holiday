import ServiceLogo from './ServiceLogo';
import Reveal from './Reveal';

const CORE_SERVICES = [
  {
    id: 'flights',
    icon: 'flight_takeoff',
    badge: 'Global Ticketing',
    title: 'International & Domestic Flights',
    description:
      'Best-value fares departing Kathmandu, Pokhara, and Bhairahawa with flexible routing, seat selection, and 24/7 rebooking support.',
    highlights: [
      'Direct & connecting international airlines',
      'Corporate & family group fare blocks',
      'Instant ticket issuance & date-change help',
    ],
    ctaLabel: 'Request Flight Quote',
    actionType: 'planner',
    presetCountry: 'Flight Ticketing',
    presetPreference: 'Looking for international flight ticket pricing and best available routes.',
  },
  {
    id: 'visa',
    icon: 'fact_check',
    badge: 'Embassy & VFS Support',
    title: 'Visa Assistance & Documentation',
    description:
      'Dependable visa file preparation, VFS appointment scheduling, and cover-letter guidance tailored for Nepali passport holders.',
    highlights: [
      'Schengen, Japan, Australia & UK filing',
      'Instant UAE, Singapore & Thailand e-visas',
      'Complete bank & tax document checklist review',
    ],
    ctaLabel: 'Get Visa Assistance',
    actionType: 'planner',
    presetCountry: 'Visa Assistance',
    presetPreference: 'Need visa documentation checklist and appointment assistance.',
  },
  {
    id: 'holidays',
    icon: 'luggage',
    badge: 'All-Inclusive Escapes',
    title: 'Curated Holiday Packages',
    description:
      'Handcrafted international vacations, honeymoons, and group tours with vetted 4-star & 5-star stays, transfers, and transparent NPR pricing.',
    highlights: [
      'Honeymoon villas & family-friendly resorts',
      'Fixed-date Kathmandu group departures',
      'Private airport transfers & guided tours',
    ],
    ctaLabel: 'Explore Packages',
    actionType: 'packages',
  },
];

export default function ServicesSection({ onRequestService, onExplorePackages }) {
  return (
    <section id="services" className="py-16 lg:py-20 bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-md text-gold-text uppercase">
              Our Core Services
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
              Everything You Need for Seamless Travel
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              From flight reservations and embassy visa support to complete international holiday packages — managed under one roof in Kathmandu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CORE_SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 90} className="h-full">
              <article
                className="h-full bg-light-surface border border-light-outline-variant rounded-md p-6 md:p-7 flex flex-col justify-between gap-6 hover:border-champagne-gold hover:shadow-md hover:-translate-y-1 transition-all duration-card-hover"
              >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <ServiceLogo type={service.id} />
                  <span className="px-3 py-1 rounded-full bg-light-secondary-container text-gold-text font-label text-label-md">
                    {service.badge}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-[16px] text-gold-text shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {service.actionType === 'packages' ? (
                <a
                  href="#packages"
                  onClick={onExplorePackages}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-3 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[18px] text-champagne-gold" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              ) : (
                <a
                  href="#planner"
                  onClick={() =>
                    onRequestService(service.presetCountry, service.presetPreference)
                  }
                  className="inline-flex items-center justify-center gap-2 border border-light-primary text-light-primary px-5 py-3 rounded font-label text-label-lg hover:bg-soft-sky-blue transition-colors duration-state-change"
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              )}
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
