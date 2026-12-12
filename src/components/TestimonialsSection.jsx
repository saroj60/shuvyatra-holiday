import { TESTIMONIALS } from '../data/travelData';
import Reveal from './Reveal';

export default function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 max-w-[1280px] mx-auto px-4 md:px-6">
      <div className="max-w-2xl flex flex-col gap-2 mb-10">
        <span className="font-label text-label-md text-gold-text uppercase">Traveler Stories</span>
        <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
          Customer Experiences
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TESTIMONIALS.map((item, idx) => (
          <Reveal key={item.name} delay={idx * 90} className="h-full">
            <article
              className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-6 h-full hover:border-champagne-gold hover:-translate-y-1 hover:shadow-md transition-all duration-card-hover"
            >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-1 text-gold-text" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <span
                    key={star}
                    className="material-symbols-outlined text-[18px] icon-filled"
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {item.quote}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-light-outline-variant">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-11 h-11 rounded-full object-cover"
              />
              <div>
                <h3 className="font-title text-title-md text-light-primary">{item.name}</h3>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  {item.trip}
                </p>
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
