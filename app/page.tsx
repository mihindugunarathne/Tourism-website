"use client";

import Hero from "@/components/Hero";
import DestinationCarousel from "@/components/DestinationCarousel";
import PackageCarousel from "@/components/PackageCarousel";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Headphones, Award, CreditCard, Compass, Map } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Travel with confidence. All our partners are vetted and fully insured.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our expert team is available round the clock, wherever you are in the world.",
    color: "text-teal-600 bg-teal-50",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognised as the Best Travel Agency by World Travel Awards 2024.",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: CreditCard,
    title: "Best Price",
    description: "Find a lower price? We'll match it — guaranteed, no questions asked.",
    color: "text-orange-600 bg-orange-50",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Why Choose Us */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-white/90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
              Why Wanderlust
            </span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Travel the World, Worry-Free
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              We handle every detail so you can focus on creating memories that last a lifetime.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Destinations Carousel */}
      <section className="py-24 relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=85')",
          }}
        />
        {/* Deep dark overlay with subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/95 via-gray-900/90 to-gray-950/95" />

        {/* Decorative orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-500/8 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative compass icon */}
        <div className="absolute top-10 right-10 opacity-5 pointer-events-none">
          <Compass className="w-48 h-48 text-white" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4">
              <span className="w-8 h-px bg-amber-400/60" />
              Trending Now
              <span className="w-8 h-px bg-amber-400/60" />
            </span>
            <h2 className="text-5xl font-extrabold text-white mb-5 leading-tight">
              Popular{" "}
              <span className="relative inline-block">
                Destinations
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-teal-400 rounded-full" />
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-base leading-relaxed">
              Hand-picked destinations loved by thousands of travellers around the world.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative z-10"
        >
          <DestinationCarousel />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center relative z-10"
        >
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber-400 text-gray-950 font-bold text-sm hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/30 transition-all duration-300"
          >
            View All Destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Featured Tour Packages Carousel */}
      <section className="py-24 relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=85')",
          }}
        />
        {/* Deep overlay — slightly different tint for visual separation */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-900/88 to-slate-950/95" />

        {/* Decorative orbs */}
        <div className="absolute top-0 right-1/3 w-80 h-80 bg-teal-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

        {/* Decorative map icon */}
        <div className="absolute bottom-10 left-10 opacity-5 pointer-events-none">
          <Map className="w-48 h-48 text-white" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 uppercase tracking-widest mb-4">
              <span className="w-8 h-px bg-teal-400/60" />
              Curated For You
              <span className="w-8 h-px bg-teal-400/60" />
            </span>
            <h2 className="text-5xl font-extrabold text-white mb-5 leading-tight">
              Featured Tour{" "}
              <span className="relative inline-block">
                Packages
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-amber-400 rounded-full" />
              </span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-base leading-relaxed">
              All-inclusive packages crafted by our travel experts — flights, hotels, and guided tours included.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative z-10"
        >
          <PackageCarousel />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center relative z-10"
        >
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-teal-400 text-gray-950 font-bold text-sm hover:bg-teal-300 hover:shadow-lg hover:shadow-teal-400/30 transition-all duration-300"
          >
            View All Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA */}
      <CTA />
    </>
  );
}

