import { DESTINATIONS as DEFAULT_DESTINATIONS } from '../data/travelData';

export default function DestinationsSection({
  destinations = DEFAULT_DESTINATIONS,
  onSelectDestination,
  onViewAllDestinations,
}) {
  return (
    <section id="destinations" className="py-16 lg:py-24 max-w-[1280px] mx-auto px-4 md:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl flex flex-col gap-2">
          <span className="font-label text-label-md text-gold-text uppercase">
            Curated Foreign Escapes
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-gradient-ocean text-balance">
            Explore International Destinations
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Direct connections from Kathmandu to Asia&apos;s vibrant capitals, tropical islands, and iconic European and Australian landmarks.
          </p>
        </div>
        <button
          type="button"
          onClick={onViewAllDestinations}
          className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-gold-text transition-colors duration-state-change shrink-0"
        >
          <span>View all destinations</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {destinations.map((dest) => (
          <button
            key={dest.id}
            type="button"
            onClick={() => onSelectDestination(dest.filterKey)}
            className={`group relative rounded-md overflow-hidden block bg-deep-midnight-blue text-left ${
              dest.featured ? 'lg:col-span-2 min-h-[300px]' : 'min-h-[250px]'
            }`}
          >
            <img
              src={dest.image}
              alt={dest.alt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-deep-midnight-blue/25 to-transparent" />
            <div
              className={`relative z-10 h-full flex flex-col justify-end gap-1 ${
                dest.featured ? 'min-h-[300px] p-6' : 'min-h-[250px] p-5'
              }`}
            >
              {dest.tagline && (
                <span className="font-label text-label-md text-light-secondary-container">
                  {dest.tagline}
                </span>
              )}
              <h3
                className={
                  dest.featured
                    ? 'font-title text-headline-md text-light-on-primary'
                    : 'font-title text-title-lg text-light-on-primary'
                }
              >
                {dest.name}
              </h3>
              <p
                className={`font-body text-body-md text-soft-sky-blue ${
                  dest.featured ? 'max-w-md' : ''
                }`}
              >
                {dest.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
