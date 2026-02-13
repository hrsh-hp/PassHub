export const USERS = {
  USER: { email: 'demo@ticketapp.com', password: 'demo123', role: 'user', name: 'Demo User' },
  ORGANIZER: { email: 'admin@velvetpass.com', password: 'admin123', role: 'organizer', name: 'Velvet Admin' }
};

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: 'Sparkles' },
  { id: 'music', name: 'Music', icon: 'Music' },
  { id: 'concert', name: 'Concert', icon: 'Mic2' },
  { id: 'workshop', name: 'Workshop', icon: 'Wrench' },
  { id: 'sports', name: 'Sports', icon: 'Trophy' },
  { id: 'comedy', name: 'Comedy', icon: 'Smile' },
  { id: 'festival', name: 'Festival', icon: 'Tent' },
  { id: 'conference', name: 'Conference', icon: 'Presentation' },
  { id: 'nightlife', name: 'Nightlife', icon: 'Martini' },
  { id: 'arts', name: 'Arts', icon: 'Palette' }
];

const getFutureDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

// Helper to generate a random price range
const prices = (min, max) => [
  { id: 't1', name: 'General Admission', price: min, available: 100 },
  { id: 't2', name: 'VIP', price: max, available: 20 }
];

export const EVENTS = [
  // Music & Concerts
  {
    id: 1,
    title: 'Midnight Masquerade',
    description: 'An exclusive masking ball at the historic Grand Palace. Dress code: Black Tie & Masks.',
    date: getFutureDate(7),
    location: 'Grand Palace, NYC',
    category: 'Nightlife',
    image: 'https://images.unsplash.com/photo-1548171915-e79a880dd0a4?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Velvet Admin',
    status: 'Upcoming',
    ticketTypes: prices(150, 350)
  },
  {
    id: 2,
    title: 'Golden Jazz Night',
    description: 'Smooth jazz and premium cocktails in a rooftop lounge overlooking the city skyline.',
    date: getFutureDate(3),
    location: 'Skyline Lounge, Chicago',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2664&auto=format&fit=crop',
    organizer: 'Velvet Admin',
    status: 'Upcoming',
    ticketTypes: prices(80, 200)
  },
  {
    id: 3,
    title: 'Symphony Under Stars',
    description: 'A magical evening of classical masterpieces performed in the open air botanical gardens.',
    date: getFutureDate(10),
    location: 'Royal Botanical Gardens, London',
    category: 'Concert',
    image: 'https://images.unsplash.com/photo-1465847899078-b413929f7120?q=80&w=2670&auto=format&fit=crop',
    organizer: 'London Symphony',
    status: 'Upcoming',
    ticketTypes: prices(95, 250)
  },
  {
    id: 4,
    title: 'Neon Electronic Beats',
    description: 'The year\'s biggest electronic music festival featuring top global DJs.',
    date: getFutureDate(25),
    location: 'Desert Arena, Las Vegas',
    category: 'Festival',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Electric Dreams',
    status: 'Upcoming',
    ticketTypes: prices(200, 600)
  },
  {
    id: 5,
    title: 'Acoustic Sunset Sessions',
    description: 'Intimate acoustic performances by indie artists on the pier.',
    date: getFutureDate(5),
    location: 'Santa Monica Pier, CA',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1459749411177-0473ef716175?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Indie Vibes',
    status: 'Upcoming',
    ticketTypes: prices(40, 100)
  },

  // Arts & Culture
  {
    id: 6,
    title: 'Culinary Masterpiece',
    description: 'A 7-course tasting menu prepared by Michelin-star chefs.',
    date: getFutureDate(14),
    location: 'L\'Ambrosia, Paris',
    category: 'Arts',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Velvet Admin',
    status: 'Sold Out',
    ticketTypes: [{ id: 't5', name: 'Dinner Pass', price: 500, available: 0 }]
  },
  {
    id: 7,
    title: 'Avant-Garde Art Gala',
    description: 'Experience the future of art in this immersive exhibition.',
    date: getFutureDate(2),
    location: 'Modern Art Museum, London',
    category: 'Arts',
    image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=2666&auto=format&fit=crop',
    organizer: 'Modern Tate',
    status: 'Upcoming',
    ticketTypes: prices(45, 120)
  },
  {
    id: 8,
    title: 'Sapphire Secret Party',
    description: 'Location revealed 2 hours before the event. Only for the elite.',
    date: getFutureDate(30),
    location: 'Secret Location, LA',
    category: 'Nightlife',
    image: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Velvet Admin',
    status: 'Upcoming',
    ticketTypes: [{ id: 't7', name: 'Member Pass', price: 1000, available: 10 }]
  },

  // Sports
  {
    id: 9,
    title: 'Championship Finals',
    description: 'The ultimate showdown for the basketball cup. Courtside seats available.',
    date: getFutureDate(12),
    location: 'Oracle Arena, SF',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba75242?q=80&w=2669&auto=format&fit=crop',
    organizer: 'NBA',
    status: 'Upcoming',
    ticketTypes: prices(150, 2500)
  },
  {
    id: 10,
    title: 'Marathon for Charity',
    description: 'Run through the heart of the city for a good cause.',
    date: getFutureDate(45),
    location: 'Central Park, NYC',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1552674605-469600f74128?q=80&w=2673&auto=format&fit=crop',
    organizer: 'Run for Hope',
    status: 'Upcoming',
    ticketTypes: [{ id: 'reg', name: 'Registration', price: 50, available: 1000 }]
  },

  // Workshops & Conferences
  {
    id: 11,
    title: 'Future Tech Summit',
    description: 'Discussing AI, Blockchain, and the future of humanity with industry leaders.',
    date: getFutureDate(60),
    location: 'Convention Center, Austin',
    category: 'Conference',
    image: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2670&auto=format&fit=crop',
    organizer: 'TechWorld',
    status: 'Upcoming',
    ticketTypes: prices(299, 899)
  },
  {
    id: 12,
    title: 'Pottery Masterclass',
    description: 'Learn the ancient art of pottery from master craftsmen.',
    date: getFutureDate(8),
    location: 'Clay Studio, Brooklyn',
    category: 'Workshop',
    image: 'https://images.unsplash.com/photo-1565193566173-7a64b2787686?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Artisan Guild',
    status: 'Upcoming',
    ticketTypes: [{ id: 'w1', name: 'Standard', price: 120, available: 15 }]
  },
  {
    id: 13,
    title: 'Photography Walk',
    description: 'Guided photowalk through the historic district at golden hour.',
    date: getFutureDate(4),
    location: 'Old Town, Edinburgh',
    category: 'Workshop',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2643&auto=format&fit=crop',
    organizer: 'Lens Masters',
    status: 'Upcoming',
    ticketTypes: [{ id: 'w2', name: 'Pass', price: 40, available: 20 }]
  },

  // Comedy
  {
    id: 14,
    title: 'Laugh Out Loud Gala',
    description: 'A night of hilarity featuring stand-up legends.',
    date: getFutureDate(18),
    location: 'Comedy Cellar, NYC',
    category: 'Comedy',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=2670&auto=format&fit=crop',
    organizer: 'FunnyBone',
    status: 'Upcoming',
    ticketTypes: prices(60, 150)
  },
  {
    id: 15,
    title: 'Improv Night Live',
    description: 'Unscripted, unpredictable, and undeniably funny.',
    date: getFutureDate(2),
    location: 'The Second City, Chicago',
    category: 'Comedy',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2671&auto=format&fit=crop',
    organizer: 'Improv Group',
    status: 'Upcoming',
    ticketTypes: prices(30, 80)
  },

  // Festivals
  {
    id: 16,
    title: 'International Food Fest',
    description: 'Taste the world in one day. Over 100 vendors from 50 countries.',
    date: getFutureDate(22),
    location: 'Waterfront Park, Seattle',
    category: 'Festival',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2574&auto=format&fit=crop',
    organizer: 'City Foods',
    status: 'Upcoming',
    ticketTypes: [{ id: 'entry', name: 'Entry Pass', price: 25, available: 2000 }]
  },
  {
    id: 17,
    title: 'Film Noir Festival',
    description: 'Screening classic noir films in a restored 1920s theater.',
    date: getFutureDate(16),
    location: 'Roxy Theater, SF',
    category: 'Festival',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Cinema Club',
    status: 'Upcoming',
    ticketTypes: prices(15, 50)
  },
  {
    id: 18,
    title: 'Yoga & Wellness Retreat',
    description: 'A weekend of mindfulness, yoga, and healthy living.',
    date: getFutureDate(40),
    location: 'Sedona, AZ',
    category: 'Workshop',
    image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2671&auto=format&fit=crop',
    organizer: 'Zen Life',
    status: 'Upcoming',
    ticketTypes: prices(250, 450)
  },
  {
    id: 19,
    title: 'Startup Pitch Night',
    description: 'Watch 10 startups pitch to top VCs. Networking drinks afterwards.',
    date: getFutureDate(9),
    location: 'Innovation Hub, Boston',
    category: 'Conference',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop',
    organizer: 'TechStars',
    status: 'Upcoming',
    ticketTypes: [{ id: 'p1', name: 'Audience', price: 20, available: 150 }]
  },
  {
    id: 20,
    title: 'Wine Tasting Tour',
    description: 'Tour 3 exclusive vineyards with a sommelier guide.',
    date: getFutureDate(13),
    location: 'Napa Valley, CA',
    category: 'Nightlife',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2670&auto=format&fit=crop',
    organizer: 'Valley Tours',
    status: 'Sold Out',
    ticketTypes: [{ id: 'w1', name: 'Tour Pass', price: 180, available: 0 }]
  },
  {
    id: 21,
    title: 'Indie Game Showcase',
    description: 'Play unreleased indie games and meet the developers.',
    date: getFutureDate(28),
    location: 'Moscone Center, SF',
    category: 'Conference',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2670&auto=format&fit=crop',
    organizer: 'GameDevs',
    status: 'Upcoming',
    ticketTypes: prices(35, 90)
  }
];

export const MOCK_TICKETS = [
  {
    id: 'ticket_123',
    eventId: 1,
    eventTitle: 'Midnight Masquerade',
    date: getFutureDate(7),
    location: 'Grand Palace, NYC',
    type: 'VIP Access',
    price: 350,
    qrCode: 'mock-qr-code-data-123',
    purchaseDate: new Date().toISOString()
  }
];
