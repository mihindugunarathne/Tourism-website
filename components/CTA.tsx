"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background image — sunset beach with palm silhouettes */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=85')",
        }}
      />
      {/* Warm golden overlay matching hero palette */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 via-amber-800/70 to-teal-900/80" />

      {/* Decorative blurred blobs */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 leading-tight">
            Ready for Your Next Adventure?
          </h2>

          <p className="text-lg text-white/70 mb-10">
            Book your dream vacation with us today.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="inline-block"
          >
            <Link
              href="/packages"
              className="inline-flex items-center gap-3 px-9 py-4 rounded-2xl bg-white text-amber-700 text-base font-bold shadow-2xl hover:shadow-amber-200/30 transition-shadow duration-300"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
