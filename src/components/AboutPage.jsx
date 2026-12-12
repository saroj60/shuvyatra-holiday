import { WHY_US_ITEMS } from '../data/travelData';
import Reveal from './Reveal';

const COMPANY_STATS = [
  { value: '20+', label: 'Countries Covered' },
  { value: '100%', label: 'Transparent NPR Quotes' },
  { value: '24/7', label: 'WhatsApp Trip Concierge' },
  { value: '3 Core', label: 'Flights • Visa • Holidays' },
];

const TEAM_MEMBERS = [
  {
    name: 'Team Member Name',
    role: 'Managing Director',
    department: 'Leadership & Strategy',
    bio: 'Oversees international airline partnerships, corporate accounts, and quality assurance across all departures.',
  },
  {
    name: 'Team Member Name',
    role: 'Head of Visa & Documentation',
    department: 'Embassy & VFS Desk',
    bio: 'Specializes in Schengen, Japan, Australia, UK, and e-visa file preparation for Nepali travelers.',
  },
  {
    name: 'Team Member Name',
    role: 'Senior Ticketing Specialist',
    department: 'Flights & Reservations',
    bio: 'Manages international and domestic flight routing, group fare blocks, and 24/7 schedule support.',
  },
  {
    name: 'Team Member Name',
    role: 'Holiday Package Designer',
    department: 'Bespoke Tours & Honeymoons',
    bio: 'Crafts personalized family vacations, honeymoon villas, and fixed-date group itineraries worldwide.',
  },
];

export default function AboutPage({
  onBackHome,
  onOpenServices,
  onOpenPlanner,
}) {
  return (
    <div className="flex-1">
      {/* About Us Hero Banner */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src="/images/festive-dubai.jpg"
          alt="Luxury international travel hospitality"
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
              Kumaripati-19, Lalitpur, Nepal • 01-5401641
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/90 border border-champagne-gold/50">
                <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md text-champagne-gold">
                  Licensed Outbound Tour Operator • Nepal
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
                About SeaShell Tours &amp; Travels
              </h1>
              <p className="font-body text-body-lg text-soft-sky-blue max-w-2xl text-pretty">
                Headquartered in Kumaripati, Lalitpur, we help Nepali families, couples, students, and corporate teams travel abroad with confidence — combining dependable flight ticketing, thorough visa guidance, and curated holiday packages.
              </p>
            </div>

            {/* 3-Image About Us Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/australia.jpg"
                  alt="Sydney Harbour Australia"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  20+ Countries
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/south-korea.jpg"
                  alt="Seoul South Korea"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Visa Experts
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-32 sm:h-36 col-span-2 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/story-europe.jpg"
                  alt="European heritage streets"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  24/7 Concierge from Kathmandu to the World
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story, Brand Emblem & Stats */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-6">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-8 flex flex-col items-center text-center gap-4 shadow-sm w-full">
              <img
                src="/logo.jpg"
                alt="SeaShell Tours and Travels Pvt. Ltd. official logo"
                className="w-40 h-40 rounded-full object-cover bg-white ring-2 ring-champagne-gold/60 shadow-md"
              />
              <div>
                <h2 className="font-headline text-headline-sm text-light-primary">
                  SeaShell Tours and Travels Pvt. Ltd.
                </h2>
                <p className="font-label text-label-md text-gold-text mt-1">
                  Flights • Visa Assistance • Holiday Packages
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md text-gold-text uppercase">
                Our Story &amp; Promise
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                Thoughtful International Travel, Designed in Lalitpur
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                International travel from Nepal involves more than booking a seat — it requires accurate embassy documentation, smart flight connections, vetted hotels, and someone you can reach instantly if plans shift.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                At SeaShell Tours and Travels Pvt. Ltd., our specialists guide every traveler from initial NPR quotation and VFS checklist audit to airport pickup abroad, ensuring zero hidden fees and complete peace of mind.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {COMPANY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 flex flex-col gap-1"
                >
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    {stat.value}
                  </span>
                  <span className="font-label text-label-md text-gold-text">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* Why Choose Us Pillars */}
      <section className="py-14 lg:py-20 bg-light-surface-container-high border-t border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className="max-w-2xl flex flex-col gap-2 mb-10">
            <span className="font-label text-label-md text-gold-text uppercase">
              Why Travelers Trust Us
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
              The SeaShell Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 3) * 80} className="h-full">
                <div
                  className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex items-start gap-4 hover:border-champagne-gold hover:-translate-y-1 transition-all duration-card-hover"
                >
                <span
                  className="material-symbols-outlined text-[24px] text-gold-text shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section (Placeholder) */}
      <section className="py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="max-w-2xl flex flex-col gap-2 mb-10">
          <span className="font-label text-label-md text-gold-text uppercase">
            Meet Our Specialists
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
            Our Travel Team
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Dedicated travel designers, visa advisors, and ticketing experts at our Kumaripati, Lalitpur office.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.role} delay={idx * 80} className="h-full">
              <article
                className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col hover:border-champagne-gold hover:-translate-y-1 hover:shadow-md transition-all duration-card-hover"
              >
              <div className="h-52 bg-soft-sky-blue flex flex-col items-center justify-center gap-2 border-b border-light-outline-variant">
                <div className="w-20 h-20 rounded-full bg-deep-midnight-blue/10 border-2 border-dashed border-champagne-gold flex items-center justify-center text-light-primary">
                  <span className="material-symbols-outlined text-[36px]" aria-hidden="true">
                    person
                  </span>
                </div>
                <span className="font-label text-label-sm text-gold-text uppercase tracking-wider">
                  Photo Placeholder
                </span>
              </div>
              <div className="p-5 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-gold-text">
                  {member.department}
                </span>
                <h3 className="font-title text-title-md text-light-primary">{member.name}</h3>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  {member.role}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant pt-2">
                  {member.bio}
                </p>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visit Our Office CTA */}
      <section className="py-14 lg:py-16 bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <Reveal>
            <div className="bg-deep-midnight-blue text-light-on-primary rounded-md p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-md text-champagne-gold uppercase">
                Visit Our Head Office
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
                Kumaripati-19, Lalitpur, Nepal
              </h2>
              <p className="font-body text-body-md text-soft-sky-blue tabular-nums">
                Call 01-5401641 • WhatsApp +977 9714584128 • info@seashelltravels.com.np
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenServices}
                className="inline-flex items-center gap-2 border border-champagne-gold/70 text-champagne-gold px-5 py-3 rounded font-label text-label-lg hover:bg-champagne-gold/15 transition-colors"
              >
                <span>Explore Services</span>
              </button>
              <button
                type="button"
                onClick={onOpenPlanner}
                className="inline-flex items-center gap-2 bg-champagne-gold text-deep-midnight-blue px-6 py-3 rounded font-label text-label-lg hover:bg-light-secondary-container transition-colors"
              >
                <span>Plan Your Holiday</span>
              </button>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
