"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, DollarSign, Search } from "lucide-react";
import CTA from "@/components/CTA";
import { packages } from "@/data/packages";

export default function PackagesPage() {
  const [search, setSearch] = useState("");

  const filtered = packages.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.destination.toLowerCase().includes(search.toLowerCase())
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
              "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=85')",
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/80 via-blue-900/70 to-blue-900/85" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/80 text-sm font-medium mb-5">
              ✈️ Curated Travel Packages
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4 leading-tight">
              Tour Packages
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">
              Hand-crafted itineraries with flights, hotels, and guided tours all included.
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search packages or destinations..."
                className="w-full pl-11 pr-5 py-3.5 rounded-2xl bg-white text-gray-800 text-sm placeholder-gray-400 shadow-xl outline-none focus:ring-2 focus:ring-blue-300 transition"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length > 0 ? (
            <>
              <p className="text-sm text-gray-400 mb-8">
                Showing{" "}
                <span className="font-semibold text-gray-700">{filtered.length}</span>{" "}
                package{filtered.length !== 1 ? "s" : ""}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map((pkg, i) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    whileHover={{ scale: 1.03 }}
                    className="rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Duration badge */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm text-gray-800 text-xs font-semibold shadow">
                        <Clock className="w-3 h-3 text-blue-600" />
                        {pkg.duration} Days
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-5 flex flex-col flex-1">
                      {/* Name */}
                      <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
                        {pkg.title}
                      </h3>

                      {/* Price */}
                      <div className="flex items-center gap-1 mb-3">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-xl font-extrabold text-green-600">
                          {pkg.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-400">/ person</span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2 flex-1">
                        {pkg.description}
                      </p>

                      {/* View Details button */}
                      <Link
                        href={`/packages/${pkg.id}`}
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
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No packages found</h3>
              <p className="text-gray-400 text-sm">Try a different search term.</p>
            </div>
          )}
        </div>
      </section>

      <CTA />
    </>
  );
}
