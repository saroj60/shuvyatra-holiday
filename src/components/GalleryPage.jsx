import { useEffect, useState } from 'react';
import Reveal from './Reveal';

const GALLERY_PHOTOS = [
  {
    id: 'g-singapore',
    src: '/images/singapore.jpg',
    title: 'Gardens by the Bay & Marina Bay',
    location: 'Singapore',
    category: 'Asia & Islands',
    destinationKey: 'Singapore',
    featured: true,
  },
  {
    id: 'g-switzerland',
    src: '/images/switzerland.jpg',
    title: 'Alpine Valleys & Panoramic Rail',
    location: 'Switzerland',
    category: 'Europe & Oceania',
    destinationKey: 'Switzerland',
    featured: false,
  },
  {
    id: 'g-dubai',
    src: '/images/dubai.jpg',
    title: 'Burj Khalifa & Downtown Skyline',
    location: 'Dubai, UAE',
    category: 'Middle East',
    destinationKey: 'Dubai',
    featured: false,
  },
  {
    id: 'g-bali',
    src: '/images/bali.jpg',
    title: 'Ubud Sanctuaries & Island Temples',
    location: 'Bali, Indonesia',
    category: 'Asia & Islands',
    destinationKey: 'Bali',
    featured: false,
  },
  {
    id: 'g-japan',
    src: '/images/japan.jpg',
    title: 'Historic Kyoto Streets & Temples',
    location: 'Japan',
    category: 'East Asia',
    destinationKey: 'Japan',
    featured: false,
  },
  {
    id: 'g-thailand',
    src: '/images/thailand.jpg',
    title: 'Phi Phi Islands Turquoise Lagoon',
    location: 'Thailand',
    category: 'Asia & Islands',
    destinationKey: 'Thailand',
    featured: true,
  },
  {
    id: 'g-malaysia',
    src: '/images/malaysia.jpg',
    title: 'Petronas Twin Towers at Twilight',
    location: 'Kuala Lumpur, Malaysia',
    category: 'Asia & Islands',
    destinationKey: 'Malaysia',
    featured: false,
  },
  {
    id: 'g-vietnam',
    src: '/images/vietnam.jpg',
    title: 'Ha Long Bay Limestone Cruises',
    location: 'Vietnam',
    category: 'Asia & Islands',
    destinationKey: 'Vietnam',
    featured: false,
  },
  {
    id: 'g-korea',
    src: '/images/south-korea.jpg',
    title: 'Seoul Skyline & Royal Palaces',
    location: 'South Korea',
    category: 'East Asia',
    destinationKey: 'South Korea',
    featured: false,
  },
  {
    id: 'g-australia',
    src: '/images/australia.jpg',
    title: 'Sydney Opera House & Harbour',
    location: 'Australia',
    category: 'Europe & Oceania',
    destinationKey: 'Australia',
    featured: false,
  },
  {
    id: 'g-festive-dubai',
    src: '/images/festive-dubai.jpg',
    title: 'Luxury Desert Evening Retreat',
    location: 'Dubai Desert, UAE',
    category: 'Middle East',
    destinationKey: 'Dubai',
    featured: false,
  },
  {
    id: 'g-europe-street',
    src: '/images/story-europe.jpg',
    title: 'Cobblestone Heritage Quarters',
    location: 'Zurich, Switzerland',
    category: 'Europe & Oceania',
    destinationKey: 'Switzerland',
    featured: false,
  },
];

const GALLERY_CATEGORIES = [
  'All Photos',
  'Asia & Islands',
  'Middle East',
  'East Asia',
  'Europe & Oceania',
];

export default function GalleryPage({ onBackHome, onPlanDestination }) {
  const [selectedCategory, setSelectedCategory] = useState('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visiblePhotos =
    selectedCategory === 'All Photos'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div className="flex-1">
      {/* Gallery Hero Banner */}
      <section className="relative bg-deep-midnight-blue text-light-on-primary py-10 lg:py-14 border-b border-champagne-gold/30 overflow-hidden">
        <img
          src="/images/bali.jpg"
          alt="Bali island temple scenery"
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
              Curated Visual Showcase • 12 Highlights
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-primary-container/90 border border-champagne-gold/50">
                <span className="material-symbols-outlined text-[16px] text-champagne-gold" aria-hidden="true">
                  photo_library
                </span>
                <span className="font-label text-label-md text-champagne-gold">
                  Seashell Travel Gallery
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-gradient-hero text-balance">
                Travel Moments &amp; Destination Gallery
              </h1>
              <p className="font-body text-body-lg text-soft-sky-blue max-w-2xl text-pretty">
                Explore iconic skylines, tropical lagoons, alpine valleys, and cultural landmarks across our international holiday destinations. Click any photo to view full screen.
              </p>
            </div>

            {/* 3-Image Gallery Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/singapore.jpg"
                  alt="Singapore"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Singapore
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-36 sm:h-40 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/japan.jpg"
                  alt="Japan"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Japan
                </span>
              </div>
              <div className="relative rounded-md overflow-hidden h-32 sm:h-36 col-span-2 border border-champagne-gold/40 shadow-md">
                <img
                  src="/images/festive-dubai.jpg"
                  alt="Dubai desert retreat"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 font-label text-label-md text-champagne-gold">
                  Dubai &amp; Global Escapes
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter + Photo Grid */}
      <section id="page-content" className="scroll-mt-24 md:scroll-mt-28 py-14 lg:py-20 max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery photos">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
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
            Showing {visiblePhotos.length} photo{visiblePhotos.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo, idx) => (
            <Reveal
              key={photo.id}
              delay={(idx % 3) * 80}
              className={photo.featured ? 'lg:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative w-full h-64 sm:h-72 rounded-md overflow-hidden bg-deep-midnight-blue border border-light-outline-variant hover:border-champagne-gold hover:shadow-lg transition-all duration-card-hover text-left block"
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} — ${photo.location}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-midnight-blue/90 via-deep-midnight-blue/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-deep-midnight-blue/70 text-champagne-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    zoom_in
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-champagne-gold">
                    {photo.location}
                  </span>
                  <h2 className="font-title text-title-md text-light-on-primary">
                    {photo.title}
                  </h2>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-deep-midnight-blue/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative max-w-4xl w-full bg-light-surface-container-low rounded-md overflow-hidden border border-champagne-gold/40 shadow-2xl"
          >
            <div className="relative bg-deep-midnight-blue">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-deep-midnight-blue/80 text-white hover:text-champagne-gold flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev - 1 + visiblePhotos.length) % visiblePhotos.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-midnight-blue/80 text-white hover:text-champagne-gold flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % visiblePhotos.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-midnight-blue/80 text-white hover:text-champagne-gold flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            <div className="p-5 flex flex-wrap items-center justify-between gap-4 bg-light-surface-container-low">
              <div>
                <span className="font-label text-label-md text-gold-text">
                  {activePhoto.location}
                </span>
                <h3 className="font-headline text-headline-sm text-light-primary">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  const dest = activePhoto.destinationKey;
                  setLightboxIndex(null);
                  onPlanDestination(dest, `Inspired by the ${activePhoto.title} (${activePhoto.location}) gallery.`);
                }}
                className="bg-light-primary text-light-on-primary px-5 py-2.5 rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Plan a Trip Here
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
