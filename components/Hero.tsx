"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";

const EASE_OUT = "easeOut" as const;
const EASE_IN_OUT = "easeInOut" as const;
const EASE_LINEAR = "linear" as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

/* Floating particles */
const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 10 + 12,
  delay: Math.random() * 6,
  drift: Math.random() * 40 - 20,
}));

/* Slow-moving clouds */
const clouds = [
  { w: "w-80", h: "h-10", top: "top-[12%]", opacity: "bg-white/6", duration: 55, delay: 0 },
  { w: "w-56", h: "h-7",  top: "top-[22%]", opacity: "bg-white/4", duration: 70, delay: 10 },
  { w: "w-96", h: "h-12", top: "top-[40%]", opacity: "bg-white/5", duration: 45, delay: 5 },
  { w: "w-48", h: "h-6",  top: "top-[60%]", opacity: "bg-white/4", duration: 80, delay: 20 },
  { w: "w-64", h: "h-8",  top: "top-[75%]", opacity: "bg-white/5", duration: 60, delay: 15 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Background image ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=90')",
        }}
      />

      {/* ── Dark overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />

      {/* ══════════════════════════════════════
          LAYER 1 — Gradient waves (CSS anim)
      ══════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 h-64 opacity-30"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(56,189,248,0.15) 50%, rgba(20,184,166,0.25) 100%)",
            animation: "waveFloat 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48 opacity-20"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.2) 60%, rgba(56,189,248,0.3) 100%)",
            animation: "waveFloat 11s ease-in-out infinite reverse",
          }}
        />
      </div>

      {/* ══════════════════════════════════════
          LAYER 2 — Floating blurred orbs
      ══════════════════════════════════════ */}
      <motion.div
        animate={{ y: [0, -35, 0], x: [0, 18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: EASE_IN_OUT }}
        className="absolute top-16 left-8 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -22, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: EASE_IN_OUT, delay: 2 }}
        className="absolute bottom-20 right-8 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: EASE_IN_OUT, delay: 4 }}
        className="absolute top-1/3 right-1/4 w-60 h-60 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none"
      />

      {/* ══════════════════════════════════════
          LAYER 3 — Drifting clouds (Framer)
      ══════════════════════════════════════ */}
      {clouds.map((cloud, i) => (
        <motion.div
          key={i}
          animate={{ x: ["-15%", "115%"] }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: EASE_LINEAR,
            delay: cloud.delay,
          }}
          className={`absolute ${cloud.top} left-0 ${cloud.w} ${cloud.h} ${cloud.opacity} rounded-full blur-2xl pointer-events-none`}
        />
      ))}

      {/* ══════════════════════════════════════
          LAYER 4 — Floating particles (Framer)
      ══════════════════════════════════════ */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          animate={{
            y: [0, -p.drift * 2, 0],
            x: [0, p.drift, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: EASE_IN_OUT,
            delay: p.delay,
          }}
          className="absolute rounded-full bg-white/40 pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
        />
      ))}

      {/* ══════════════════════════════════════
          CONTENT
      ══════════════════════════════════════ */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-8 text-center py-32">

        {/* Badge */}
        <motion.div
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/25 text-white/80 text-sm font-medium mb-8"
        >
          <Compass className="w-4 h-4 text-teal-300" />
          Your next adventure starts here
        </motion.div>

        {/* Heading */}
        <motion.h1
          {...fadeUp(0.15)}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight"
        >
          Explore the World{" "}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-300 to-indigo-300">
              With Us
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE_OUT }}
              className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full origin-left"
            />
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          {...fadeUp(0.3)}
          className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Discover beautiful destinations and unforgettable experiences.
          <br className="hidden sm:block" />
          Let us craft the journey you&apos;ve always dreamed of.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeUp(0.45)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/destinations"
            className="group flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold text-base shadow-2xl shadow-blue-900/40 hover:shadow-blue-500/40 hover:scale-105 transition-all duration-300"
          >
            Explore Destinations
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/packages"
            className="group flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold text-base hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            View Tour Packages
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-20 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs tracking-[0.2em] uppercase">Scroll to discover</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: EASE_IN_OUT }}
            className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* Wave keyframes */}
      <style jsx>{`
        @keyframes waveFloat {
          0%, 100% { transform: translateY(0px) scaleX(1); }
          50%       { transform: translateY(-18px) scaleX(1.03); }
        }
      `}</style>
    </section>
  );
}
