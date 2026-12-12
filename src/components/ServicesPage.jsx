import { useState } from 'react';
import ServiceLogo from './ServiceLogo';
import Reveal from './Reveal';

const ALL_SERVICES = [
  {
    id: 'flights',
    category: 'Flights & Ticketing',
    icon: 'flight_takeoff',
    badge: 'Global Airfares',
    title: 'International & Domestic Flight Ticketing',
    description:
      'Competitive airfares departing Kathmandu (TIA), Pokhara, and Bhairahawa with flexible routing, seat preferences, and 24/7 rebooking assistance.',
    features: [
      'Direct & one-stop connections across Asia, Middle East, Europe & Australia',
      'Special student, family, and corporate group fare blocks',
      'Transparent NPR ticketing with baggage & transit rule briefing',
      '24/7 flight rescheduling, cancellation & seat-upgrade support',
    ],
    ctaLabel: 'Request Flight Quote',
    presetCountry: 'International Flight Ticketing',
    presetPreference: 'Looking for flight ticket quotes, preferred airlines, and baggage details.',
  },
  {
    id: 'visa',
    category: 'Visa Assistance',
    icon: 'fact_check',
    badge: 'Embassy & VFS Desk',
    title: 'Visa Assistance & Documentation',
    description:
      'End-to-end tourist, family, and business visa preparation for Nepali passport holders with thorough checklist audits and VFS appointment scheduling.',
    features: [
      'Schengen, Japan, Australia, UK, USA & Canada file preparation',
      'Fast e-Visa processing for UAE (Dubai), Singapore, Thailand & Vietnam',
      'Bank balance, tax clearance, sponsorship & cover-letter guidance',
      'Confirmed flight & hotel itineraries for embassy submission',
    ],
    ctaLabel: 'Start Visa Consultation',
    presetCountry: 'Visa Assistance',
    presetPreference: 'Need visa checklist review and embassy/VFS appointment assistance.',
  },
  {
    id: 'holidays',
    category: 'Holiday Packages',
    icon: 'luggage',
    badge: 'All-Inclusive',
    title: 'Curated International Holiday Packages',
    description:
      'Thoughtfully paced international itineraries combining return flights, vetted 4-star and 5-star hotels, private airport transfers, and guided sightseeing.',
    features: [
      'Popular routes: Singapore, Dubai, Bali, Thailand, Vietnam, Japan & Europe',
      'Clear all-in NPR pricing with zero hidden surcharges',
      'Handpicked central hotels with daily breakfast included',
      'Customizable day-by-day sightseeing and leisure time',
    ],
    ctaLabel: 'View Tour Packages',
    actionType: 'packages',
  },
  {
    id: 'honeymoon',
    category: 'Holiday Packages',
    icon: 'favorite',
    badge: 'Couples Exclusive',
    title: 'Honeymoon & Luxury Escapes',
    description:
      'Romantic getaways designed for newlyweds and anniversaries, featuring private pool villas, candlelit dining, and seamless private chauffeur transfers.',
    features: [
      'Ubud private pool villas, Krabi beachfront resorts & Swiss alpine stays',
      'Complimentary honeymoon room decor, cake & spa sessions',
      'Business-class flight upgrades and VIP airport lounge access',
      'Private island-hopping speedboats and sunset cruises',
    ],
    ctaLabel: 'Plan a Honeymoon',
    presetCountry: 'Bali / Thailand / Switzerland',
    presetPreference: 'Planning a romantic honeymoon package with private transfers and villa stay.',
  },
  {
    id: 'groups',
    category: 'Corporate & Groups',
    icon: 'groups',
    badge: 'Fixed Departures',
    title: 'Group Departures & Family Tours',
    description:
      'Fixed-date group holidays from Kathmandu accompanied by an experienced Nepali tour manager, plus multi-generation family itineraries.',
    features: [
      'Dashain, Tihar, New Year & school vacation group departures',
      'Experienced Nepali tour leader throughout the journey',
      'Adjoining family rooms, kid-friendly attractions & meal options',
      'Hassle-free group check-in and on-ground coordination',
    ],
    ctaLabel: 'Enquire Group Tour',
    presetCountry: 'Group / Family Tour',
    presetPreference: 'Interested in upcoming fixed-date group departures or a family holiday.',
  },
  {
    id: 'corporate',
    category: 'Corporate & Groups',
    icon: 'business_center',
    badge: 'MICE & Protection',
    title: 'Corporate MICE, Student Tours & Travel Insurance',
    description:
      'Complete logistics for corporate incentive retreats, university educational tours, airport transfers, and international travel medical insurance.',
    features: [
      'Executive MICE conferences, dealer incentives & team retreats',
      'Supervised student immersion tours to Singapore, Japan & Korea',
      'Schengen-compliant & worldwide travel medical insurance policies',
      'International hotel-only bookings, forex guidance & SIM support',
    ],
    ctaLabel: 'Request Corporate / Insurance Quote',
    presetCountry: 'Corporate / Travel Insurance',
    presetPreference: 'Need a quote for corporate travel, student tour, or travel insurance.',
  },
];

const CATEGORIES = [
  'All Services',
  'Flights & Ticketing',
  'Visa Assistance',
  'Holiday Packages',
  'Corporate & Groups',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation & NPR Quote',
    detail: 'Share your destination and dates via WhatsApp, phone, or our Kumaripati office for a transparent NPR quote.',
  },
  {
    step: '02',
    title: 'Visa & Document Audit',
    detail: 'Our specialists verify your bank, tax, and travel documents and handle VFS or e-visa filing.',
  },
  {
    step: '03',
    title: 'Flights & Hotel Confirmation',
    detail: 'We lock in your preferred airline seats, central 4★/5★ hotels, and private airport transfers.',
  },
  {
    step: '04',
    title: '24/7 Trip Concierge',
    detail: 'Travel with peace of mind backed by our round-the-clock WhatsApp support from departure to return.',
  },
];

export default function ServicesPage({
  onBackHome,
  onRequestService,
  onExplorePackages,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All Services');

  const visibleServices =
    selectedCategory === 'All Services'
      ? ALL_SERVICES
      : ALL_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="flex-1">
      {/* Services Hero Banner */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src="/images/story-passport.jpg"
          alt="International flight above clouds at sunrise"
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
              Kumaripati-19, Lalitpur • 01-5401641
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/90 border border-champagne-gold/50">
                <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                  explore
                </span>
                <span className="font-label text-label-md text-champagne-gold">
                  Seashell Tours &amp; Travels Pvt. Ltd.
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
                Complete Travel Services Under One Roof
              </h1>
              <p className="font-body text-body-lg text-soft-sky-blue max-w-2xl text-pretty">
                Whether you need international flight tickets, dependable embassy visa assistance, a honeymoon villa, or a corporate group departure from Nepal — our specialists handle every detail.
              </p>
            </div>

            {/* 3-Image Core Services Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/story-passport.jpg"
                  alt="International flight ticketing"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Flights
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/singapore.jpg"
                  alt="Visa assistance and international travel"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Visa Assistance
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-32 sm:h-36 col-span-2 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/bali.jpg"
                  alt="Curated international holiday packages"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Curated Holiday Packages
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Full Services Grid */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter services">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    isActive
                      ? 'bg-deep-midnight-blue text-champagne-gold border border-deep-midnight-blue'
                      : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Showing {visibleServices.length} service{visibleServices.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleServices.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 3) * 80} className="h-full">
              <article
                className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 md:p-7 flex flex-col justify-between gap-6 hover:border-champagne-gold hover:shadow-md hover:-translate-y-1 transition-all duration-card-hover"
              >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <ServiceLogo type={service.id} />
                  <span className="px-3 py-1 rounded-full bg-light-secondary-container text-gold-text font-label text-label-md">
                    {service.badge}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="font-headline text-headline-sm text-light-primary">
                    {service.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                  {service.features.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="material-symbols-outlined text-[16px] text-gold-text shrink-0 mt-0.5"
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
                <button
                  type="button"
                  onClick={onExplorePackages}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-3 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[18px] text-champagne-gold" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onRequestService(service.presetCountry, service.presetPreference)
                  }
                  className="inline-flex items-center justify-center gap-2 border border-light-primary text-light-primary px-5 py-3 rounded font-label text-label-lg hover:bg-soft-sky-blue transition-colors duration-state-change"
                >
                  <span>{service.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              )}
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How We Work Process */}
      <section className="py-14 lg:py-20 bg-light-surface-container-high border-t border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className="max-w-2xl flex flex-col gap-2 mb-10">
            <span className="font-label text-label-md text-gold-text uppercase">
              Simple 4-Step Process
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
              How We Plan Your Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 80} className="h-full">
                <div
                  className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 hover:border-champagne-gold hover:-translate-y-1 transition-all duration-card-hover"
                >
                <span className="font-mono text-title-lg text-gold-text font-semibold">
                  {item.step}
                </span>
                <h3 className="font-title text-title-md text-light-primary">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.detail}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Consultation CTA Banner */}
      <section className="py-14 lg:py-16 bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <Reveal>
            <div className="bg-deep-midnight-blue text-light-on-primary rounded-md p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-md text-champagne-gold uppercase">
                Speak With a Travel Specialist
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
                Ready to Book Your Flight, Visa, or Holiday?
              </h2>
              <p className="font-body text-body-md text-soft-sky-blue">
                Visit us at Kumaripati-19, Lalitpur or message us on WhatsApp for fast quotes in NPR.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://wa.me/9779714584128"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-champagne-gold text-deep-midnight-blue px-6 py-3 rounded font-label text-label-lg hover:bg-light-secondary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp +977 9714584128</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onRequestService('', 'General travel service enquiry from Services page.')
                }
                className="inline-flex items-center gap-2 border border-light-on-primary/50 text-light-on-primary px-6 py-3 rounded font-label text-label-lg hover:bg-light-on-primary/10 transition-colors"
              >
                <span>Open Holiday Planner</span>
              </button>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
