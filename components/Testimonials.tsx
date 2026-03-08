"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
    review:
      "An absolutely incredible experience! Every detail of our Bali trip was perfectly arranged. The guides were knowledgeable and warm, and the itinerary struck the perfect balance between adventure and relaxation. Already planning our next trip!",
  },
  {
    id: 2,
    name: "James Thompson",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    review:
      "We celebrated our anniversary in Santorini and it was beyond perfect. The private sunset yacht cruise was the highlight of our holiday. TravelExplorer truly understands what luxury travel means — flawless from start to finish.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
    review:
      "The Maldives package exceeded every single expectation. Waking up to turquoise water from our overwater villa, the diving excursions, the spa — it was the most luxurious and relaxing trip I have ever taken in my life.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background image — tropical beach at golden hour */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1920&q=85')",
        }}
      />
      {/* Deep overlay so cards stay legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/90 via-blue-900/85 to-blue-950/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-semibold text-teal-300 uppercase tracking-wider mb-3">
            Traveler Stories
          </span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-base">
            Real experiences from real people who trusted us with their dream holidays.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-7 hover:bg-white/15 transition-all duration-300 flex flex-col gap-5 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/20" />

              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-white/80 text-sm leading-relaxed flex-1">
                &ldquo;{t.review}&rdquo;
              </p>

              <div className="border-t border-white/15" />

              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-teal-400/50"
                />
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-white/50">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
