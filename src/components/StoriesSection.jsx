import { TRAVEL_STORIES } from '../data/travelData';
import Reveal from './Reveal';

export default function StoriesSection() {
  return (
    <section className="py-16 lg:py-24 bg-light-surface-container">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-md text-gold-text uppercase">
              Editorial Journal
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
              Travel Stories and Guides
            </h2>
          </div>
          <a
            href="#planner"
            className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-gold-text transition-colors duration-state-change"
          >
            <span>Read all travel guides</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAVEL_STORIES.map((story, idx) => (
            <Reveal key={story.title} delay={idx * 90} className="h-full">
              <article
                className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col group hover:border-champagne-gold hover:-translate-y-1 hover:shadow-md transition-all duration-card-hover"
              >
              <div className="overflow-hidden">
                <img
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  className="w-full h-52 object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="font-label text-label-md text-gold-text">{story.category}</span>
                <h3 className="font-title text-title-lg text-light-primary">{story.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {story.excerpt}
                </p>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
