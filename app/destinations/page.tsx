"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import CTA from "@/components/CTA";
import { destinations } from "@/data/destinations";

export default function DestinationsPage() {
  const [search, setSearch] = useState("");

  const filtered = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1920&q=85')",
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-800/70 to-teal-900/80" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/80 text-sm font-medium mb-5">
              <MapPin className="w-4 h-4 text-white" />
              Explore the Globe
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4 leading-tight">
              Our Destinations
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
              From tropical beaches to ancient cities — discover the world&apos;s most
              breathtaking places.
            </p>

            {/* Search bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search destinations..."
                className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm placeholder-gray-400 shadow-xl outline-none focus:ring-2 focus:ring-blue-300 transition"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <>
              <p className="text-sm text-gray-400 mb-8">
                Showing{" "}
                <span className="font-semibold text-gray-700">{filtered.length}</span>{" "}
                destination{filtered.length !== 1 ? "s" : ""}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map((dest, i) => (
                  <motion.div
                    key={dest.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ scale: 1.03 }}
                    className="rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Country badge */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-gray-800 text-xs font-semibold shadow">
                        <MapPin className="w-3 h-3 text-blue-600" />
                        {dest.country}
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {dest.name}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">
                        {dest.description}
                      </p>
                      <Link
                        href="/destinations"
                        className="block w-full text-center px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors duration-200"
                      >
                        View Details
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No destinations found</h3>
              <p className="text-gray-400 text-sm">
                Try a different search term.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <CTA />
    </>
  );
}
