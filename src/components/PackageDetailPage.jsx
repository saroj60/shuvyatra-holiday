import { useState } from 'react';
import Reveal from './Reveal';

const DEFAULT_EXCLUSIONS = [
  'Personal expenses, laundry, minibar & telephone calls',
  'Optional adventure activities or extra excursions not listed',
  'Travel medical insurance (available on request)',
  'Excess baggage charges beyond airline allowance',
];

const DEFAULT_INCLUSIONS = [
  'Return international airfare from Kathmandu (TIA) with airport taxes',
  'Handpicked 4-star / 5-star hotel accommodation with daily breakfast',
  'Private airport transfers & air-conditioned sightseeing transport',
  'Complete visa documentation & embassy / e-Visa filing assistance',
  'All flagship attraction entry tickets mentioned in the itinerary',
  '24/7 WhatsApp concierge support from SeaShell Tours & Travels',
];

export default function PackageDetailPage({
  pkg,
  onBackPackages,
  onAddEnquiry,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!pkg) return null;

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (onAddEnquiry) {
      onAddEnquiry({
        source: 'Package Detail',
        subject: `${pkg.title} • ${name}`,
        details: `${travelers} Traveler(s) • Travel Date: ${travelDate}${
          phone ? ` • Phone: ${phone}` : ''
        }`,
      });
    }
    setSubmitted(true);
  };

  const galleryImages =
    pkg.gallery && pkg.gallery.length
      ? pkg.gallery
      : [pkg.image, '/images/story-passport.jpg', '/images/festive-dubai.jpg'];

  const inclusionsList =
    pkg.inclusions && pkg.inclusions.length ? pkg.inclusions : DEFAULT_INCLUSIONS;

  const exclusionsList =
    pkg.exclusions && pkg.exclusions.length ? pkg.exclusions : DEFAULT_EXCLUSIONS;

  const tripInfoCards = [
    { icon: 'schedule', label: 'Duration', value: pkg.duration },
    { icon: 'flight_takeoff', label: 'Departure', value: pkg.tripInfo?.departure || 'Kathmandu (TIA)' },
    { icon: 'hotel', label: 'Accommodation', value: pkg.tripInfo?.accommodation || '4★ / 5★ Central Hotels' },
    { icon: 'directions_car', label: 'Transport', value: pkg.tripInfo?.transport || 'Private AC Transfers' },
    { icon: 'fact_check', label: 'Visa Support', value: pkg.tripInfo?.visaSupport || 'Included (Full Filing)' },
    { icon: 'group', label: 'Trip Style', value: pkg.tripInfo?.tripStyle || 'Private / Family / Group' },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex-1 bg-light-surface">
      {/* Package Hero */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.alt}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-midnight-blue/95 via-deep-midnight-blue/85 to-deep-midnight-blue/60" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackPackages}
              className="inline-flex items-center gap-2 font-label text-label-lg text-champagne-gold hover:text-light-secondary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to All Packages</span>
            </button>
            <span className="px-3.5 py-1 rounded-full bg-champagne-gold text-deep-midnight-blue font-label text-label-md">
              {pkg.duration}
            </span>
          </div>

          <div className="max-w-3xl flex flex-col gap-3">
            <span className="font-label text-label-md text-champagne-gold uppercase tracking-wider">
              {pkg.locationLabel}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
              {pkg.title}
            </h1>
            <p className="font-body text-body-lg text-soft-sky-blue">
              Starting from <strong className="text-champagne-gold tabular-nums">{pkg.price}</strong> per person • Departing Kathmandu with Flights, Hotel &amp; Visa Support
            </p>
          </div>
        </div>
      </section>

      {/* Section Quick Jump Bar */}
      <div className="sticky top-[72px] md:top-[108px] z-30 bg-light-surface-container-low/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'pkg-overview', label: 'Overview' },
            { id: 'pkg-gallery', label: 'Gallery' },
            { id: 'pkg-info', label: 'Trip Information' },
            { id: 'pkg-outline', label: 'Outline Itinerary' },
            { id: 'pkg-detailed', label: 'Detailed Itinerary' },
            { id: 'pkg-inclusions', label: 'Inclusions & Exclusions' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollTo(tab.id)}
              className="whitespace-nowrap px-3.5 py-1.5 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-md text-light-primary hover:border-champagne-gold hover:bg-soft-sky-blue transition-colors"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content + Sticky Booking Sidebar */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-12 lg:py-16 max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 flex flex-col gap-12">
          {/* 1. Overview */}
          <Reveal>
            <div id="pkg-overview" className="scroll-mt-40 flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text uppercase">
                01 • Package Overview
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-gradient-ocean">
                About This Journey
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {pkg.overview ||
                  `Experience the best of ${pkg.destination} with our ${pkg.duration} curated holiday departing from Kathmandu. Thoughtfully balanced for families, couples, and first-time international travelers, this itinerary blends iconic landmarks, comfortable central stays, private airport transfers, and dedicated visa assistance from our Lalitpur team.`}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {pkg.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <span
                      className="material-symbols-outlined text-[18px] text-success icon-filled shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 2. Gallery */}
          <Reveal>
            <div id="pkg-gallery" className="scroll-mt-40 flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text uppercase">
                02 • Visual Highlights
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-gradient-ocean">
                Destination Gallery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {galleryImages.map((src, i) => (
                  <div
                    key={`${src}-${i}`}
                    className={`rounded-md overflow-hidden border border-light-outline-variant ${
                      i === 0 ? 'sm:col-span-2 h-60' : 'h-60'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${pkg.title} highlight ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-card-hover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 3. Trip Information */}
          <Reveal>
            <div id="pkg-info" className="scroll-mt-40 flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text uppercase">
                03 • Key Facts
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-gradient-ocean">
                Trip Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {tripInfoCards.map((info) => (
                  <div
                    key={info.label}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex items-start gap-3"
                  >
                    <span
                      className="material-symbols-outlined text-[20px] text-gold-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      {info.icon}
                    </span>
                    <div>
                      <span className="font-label text-label-sm text-light-on-surface-variant uppercase block">
                        {info.label}
                      </span>
                      <span className="font-title text-title-md text-light-primary">
                        {info.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 4. Outline Itinerary */}
          <Reveal>
            <div id="pkg-outline" className="scroll-mt-40 flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text uppercase">
                04 • At a Glance
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-gradient-ocean">
                Outline Itinerary
              </h2>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="font-label text-label-lg text-gold-text w-24 shrink-0">
                      {step.day}
                    </span>
                    <span className="font-body text-body-md text-light-primary font-medium">
                      {step.detail.split(',')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 5. Detailed Itinerary */}
          <Reveal>
            <div id="pkg-detailed" className="scroll-mt-40 flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text uppercase">
                05 • Day-by-Day Plan
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-gradient-ocean">
                Detailed Itinerary
              </h2>
              <div className="flex flex-col gap-4">
                {pkg.itinerary.map((step, idx) => (
                  <div
                    key={step.day}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="px-3 py-0.5 rounded-full bg-deep-midnight-blue text-champagne-gold font-label text-label-md">
                        {step.day}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {idx === 0 ? 'Arrival & Transfer' : 'Breakfast Included'}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface pt-1">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 6. Inclusions & Exclusions */}
          <Reveal>
            <div id="pkg-inclusions" className="scroll-mt-40 flex flex-col gap-4">
              <span className="font-label text-label-md text-gold-text uppercase">
                06 • Transparent Pricing
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-gradient-ocean">
                Inclusions &amp; Exclusions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-light-surface-container-low border border-success/30 rounded-md p-6 flex flex-col gap-3">
                  <h3 className="font-title text-title-md text-success flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] icon-filled" aria-hidden="true">
                      check_circle
                    </span>
                    <span>What&apos;s Included</span>
                  </h3>
                  <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                    {inclusionsList.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="material-symbols-outlined text-[16px] text-success icon-filled shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-light-surface-container-low border border-error/25 rounded-md p-6 flex flex-col gap-3">
                  <h3 className="font-title text-title-md text-error flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      cancel
                    </span>
                    <span>What&apos;s Excluded</span>
                  </h3>
                  <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                    {exclusionsList.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="material-symbols-outlined text-[16px] text-error shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          close
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Sticky Booking & Enquiry Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-[170px] bg-deep-midnight-blue text-light-on-primary rounded-md p-6 border border-champagne-gold/40 shadow-xl flex flex-col gap-5">
          <div className="border-b border-champagne-gold/25 pb-4">
            <span className="font-label text-label-sm text-champagne-gold uppercase block">
              Starting Package Price
            </span>
            <span className="font-headline text-headline-lg text-white tabular-nums">
              {pkg.price}
            </span>
            <span className="font-body text-body-md text-soft-sky-blue block mt-1">
              Per person • {pkg.duration}
            </span>
          </div>

          <form onSubmit={handleEnquirySubmit} className="flex flex-col gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-soft-sky-blue">Full Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Your full name"
                className="rounded-sm border border-champagne-gold/40 bg-light-primary-container px-3.5 py-2 font-body text-body-md text-white placeholder:text-soft-sky-blue/60 focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-soft-sky-blue">
                WhatsApp Number
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="+977 98XXXXXXXX"
                className="rounded-sm border border-champagne-gold/40 bg-light-primary-container px-3.5 py-2 font-body text-body-md text-white placeholder:text-soft-sky-blue/60 focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-soft-sky-blue">Travelers</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  required
                  value={travelers}
                  onChange={(e) => {
                    setTravelers(Math.max(1, Number(e.target.value) || 1));
                    setSubmitted(false);
                  }}
                  className="rounded-sm border border-champagne-gold/40 bg-light-primary-container px-3 py-2 font-body text-body-md text-white focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-soft-sky-blue">
                  Date of Travel
                </span>
                <input
                  type="date"
                  required
                  value={travelDate}
                  onChange={(e) => {
                    setTravelDate(e.target.value);
                    setSubmitted(false);
                  }}
                  className="rounded-sm border border-champagne-gold/40 bg-light-primary-container px-3 py-2 font-body text-body-md text-white focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold"
                />
              </label>
            </div>

            {submitted && (
              <p className="font-body text-[13px] text-champagne-gold font-medium" role="status">
                Thank you, {name}! Your enquiry for {travelers} traveler(s) on {travelDate} has been sent.
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-champagne-gold text-deep-midnight-blue px-5 py-3 rounded font-label text-label-lg hover:bg-light-secondary-container transition-colors mt-1"
            >
              <span>Send Package Enquiry</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
            </button>
          </form>

          <a
            href={`https://wa.me/9779714584128?text=${encodeURIComponent(
              `Hello SeaShell Tours & Travels, my name is ${name || 'a traveler'}. I'd like to enquire about "${pkg.title}" (${pkg.duration}, ${pkg.price}) for ${travelers} traveler(s)${
                travelDate ? ` on ${travelDate}` : ''
              }.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 border border-champagne-gold/60 text-champagne-gold px-5 py-2.5 rounded font-label text-label-md hover:bg-champagne-gold/15 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp Quick Enquiry</span>
          </a>

          <p className="font-body text-[12px] text-soft-sky-blue/80">
            Kumaripati-19, Lalitpur • 01-5401641
          </p>
        </aside>
      </section>
    </div>
  );
}
