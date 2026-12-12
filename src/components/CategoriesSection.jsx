export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section id="categories" className="py-16 lg:py-24 max-w-[1280px] mx-auto px-4 md:px-6">
      <div className="max-w-2xl flex flex-col gap-2 mb-10">
        <span className="font-label text-label-md text-gold-text uppercase">
          Tailored Travel Styles
        </span>
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
          Popular Travel Categories
        </h2>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Whether traveling with family, celebrating a honeymoon, or organizing a corporate delegation from Nepal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {/* Wide Primary Tile: International Family Holidays */}
        <a
          href="#planner"
          onClick={() => onSelectCategory('International Family Holidays')}
          className="md:col-span-4 bg-deep-midnight-blue text-light-on-primary rounded-md p-8 flex flex-col justify-between min-h-[220px] group hover:bg-light-primary-container transition-colors duration-state-change"
        >
          <div className="flex items-center justify-between">
            <span className="material-symbols-outlined text-[28px] text-champagne-gold" aria-hidden="true">
              family_restroom
            </span>
            <span
              className="material-symbols-outlined text-[20px] text-champagne-gold group-hover:translate-x-1 transition-transform duration-state-change"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </div>
          <div className="flex flex-col gap-1.5 pt-6">
            <h3 className="font-headline text-headline-md text-light-on-primary">
              International Family Holidays
            </h3>
            <p className="font-body text-body-md text-soft-sky-blue max-w-lg">
              Seamless multi-generation itineraries to Singapore, Dubai, Malaysia, and Thailand with kid-friendly pacing and adjoining suites.
            </p>
          </div>
        </a>

        {/* Tall Accent Tile: Honeymoon Packages */}
        <a
          href="#planner"
          onClick={() => onSelectCategory('Honeymoon Packages')}
          className="md:col-span-2 bg-light-secondary-container text-light-on-secondary-container rounded-md p-8 flex flex-col justify-between min-h-[220px] border border-champagne-gold/40 group hover:bg-champagne-gold/25 transition-colors duration-state-change"
        >
          <div className="flex items-center justify-between">
            <span className="material-symbols-outlined text-[28px] text-gold-text" aria-hidden="true">
              favorite
            </span>
            <span
              className="material-symbols-outlined text-[20px] text-gold-text group-hover:translate-x-1 transition-transform duration-state-change"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </div>
          <div className="flex flex-col gap-1.5 pt-6">
            <h3 className="font-headline text-headline-sm text-light-primary">
              Honeymoon Packages
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Private pool villas in Bali, romantic Phuket sunsets, and Swiss alpine chalets.
            </p>
          </div>
        </a>

        {/* 3-Column Row */}
        <a
          href="#planner"
          onClick={() => onSelectCategory('Group Departure Tours')}
          className="md:col-span-2 bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 hover:border-champagne-gold transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">
            groups
          </span>
          <h3 className="font-title text-title-lg text-light-primary">Group Departure Tours</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Fixed-date departures from Kathmandu with an experienced Nepali tour manager.
          </p>
        </a>

        <a
          href="#planner"
          onClick={() => onSelectCategory('Luxury International Holidays')}
          className="md:col-span-2 bg-soft-sky-blue rounded-md p-6 flex flex-col gap-3 hover:bg-light-surface-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">
            diamond
          </span>
          <h3 className="font-title text-title-lg text-light-primary">
            Luxury International Holidays
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Business-class upgrades, 5-star resorts, and private chauffeur-driven city tours.
          </p>
        </a>

        <a
          href="#planner"
          onClick={() => onSelectCategory('Budget-Friendly Foreign Tours')}
          className="md:col-span-2 bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 hover:border-champagne-gold transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">
            savings
          </span>
          <h3 className="font-title text-title-lg text-light-primary">
            Budget-Friendly Foreign Tours
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Smart-value packages to Thailand, Malaysia, and Vietnam without hidden surcharges.
          </p>
        </a>

        {/* 2-Column Row */}
        <a
          href="#planner"
          onClick={() => onSelectCategory('Corporate Travel')}
          className="md:col-span-3 bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex items-start gap-4 hover:border-light-primary transition-colors duration-state-change"
        >
          <div className="w-11 h-11 rounded bg-deep-midnight-blue text-champagne-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              business_center
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-lg text-light-primary">Corporate Travel</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Executive MICE retreats, dealer incentive trips, and international conference logistics.
            </p>
          </div>
        </a>

        <a
          href="#planner"
          onClick={() => onSelectCategory('Student and Educational Tours')}
          className="md:col-span-3 bg-light-surface-container border border-light-outline-variant rounded-md p-6 flex items-start gap-4 hover:border-light-primary transition-colors duration-state-change"
        >
          <div className="w-11 h-11 rounded bg-deep-midnight-blue text-champagne-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              school
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-lg text-light-primary">
              Student and Educational Tours
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Supervised university immersion tours to Singapore, Japan, South Korea, and Australia.
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
