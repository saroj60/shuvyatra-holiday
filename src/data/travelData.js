export const HERO_IMAGE = '/images/singapore.jpg';

export const DESTINATIONS = [
  {
    id: 'singapore',
    name: 'Singapore',
    filterKey: 'Singapore',
    tagline: 'Southeast Asia Flagship',
    description:
      'Futuristic botanical domes, Sentosa Island resorts, and world-class family dining.',
    image: '/images/singapore.jpg',
    alt: 'Gardens by the Bay Supertrees in Singapore',
    featured: true,
  },
  {
    id: 'switzerland',
    name: 'Switzerland',
    filterKey: 'Switzerland',
    tagline: 'European Alpine Journeys',
    description:
      'Glacier Express rail routes, Jungfraujoch peaks, and lakeside Lucerne retreats.',
    image: '/images/switzerland.jpg',
    alt: 'Scenic Swiss Alps mountain valley and village',
    featured: true,
  },
  {
    id: 'thailand',
    name: 'Thailand',
    filterKey: 'Thailand',
    description: 'Bangkok city lights, Phuket beaches, and Krabi island hopping.',
    image: '/images/thailand.jpg',
    alt: 'Turquoise lagoon and limestone cliffs of Phi Phi Islands Thailand',
    featured: false,
  },
  {
    id: 'dubai',
    name: 'Dubai',
    filterKey: 'Dubai',
    description: 'Iconic skyscrapers, desert dune safaris, and luxury Marina cruises.',
    image: '/images/dubai.jpg',
    alt: 'Dubai skyline and Burj Khalifa at sunset',
    featured: false,
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    filterKey: 'Malaysia',
    description: 'Kuala Lumpur skyline, Genting Highlands, and Langkawi beaches.',
    image: '/images/malaysia.jpg',
    alt: 'Petronas Twin Towers illuminated at twilight in Kuala Lumpur',
    featured: false,
  },
  {
    id: 'bali',
    name: 'Bali',
    filterKey: 'Bali',
    description: 'Private Ubud pool villas, Uluwatu cliffs, and Nusa Penida coves.',
    image: '/images/bali.jpg',
    alt: 'Tropical Bali temple and lush island scenery',
    featured: false,
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    filterKey: 'Vietnam',
    description: 'Ha Long Bay cruises, Golden Bridge Ba Na Hills, and Hoi An lanterns.',
    image: '/images/vietnam.jpg',
    alt: 'Luxury cruise boat in Ha Long Bay Vietnam',
    featured: false,
  },
  {
    id: 'japan',
    name: 'Japan',
    filterKey: 'Japan',
    description: 'Tokyo bullet trains, Kyoto temples, and seasonal sakura trails.',
    image: '/images/japan.jpg',
    alt: 'Kyoto historic street and pagoda in Japan',
    featured: false,
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    filterKey: 'South Korea',
    description: 'Seoul palaces, Nami Island avenues, and Busan coastal culture.',
    image: '/images/south-korea.jpg',
    alt: 'Seoul skyline and Gyeongbokgung Palace rooftops',
    featured: false,
  },
  {
    id: 'australia',
    name: 'Australia',
    filterKey: 'Australia',
    description: 'Sydney Harbour icons, Melbourne laneways, and Gold Coast shores.',
    image: '/images/australia.jpg',
    alt: 'Sydney Opera House and Harbour Bridge at golden hour',
    featured: false,
  },
];

export const PACKAGES = [
  {
    id: 'sg-skyline',
    destination: 'Singapore',
    locationLabel: 'Singapore • Marina Bay & Sentosa',
    title: 'Singapore Skyline & Universal Studios',
    duration: '4 Nights / 5 Days',
    price: 'NPR 128,500',
    image: '/images/singapore.jpg',
    alt: 'Singapore Marina Bay and Gardens by the Bay',
    highlights: [
      '4-star Orchard Road hotel with daily breakfast',
      'Universal Studios & Gardens by the Bay passes',
      'E-visa processing & Changi private transfers',
    ],
    itinerary: [
      {
        day: 'Day 1',
        detail: 'Arrival from Kathmandu at Changi Airport, private transfer to Orchard Road hotel & evening Night Safari.',
      },
      {
        day: 'Day 2–3',
        detail: 'Full-day Universal Studios Singapore, Sentosa cable car, Marina Bay Sands SkyPark & Gardens by the Bay.',
      },
      {
        day: 'Day 4–5',
        detail: 'Little India & Chinatown heritage walk, Jewel Changi Rain Vortex & return flight to Kathmandu.',
      },
    ],
  },
  {
    id: 'dubai-luxury',
    destination: 'Dubai',
    locationLabel: 'UAE • Dubai & Abu Dhabi',
    title: 'Dubai Luxury Skyline & Desert Retreat',
    duration: '5 Nights / 6 Days',
    price: 'NPR 114,000',
    image: '/images/dubai.jpg',
    alt: 'Dubai skyline at sunset',
    highlights: [
      'Burj Khalifa 124th Floor & Marina Dhow Cruise',
      'Premium 4x4 Desert Safari with BBQ dinner',
      '30-day UAE tourist visa & return airfare',
    ],
    itinerary: [
      {
        day: 'Day 1',
        detail: 'Direct flight from Kathmandu to Dubai, private transfer & evening Marina Dhow Dinner Cruise.',
      },
      {
        day: 'Day 2–3',
        detail: 'Dubai city tour, Burj Khalifa 124th Floor sunset entry, Dubai Mall fountains & 4x4 Desert Safari.',
      },
      {
        day: 'Day 4–6',
        detail: 'Abu Dhabi Sheikh Zayed Grand Mosque day excursion, shopping leisure & departure transfer.',
      },
    ],
  },
  {
    id: 'bali-villa',
    destination: 'Bali',
    locationLabel: 'Indonesia • Ubud & Seminyak',
    title: 'Bali Private Pool Villa & Island Escape',
    duration: '5 Nights / 6 Days',
    price: 'NPR 135,000',
    image: '/images/bali.jpg',
    alt: 'Bali tropical temple and coastal retreat',
    highlights: [
      '2 nights Ubud sanctuary + 3 nights Seminyak',
      'Nusa Penida west coast tour & Uluwatu sunset',
      'Private chauffeur & complimentary Balinese spa',
    ],
    itinerary: [
      {
        day: 'Day 1',
        detail: 'Arrival at Ngurah Rai Airport, flower garland welcome & check-in to private Ubud pool villa.',
      },
      {
        day: 'Day 2–3',
        detail: 'Tegalalang rice terraces, Kintamani volcano view, Tirta Empul & transfer to beachfront Seminyak.',
      },
      {
        day: 'Day 4–6',
        detail: 'Nusa Penida Kelingking Cliff speedboat trip, Uluwatu Kecak dance, Balinese spa & departure.',
      },
    ],
  },
  {
    id: 'thailand-heritage',
    destination: 'Thailand',
    locationLabel: 'Thailand • Bangkok & Phuket',
    title: 'Phuket Beaches & Bangkok Heritage',
    duration: '5 Nights / 6 Days',
    price: 'NPR 89,500',
    image: '/images/thailand.jpg',
    alt: 'Phi Phi Islands Thailand',
    highlights: [
      'Phi Phi Island speedboat tour with lunch',
      'Chao Phraya dinner cruise & Bangkok temples',
      'Direct Kathmandu–Bangkok flights & visa support',
    ],
    itinerary: [
      {
        day: 'Day 1',
        detail: 'Direct Kathmandu–Bangkok flight, connecting hop to Phuket & Patong beachfront check-in.',
      },
      {
        day: 'Day 2–3',
        detail: 'Full-day Phi Phi & Maya Bay speedboat tour with snorkeling, Big Buddha & Old Phuket Town.',
      },
      {
        day: 'Day 4–6',
        detail: 'Fly to Bangkok, Grand Palace & Wat Arun tour, Chao Phraya dinner cruise, Siam shopping & return.',
      },
    ],
  },
  {
    id: 'japan-golden',
    destination: 'Japan',
    locationLabel: 'Japan • Tokyo, Mt. Fuji & Kyoto',
    title: 'Japan Golden Route & Shinkansen',
    duration: '7 Nights / 8 Days',
    price: 'NPR 268,000',
    image: '/images/japan.jpg',
    alt: 'Kyoto temple and traditional street in Japan',
    highlights: [
      'Shinkansen bullet train from Tokyo to Kyoto',
      'Mt. Fuji 5th Station & Lake Ashi scenic cruise',
      'Full Japan Embassy visa documentation guidance',
    ],
    itinerary: [
      {
        day: 'Day 1–2',
        detail: 'Arrival in Tokyo, Asakusa Senso-ji Temple, Shibuya Sky & Ginza evening stroll.',
      },
      {
        day: 'Day 3–5',
        detail: 'Mt. Fuji 5th Station, Lake Ashi cruise, Hakone Ropeway & Shinkansen bullet train to Kyoto.',
      },
      {
        day: 'Day 6–8',
        detail: 'Fushimi Inari, Arashiyama Bamboo Grove, Nara Deer Park & Osaka Kansai departure.',
      },
    ],
  },
  {
    id: 'swiss-paris',
    destination: 'Switzerland',
    locationLabel: 'Europe • Zurich, Lucerne & Interlaken',
    title: 'Grand Swiss Alps & Paris Discovery',
    duration: '8 Nights / 9 Days',
    price: 'NPR 385,000',
    image: '/images/switzerland.jpg',
    alt: 'Swiss Alps scenic alpine valley',
    highlights: [
      'Mt. Titlis Rotair cable car & Jungfraujoch pass',
      'Swiss Travel Pass & Seine River evening cruise',
      'Dedicated Schengen VFS file preparation',
    ],
    itinerary: [
      {
        day: 'Day 1–3',
        detail: 'Arrive in Zurich, Lake Lucerne cruise, Chapel Bridge & Mt. Titlis Rotair revolving cable car.',
      },
      {
        day: 'Day 4–6',
        detail: 'Interlaken & Jungfraujoch Top of Europe excursion, GoldenPass scenic rail to Geneva.',
      },
      {
        day: 'Day 7–9',
        detail: 'TGV Lyria high-speed train to Paris, Eiffel Tower summit, Seine River cruise & departure.',
      },
    ],
  },
];

export const WHY_US_ITEMS = [
  {
    icon: 'public',
    title: 'Expert International Travel Planning',
    description:
      'Dedicated destination specialists who know flight connections, transit rules, and seasonal timing from Kathmandu.',
  },
  {
    icon: 'verified',
    title: 'Carefully Selected Holiday Packages',
    description:
      'Vetted 4-star and 5-star hotels, central locations, and trusted local ground operators across 20+ countries.',
  },
  {
    icon: 'payments',
    title: 'Transparent Package Pricing',
    description:
      'Clear all-in NPR quotes with itemized airfare, accommodation, transfers, and taxes upfront.',
  },
  {
    icon: 'description',
    title: 'Visa Assistance and Travel Guidance',
    description:
      'End-to-end embassy checklist review, VFS scheduling, and e-visa filing for Nepali passport holders.',
  },
  {
    icon: 'support_agent',
    title: 'Professional Customer Support',
    description:
      '24/7 WhatsApp concierge throughout your trip for flight updates, check-in help, and local assistance.',
  },
  {
    icon: 'tune',
    title: 'Personalized Travel Experiences',
    description:
      'Dietary preferences, celebration setups, and private excursions tailored to your pace.',
  },
];

export const SEASONAL_OFFERS = [
  {
    period: 'April – July',
    title: 'Summer International Holidays',
    description:
      'Cool escapes to Switzerland, Japan, and Australia with early-bird airfare savings.',
    presetCountry: 'Switzerland, Japan or Australia',
  },
  {
    period: 'November – February',
    title: 'Winter Europe Tours',
    description: 'Christmas markets, snow-covered Swiss Alps, and Paris winter lights.',
    presetCountry: 'Switzerland & Europe',
  },
  {
    period: 'School Vacation Special',
    title: 'Singapore Family Holidays',
    description:
      'Kids stay free deals at Sentosa resorts plus Night Safari and Universal Studios.',
    presetCountry: 'Singapore',
  },
  {
    period: 'Couples Exclusive',
    title: 'Thailand Honeymoon Packages',
    description:
      'Beachfront Krabi resorts, candlelit island dinners, and private speedboat transfers.',
    presetCountry: 'Thailand',
  },
];

export const FESTIVE_OFFER_IMAGE = '/images/festive-dubai.jpg';

export const TESTIMONIALS = [
  {
    quote:
      '"Our Bali honeymoon was effortless from Kathmandu airport to our Ubud pool villa. Everything from Nusa Penida transfers to our candlelit dinner was handled with care."',
    name: 'Aarav & Shristi Adhikari',
    trip: 'Bali Honeymoon • Lalitpur',
    image: '/images/avatar-1.jpg',
  },
  {
    quote:
      '"They prepared our entire family\'s Schengen visa file for Switzerland and Paris. Zero stress at VFS, great central hotels, and our parents loved the panoramic train."',
    name: 'Sunita Shrestha',
    trip: 'Switzerland Family Tour • Kathmandu',
    image: '/images/avatar-2.jpg',
  },
  {
    quote:
      '"We booked our 18-person corporate incentive trip to Singapore and Malaysia. Pricing was transparent in NPR and their WhatsApp team responded within minutes."',
    name: 'Rohan Gurung',
    trip: 'Singapore Corporate Group • Pokhara',
    image: '/images/avatar-3.jpg',
  },
];

export const TRAVEL_STORIES = [
  {
    category: 'Visa Preparation Tips',
    title: 'First-Time Schengen & Japan Visa Checklist for Nepali Travelers',
    excerpt:
      'How to organize bank balances, tax clearance, and flight itineraries for smooth embassy approval.',
    image: '/images/story-europe.jpg',
    alt: 'European cobblestone street in Zurich',
  },
  {
    category: 'Travel Itineraries',
    title: '7 Days in Vietnam: Hanoi, Ha Long Bay & Da Nang',
    excerpt:
      'A balanced route combining heritage streets, overnight bay cruises, and Ba Na Hills.',
    image: '/images/vietnam.jpg',
    alt: 'Ha Long Bay Vietnam cruise',
  },
  {
    category: 'Holiday Planning Advice',
    title: 'Best Months to Book International Flights from Kathmandu',
    excerpt:
      'Timing your Dashain, Tihar, and spring holidays for lower fares and peak weather abroad.',
    image: '/images/story-passport.jpg',
    alt: 'Airplane wing above clouds at sunrise',
  },
];
