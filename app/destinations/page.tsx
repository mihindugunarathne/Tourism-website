"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
} from "lucide-react";
import CTA from "@/components/CTA";
import { continents, destinations } from "@/data/destinations";

export default function DestinationsPage() {
  const [search, setSearch] = useState("");
  const [activeContinent, setActiveContinent] = useState("All");

  const filtered = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesSearch =
        destination.name.toLowerCase().includes(search.toLowerCase()) ||
        destination.country.toLowerCase().includes(search.toLowerCase()) ||
        destination.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));

      const matchesContinent =
        activeContinent === "All" || destination.continent === activeContinent;

      return matchesSearch && matchesContinent;
    });
  }, [search, activeContinent]);

  const spotlight = filtered[0] ?? destinations[0];
  const featuredCount = filtered.filter((destination) => destination.featured).length;

  return (
    <>
      <section className="pt-28 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-cyan-950/70 to-teal-900/80" />
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/85 text-sm font-medium mb-6">
              <Compass className="w-4 h-4 text-cyan-300" />
              Curated places for every kind of traveler
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-5">
              Discover your next{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-amber-300">
                dream destination
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed mb-8">
              Browse island escapes, cultural capitals, and once-in-a-lifetime adventures
              through a cleaner, more immersive travel experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <p className="text-2xl font-bold text-white">{destinations.length}+</p>
                <p className="text-sm text-white/65">Curated destinations</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <p className="text-2xl font-bold text-white">{continents.length - 1}</p>
                <p className="text-sm text-white/65">Regions to explore</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <p className="text-2xl font-bold text-white">{featuredCount}</p>
                <p className="text-sm text-white/65">Featured editor picks</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white/12 backdrop-blur-xl border border-white/15 p-4 sm:p-5 shadow-2xl shadow-slate-950/30">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by destination, country, or vibe..."
                    className="w-full pl-11 pr-5 py-4 rounded-2xl bg-white text-slate-800 text-sm placeholder-slate-400 outline-none focus:ring-2 focus:ring-cyan-300 transition"
                  />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {continents.map((continent) => (
                    <button
                      key={continent}
                      type="button"
                      onClick={() => setActiveContinent(continent)}
                      className={`shrink-0 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                        activeContinent === continent
                          ? "bg-cyan-400 text-slate-950 shadow-lg"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {continent}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1.85fr] gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[28px] bg-slate-950 text-white min-h-[460px]"
            >
              <Image
                src={spotlight.image}
                alt={spotlight.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
              <div className="relative h-full p-8 flex flex-col justify-end">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/80 text-xs font-semibold mb-4 w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Destination Spotlight
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">{spotlight.name}</h2>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-4">
                  <MapPin className="w-4 h-4 text-cyan-300" />
                  {spotlight.country} · {spotlight.continent}
                </div>
                <p className="text-white/70 leading-relaxed mb-6 max-w-xl">
                  {spotlight.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {spotlight.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45 mb-1">
                      Starting from
                    </p>
                    <p className="text-2xl font-extrabold text-amber-300">
                      ${spotlight.priceFrom.toLocaleString()}
                    </p>
                  </div>
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-bold text-sm hover:from-cyan-300 hover:to-teal-300 shadow-lg shadow-cyan-500/25 transition-all"
                  >
                    Explore packages
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-500 mb-3">Top-rated escapes</p>
                <p className="text-4xl font-extrabold text-slate-950 mb-2">
                  {filtered.filter((destination) => destination.rating >= 4.8).length}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Highly rated destinations travelers keep coming back to.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-cyan-50 to-white p-6">
                <p className="text-sm font-semibold text-slate-500 mb-3">Average review score</p>
                <p className="text-4xl font-extrabold text-slate-950 mb-2">
                  {(
                    filtered.reduce((sum, destination) => sum + destination.rating, 0) /
                    filtered.length
                  ).toFixed(1)}
                </p>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Based on thousands of traveler reviews across the collection.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white">
                <p className="text-sm font-semibold text-white/60 mb-3">Browse smarter</p>
                <p className="text-lg font-bold mb-2">Use filters to narrow your perfect match.</p>
                <p className="text-sm text-white/60 leading-relaxed">
                  Search by place, explore by region, and compare vibes from each card.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 mb-3">
                <SlidersHorizontal className="w-4 h-4" />
                Refined browsing
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-2">
                Explore all destinations
              </h2>
              <p className="text-slate-500 max-w-2xl">
                Rich destination cards with ratings, quick tags, and pricing to help you scan
                options faster.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 shadow-sm">
              <p className="text-sm text-slate-500">
                Showing <span className="font-bold text-slate-900">{filtered.length}</span>{" "}
                destination{filtered.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
              {filtered.map((destination, index) => (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group rounded-[28px] overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300"
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-slate-900 text-xs font-semibold shadow">
                      <MapPin className="w-3.5 h-3.5 text-cyan-700" />
                      {destination.country}
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-sm text-white text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      {destination.rating}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white/65 text-sm mb-1">{destination.continent}</p>
                      <h3 className="text-2xl font-extrabold text-white">{destination.name}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-slate-500 leading-relaxed mb-5 line-clamp-3">
                      {destination.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {destination.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-1">
                          From
                        </p>
                        <p className="text-2xl font-extrabold text-slate-950">
                          ${destination.priceFrom.toLocaleString()}
                        </p>
                      </div>
                      <Link
                        href="/packages"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm font-bold hover:from-cyan-600 hover:to-teal-600 shadow-lg shadow-cyan-500/20 transition-all"
                      >
                        View packages
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-[32px] bg-white border border-slate-200 py-24 px-6 text-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-700 mx-auto mb-5 flex items-center justify-center">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-950 mb-2">No destinations found</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Try a different keyword or switch back to another region filter.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTA />
    </>
  );
}
