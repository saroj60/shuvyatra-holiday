import { WHY_US_ITEMS } from '../data/travelData';

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-light-surface-container-high">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-label text-label-md text-gold-text uppercase">
            Seashell Tours &amp; Travels Standard
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
            Why Choose Seashell Tours &amp; Travels?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Based in Kumaripati, Lalitpur — built for Nepali travelers who value reliable flight ticketing, dependable visa assistance, and curated international holiday packages.
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
          {WHY_US_ITEMS.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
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
          ))}
        </div>
      </div>
    </section>
  );
}
