"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  DollarSign,
  Plane,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import CTA from "@/components/CTA";
import { categories as packageCategories, packages } from "@/data/packages";

type SortOption = "recommended" | "price-low" | "duration-short" | "rating-high";

const benefits = [
  "Flexible planning",
  "Local guide support",
  "Curated stays & transport",
];

export default function PackagesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const filtered = useMemo(() => {
    const base = packages.filter((pkg) => {
      const matchesSearch =
        pkg.title.toLowerCase().includes(search.toLowerCase()) ||
        pkg.destination.toLowerCase().includes(search.toLowerCase()) ||
        pkg.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = activeCategory === "All" || pkg.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    const sorted = [...base];

    switch (sortBy) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "duration-short":
        sorted.sort((a, b) => a.duration - b.duration);
        break;
      case "rating-high":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge)));
        break;
    }

    return sorted;
  }, [search, activeCategory, sortBy]);

  const spotlight = filtered[0] ?? packages[0];

  return (
    <>
      <section className="pt-28 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-blue-950/70 to-cyan-950/75" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/85 text-sm font-medium mb-6">
              <Plane className="w-4 h-4 text-cyan-300" />
              Luxury escapes, romantic retreats, and adventure itineraries
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-5">
              Browse packages built for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-amber-300">
                unforgettable trips
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl leading-relaxed mb-8">
              Compare premium itineraries with pricing, duration, highlights, and traveler
              ratings in one modern booking-style view.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <p className="text-2xl font-bold text-white">{packages.length}</p>
                <p className="text-sm text-white/65">Curated package options</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <p className="text-2xl font-bold text-white">
                  {Math.round(packages.reduce((sum, pkg) => sum + pkg.duration, 0) / packages.length)}
                  d
                </p>
                <p className="text-sm text-white/65">Average trip duration</p>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
                <p className="text-2xl font-bold text-white">
                  {(
                    packages.reduce((sum, pkg) => sum + pkg.rating, 0) / packages.length
                  ).toFixed(1)}
                </p>
                <p className="text-sm text-white/65">Average traveler rating</p>
              </div>
            </div>

            <div className="rounded-3xl bg-white/12 backdrop-blur-xl border border-white/15 p-4 sm:p-5 shadow-2xl shadow-slate-950/30">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_auto] gap-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by package name, destination, or category..."
                    className="w-full pl-11 pr-5 py-4 rounded-2xl bg-white text-slate-800 text-sm placeholder-slate-400 outline-none focus:ring-2 focus:ring-cyan-300 transition"
                  />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {packageCategories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`shrink-0 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                        activeCategory === category
                          ? "bg-cyan-400 text-slate-950 shadow-lg"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-2xl bg-white text-slate-800 text-sm font-medium px-4 py-4 outline-none focus:ring-2 focus:ring-cyan-300"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Lowest price</option>
                  <option value="duration-short">Shortest duration</option>
                  <option value="rating-high">Highest rating</option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative overflow-hidden rounded-[28px] bg-slate-950 text-white min-h-[480px]"
            >
              <Image
                src={spotlight.image}
                alt={spotlight.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
              <div className="relative h-full p-8 flex flex-col justify-end">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Editor&apos;s pick
                  </span>
                  <span className="px-3 py-1 rounded-full bg-cyan-400 text-slate-950 text-xs font-bold">
                    {spotlight.category}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">{spotlight.title}</h2>
                <p className="text-white/70 mb-5">{spotlight.destination}</p>
                <p className="text-white/70 leading-relaxed mb-6 max-w-xl">
                  {spotlight.description}
                </p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-3">
                    <p className="text-xs text-white/50 uppercase tracking-[0.15em] mb-1">Duration</p>
                    <p className="font-bold">{spotlight.duration} days</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-3">
                    <p className="text-xs text-white/50 uppercase tracking-[0.15em] mb-1">Rating</p>
                    <p className="font-bold">{spotlight.rating} / 5</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/10 p-3">
                    <p className="text-xs text-white/50 uppercase tracking-[0.15em] mb-1">From</p>
                    <p className="font-bold">${spotlight.price.toLocaleString()}</p>
                  </div>
                </div>
                <Link
                  href={`/packages/${spotlight.id}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-bold text-sm hover:from-cyan-300 hover:to-teal-300 shadow-lg shadow-cyan-500/25 transition-all w-fit"
                >
                  View package details
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
            >
              <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
                <ShieldCheck className="w-9 h-9 text-cyan-700 mb-4" />
                <h3 className="text-lg font-bold text-slate-950 mb-2">Trust & support</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Booking-friendly packages with expert planning and traveler-first support.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-amber-50 to-white p-6">
                <DollarSign className="w-9 h-9 text-amber-600 mb-4" />
                <h3 className="text-lg font-bold text-slate-950 mb-2">Transparent pricing</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Compare starting prices, durations, and value at a glance.
                </p>
              </div>
              <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white sm:col-span-2 xl:col-span-1">
                <p className="text-sm font-semibold text-white/55 mb-3">Smart filtering</p>
                <p className="text-lg font-bold mb-2">Shortlist packages faster.</p>
                <p className="text-sm text-white/60 leading-relaxed">
                  Filter by category, sort by price or rating, and compare rich card details.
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
                Compare packages
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-2">
                Find the right itinerary
              </h2>
              <p className="text-slate-500 max-w-2xl">
                Booking-focused cards now show category, reviews, highlights, group size, and
                pricing in a cleaner premium layout.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 shadow-sm">
              <p className="text-sm text-slate-500">
                Showing <span className="font-bold text-slate-900">{filtered.length}</span>{" "}
                package{filtered.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
              {filtered.map((pkg, index) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="group rounded-[28px] overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm text-slate-900 text-xs font-semibold shadow">
                        {pkg.category}
                      </span>
                      {pkg.badge && (
                        <span className="px-3 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold shadow">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-sm text-white text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      {pkg.rating}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white/65 text-sm mb-1">{pkg.destination}</p>
                      <h3 className="text-2xl font-extrabold text-white line-clamp-2">{pkg.title}</h3>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Clock3 className="w-4 h-4 text-cyan-700" />
                        {pkg.duration} days
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Users className="w-4 h-4 text-cyan-700" />
                        Up to {pkg.groupSize}
                      </div>
                    </div>

                    <p className="text-slate-500 leading-relaxed mb-5 line-clamp-3">
                      {pkg.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {pkg.highlights.slice(0, 3).map((highlight) => (
                        <div key={highlight} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-cyan-700 mt-0.5 shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-5 border-t border-slate-100">
                      <div className="flex items-end justify-between gap-4 mb-5">
                        <div>
                          <p className="text-sm text-slate-400 line-through">
                            ${pkg.originalPrice.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-emerald-600" />
                            <span className="text-3xl font-extrabold text-emerald-600">
                              {pkg.price.toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500">per traveler</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-1">
                            Includes
                          </p>
                          <p className="text-sm font-bold text-slate-900">
                            {pkg.includes.length} perks
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/packages/${pkg.id}`}
                        className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm font-bold hover:from-cyan-600 hover:to-teal-600 shadow-lg shadow-cyan-500/20 transition-all"
                      >
                        View details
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
              <h3 className="text-2xl font-bold text-slate-950 mb-2">No packages found</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Try a different keyword, category, or sorting option to discover more trips.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl bg-white border border-slate-200 px-5 py-4 flex items-center gap-3 shadow-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-cyan-700" />
                <span className="text-sm font-medium text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
