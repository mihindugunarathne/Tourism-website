export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  priceFrom: number;
  tags: string[];
  featured: boolean;
}

export const destinations: Destination[] = [
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    description:
      "A tropical paradise of lush rice terraces, ancient temples, world-class surf breaks, and vibrant arts scene.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    rating: 4.9,
    reviewCount: 3420,
    priceFrom: 899,
    tags: ["Beach", "Culture", "Wellness"],
    featured: true,
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    description:
      "Iconic white-washed buildings perched on volcanic cliffs overlooking the stunning Aegean Sea.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    rating: 4.8,
    reviewCount: 2890,
    priceFrom: 1299,
    tags: ["Romance", "Beach", "Architecture"],
    featured: true,
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    description:
      "Japan's cultural heart with thousands of classical Buddhist temples, gardens, and geisha districts.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    rating: 4.9,
    reviewCount: 4110,
    priceFrom: 1150,
    tags: ["Culture", "History", "Nature"],
    featured: true,
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    continent: "Asia",
    description:
      "Crystal-clear turquoise waters, overwater bungalows, and pristine coral reefs make this a bucket-list destination.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    rating: 4.9,
    reviewCount: 1980,
    priceFrom: 2499,
    tags: ["Luxury", "Beach", "Diving"],
    featured: true,
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    continent: "Europe",
    description:
      "The City of Light dazzles with the Eiffel Tower, world-renowned cuisine, fashion, and timeless art.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    rating: 4.7,
    reviewCount: 5600,
    priceFrom: 999,
    tags: ["Romance", "Art", "Food"],
    featured: false,
  },
  {
    id: "new-york",
    name: "New York",
    country: "USA",
    continent: "Americas",
    description:
      "The city that never sleeps offers iconic skylines, Broadway shows, diverse neighbourhoods, and world-class dining.",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    rating: 4.7,
    reviewCount: 7200,
    priceFrom: 799,
    tags: ["City", "Culture", "Food"],
    featured: false,
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu",
    country: "Peru",
    continent: "Americas",
    description:
      "Ancient Incan citadel set high in the Andes, shrouded in mist and mystery — a true wonder of the world.",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    rating: 4.8,
    reviewCount: 2340,
    priceFrom: 1399,
    tags: ["Adventure", "History", "Hiking"],
    featured: false,
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    continent: "Middle East",
    description:
      "A futuristic metropolis of record-breaking architecture, luxury shopping, and endless desert adventures.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    rating: 4.6,
    reviewCount: 3890,
    priceFrom: 1099,
    tags: ["Luxury", "City", "Shopping"],
    featured: false,
  },
];

export const continents = ["All", "Asia", "Europe", "Americas", "Middle East", "Africa"];
