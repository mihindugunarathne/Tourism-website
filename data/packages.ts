export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  destinationId: string;
  duration: number;
  groupSize: number;
  price: number;
  originalPrice: number;
  image: string;
  description: string;
  highlights: string[];
  includes: string[];
  itinerary: { day: number; title: string; description: string }[];
  category: string;
  rating: number;
  reviewCount: number;
  badge?: string;
}

export const packages: TourPackage[] = [
  {
    id: "bali-7d",
    title: "Bali Bliss Escape",
    destination: "Bali, Indonesia",
    destinationId: "bali",
    duration: 7,
    groupSize: 12,
    price: 1299,
    originalPrice: 1599,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    description:
      "Immerse yourself in Bali's spiritual heart with temple visits, rice terrace treks, and beach sunsets.",
    highlights: [
      "Sunrise hike at Mount Batur",
      "Ubud Sacred Monkey Forest",
      "Traditional Kecak dance performance",
      "Seminyak beach sunset cruise",
    ],
    includes: ["Flights", "Hotel (4-star)", "Daily breakfast", "Airport transfers", "Guided tours"],
    itinerary: [
      { day: 1, title: "Arrival & Welcome Dinner", description: "Arrive at Ngurah Rai Airport, hotel check-in, and welcome dinner at a clifftop restaurant." },
      { day: 2, title: "Ubud Cultural Tour", description: "Visit the Sacred Monkey Forest, Tegallalang Rice Terraces, and Ubud Palace." },
      { day: 3, title: "Mount Batur Sunrise Trek", description: "Early morning guided trek to the volcanic summit for a breathtaking sunrise." },
      { day: 4, title: "Temple Hopping", description: "Explore Tanah Lot, Uluwatu, and witness the Kecak fire dance at sunset." },
      { day: 5, title: "Seminyak Beach Day", description: "Relax on the beach, surf lessons available, and enjoy beachside dining." },
      { day: 6, title: "Cooking Class & Spa", description: "Learn Balinese cooking, then indulge in a traditional massage and spa session." },
      { day: 7, title: "Departure", description: "Morning at leisure, shopping for souvenirs, and transfer to the airport." },
    ],
    category: "Cultural",
    rating: 4.9,
    reviewCount: 248,
    badge: "Best Seller",
  },
  {
    id: "santorini-5d",
    title: "Santorini Romance",
    destination: "Santorini, Greece",
    destinationId: "santorini",
    duration: 5,
    groupSize: 8,
    price: 1899,
    originalPrice: 2299,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    description:
      "A perfect romantic getaway with stunning caldera views, wine tasting, and private yacht excursions.",
    highlights: [
      "Private sunset cruise from Oia",
      "Volcanic wine tasting tour",
      "Akrotiri archaeological site",
      "Red Beach & White Beach visit",
    ],
    includes: ["Flights", "Boutique hotel", "Daily breakfast", "Airport transfers", "Yacht cruise"],
    itinerary: [
      { day: 1, title: "Arrival in Fira", description: "Arrive at Santorini Airport, transfer to boutique hotel, and enjoy caldera views." },
      { day: 2, title: "Oia Exploration", description: "Wander the iconic blue-domed village, browse local art galleries and jewellery." },
      { day: 3, title: "Yacht Cruise", description: "Private catamaran cruise around the caldera, hot springs swim, and onboard BBQ." },
      { day: 4, title: "Wine & History", description: "Visit Akrotiri ruins then wine tasting at traditional Santo Wines winery at sunset." },
      { day: 5, title: "Beach Day & Departure", description: "Morning swim at Red Beach before transfer to the airport." },
    ],
    category: "Romance",
    rating: 4.8,
    reviewCount: 175,
    badge: "Romantic",
  },
  {
    id: "kyoto-10d",
    title: "Japan Cultural Journey",
    destination: "Kyoto, Japan",
    destinationId: "kyoto",
    duration: 10,
    groupSize: 10,
    price: 2499,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    description:
      "A deep dive into Japan's ancient culture — temples, tea ceremonies, cherry blossoms, and samurai history.",
    highlights: [
      "Fushimi Inari 10,000 torii gate walk",
      "Traditional tea ceremony",
      "Arashiyama bamboo grove",
      "Nijo Castle and Kinkaku-ji",
    ],
    includes: ["Flights", "Ryokan & city hotel", "Daily breakfast", "Shinkansen pass", "Guided tours"],
    itinerary: [
      { day: 1, title: "Tokyo Arrival", description: "Land at Narita, check in, and explore Shibuya and Shinjuku at night." },
      { day: 2, title: "Tokyo Highlights", description: "Tsukiji market, Senso-ji temple, Akihabara, and TeamLab Planets." },
      { day: 3, title: "Shinkansen to Kyoto", description: "Bullet train journey, check into ryokan, evening Gion walk." },
      { day: 4, title: "Fushimi Inari & Nishiki Market", description: "Hike through vermilion gates then browse the 'Kitchen of Kyoto'." },
      { day: 5, title: "Arashiyama", description: "Bamboo grove, Tenryu-ji garden, monkey park, and riverside lunch." },
      { day: 6, title: "Tea Ceremony & Nijo Castle", description: "Morning matcha ceremony, afternoon Nijo Castle and Nishiki Market." },
      { day: 7, title: "Nara Day Trip", description: "Feed friendly deer at Nara Park and visit Todai-ji temple." },
      { day: 8, title: "Osaka Exploration", description: "Dotonbori street food tour, Osaka Castle, and nightlife." },
      { day: 9, title: "Kinkaku-ji & Free Day", description: "Morning Golden Pavilion visit, afternoon free for shopping in Kyoto." },
      { day: 10, title: "Departure", description: "Transfer to Kansai Airport for your flight home." },
    ],
    category: "Cultural",
    rating: 4.9,
    reviewCount: 320,
    badge: "Top Rated",
  },
  {
    id: "maldives-6d",
    title: "Maldives Luxury Retreat",
    destination: "Maldives",
    destinationId: "maldives",
    duration: 6,
    groupSize: 4,
    price: 3999,
    originalPrice: 4799,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description:
      "Ultimate luxury in overwater villas with private pools, world-class diving, and spa treatments.",
    highlights: [
      "Overwater bungalow with glass floor",
      "Private snorkelling & diving",
      "Dolphin watching cruise",
      "Underwater restaurant dinner",
    ],
    includes: ["Flights", "Overwater villa", "All-inclusive dining", "Seaplane transfers", "Water sports"],
    itinerary: [
      { day: 1, title: "Seaplane Arrival", description: "Scenic seaplane transfer to your private island resort and villa check-in." },
      { day: 2, title: "Reef Snorkelling", description: "Guided coral reef snorkel, beach relaxation, and sunset cocktails." },
      { day: 3, title: "Scuba Diving", description: "PADI-certified diving session, manta ray spotting, and underwater restaurant dinner." },
      { day: 4, title: "Dolphin & Sandbank Cruise", description: "Morning dolphin watching, private sandbank picnic, and spa afternoon." },
      { day: 5, title: "Island Hopping", description: "Visit local fishing island, kayaking, paddleboarding, and bonfire dinner." },
      { day: 6, title: "Farewell & Departure", description: "Final sunrise swim, spa treatment, and seaplane transfer to airport." },
    ],
    category: "Luxury",
    rating: 5.0,
    reviewCount: 96,
    badge: "Premium",
  },
  {
    id: "peru-8d",
    title: "Inca Trail Adventure",
    destination: "Machu Picchu, Peru",
    destinationId: "machu-picchu",
    duration: 8,
    groupSize: 16,
    price: 1799,
    originalPrice: 2099,
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    description:
      "Trek the legendary Inca Trail through cloud forests and mountain passes to the Sun Gate at Machu Picchu.",
    highlights: [
      "Classic 4-day Inca Trail hike",
      "Sun Gate sunrise at Machu Picchu",
      "Sacred Valley & Pisac market",
      "Cusco city tour",
    ],
    includes: ["Flights", "Lodge & camping", "All meals on trek", "Porter service", "Guided tours"],
    itinerary: [
      { day: 1, title: "Lima Arrival", description: "Arrive in Lima, explore Miraflores and enjoy Peruvian cuisine." },
      { day: 2, title: "Cusco & Acclimatisation", description: "Fly to Cusco, rest and acclimatise, afternoon plaza walk." },
      { day: 3, title: "Sacred Valley", description: "Visit Pisac market, Ollantaytambo ruins, and train to Aguas Calientes." },
      { day: 4, title: "Inca Trail Day 1", description: "Trail begins at Km 82, lush cloud forest, first camp." },
      { day: 5, title: "Inca Trail Day 2 — Dead Woman's Pass", description: "Summit the highest point at 4,215m, downhill to camp." },
      { day: 6, title: "Inca Trail Day 3 — Cloud Forest", description: "Multiple Inca ruins, stunning views, final camp below Sun Gate." },
      { day: 7, title: "Machu Picchu Sunrise", description: "Early Sun Gate arrival, full guided tour of the citadel." },
      { day: 8, title: "Return to Lima & Departure", description: "Train to Cusco, flight back to Lima, departure." },
    ],
    category: "Adventure",
    rating: 4.8,
    reviewCount: 189,
    badge: "Adventure",
  },
  {
    id: "paris-4d",
    title: "Paris City Break",
    destination: "Paris, France",
    destinationId: "paris",
    duration: 4,
    groupSize: 20,
    price: 1099,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    description:
      "Soak up the romance of Paris with Eiffel Tower views, Louvre masterpieces, and gourmet dining.",
    highlights: [
      "Eiffel Tower summit access",
      "Louvre Museum guided tour",
      "Seine River dinner cruise",
      "Montmartre neighbourhood walk",
    ],
    includes: ["Flights", "4-star hotel", "Daily breakfast", "City transfers", "Museum skip-the-line"],
    itinerary: [
      { day: 1, title: "Arrival & Eiffel Tower", description: "Check in near Champs-Élysées, evening Eiffel Tower visit and illuminations." },
      { day: 2, title: "Louvre & Seine Cruise", description: "Morning Louvre tour, afternoon Notre-Dame, evening Seine dinner cruise." },
      { day: 3, title: "Versailles Day Trip", description: "Full day at Palace of Versailles and its magnificent gardens." },
      { day: 4, title: "Montmartre & Departure", description: "Morning in Montmartre, Sacré-Cœur, final shopping, airport transfer." },
    ],
    category: "City Break",
    rating: 4.7,
    reviewCount: 412,
  },
  {
    id: "dubai-5d",
    title: "Dubai Desert Dream",
    destination: "Dubai, UAE",
    destinationId: "dubai",
    duration: 5,
    groupSize: 14,
    price: 1599,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    description:
      "Experience the dazzling contrast of futuristic skylines and golden desert dunes in the City of Gold.",
    highlights: [
      "Burj Khalifa At The Top observation deck",
      "Desert safari with camel ride & BBQ",
      "Dubai Frame & Gold Souk tour",
      "Dhow cruise along Dubai Creek",
    ],
    includes: ["Flights", "5-star hotel", "Daily breakfast", "Airport transfers", "Desert safari"],
    itinerary: [
      { day: 1, title: "Arrival & Dubai Marina", description: "Check in to your luxury hotel, stroll Dubai Marina, and enjoy a waterfront dinner." },
      { day: 2, title: "Burj Khalifa & Downtown", description: "Visit Burj Khalifa observation deck, Dubai Mall, and the Dubai Fountain show." },
      { day: 3, title: "Desert Safari", description: "Dune bashing, camel ride, falconry display, and a traditional BBQ dinner under the stars." },
      { day: 4, title: "Culture & Gold Souk", description: "Dubai Frame, Al Fahidi historic district, Gold Souk, and Dhow Creek cruise." },
      { day: 5, title: "Beach & Departure", description: "Morning at Jumeirah Beach, last-minute shopping at duty-free, and airport transfer." },
    ],
    category: "Luxury",
    rating: 4.8,
    reviewCount: 214,
    badge: "New",
  },
];

export const categories = ["All", "Cultural", "Romance", "Adventure", "Luxury", "City Break"];
