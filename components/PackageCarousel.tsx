"use client";

import { useRef, useEffect, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { packages } from "@/data/packages";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

const taglines: Record<string, string> = {
  "bali-7d":      "Temples, volcanoes & Seminyak sunsets",
  "santorini-5d": "Romance on the edge of the caldera",
  "kyoto-10d":    "Cherry blossoms & ten thousand torii",
  "maldives-6d":  "Overwater villas & crystal lagoons",
  "peru-8d":      "Trek the Inca Trail to the Sun Gate",
  "paris-4d":     "Eiffel Tower, Louvre & Seine by night",
  "dubai-5d":     "Skyscrapers, deserts & the City of Gold",
};

const categories: Record<string, string> = {
  "bali-7d":      "#Cultural",
  "santorini-5d": "#Romantic",
  "kyoto-10d":    "#Heritage",
  "maldives-6d":  "#Luxury",
  "peru-8d":      "#Adventure",
  "paris-4d":     "#City_Break",
  "dubai-5d":     "#Luxury",
};

export default function PackageCarousel() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (!swiperInstance) return;
    const nav = swiperInstance.params.navigation;
    if (nav && typeof nav !== "boolean") {
      nav.prevEl = prevRef.current;
      nav.nextEl = nextRef.current;
      swiperInstance.navigation.destroy();
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  return (
    <div className="relative w-full select-none">
      <Swiper
        modules={[EffectCoverflow, Navigation, Pagination]}
        effect="coverflow"
        grabCursor
        centeredSlides
        slidesPerView="auto"
        slidesPerGroup={1}
        loop
        autoplay={false}
        slideToClickedSlide
        speed={600}
        coverflowEffect={{
          rotate: 0,
          stretch: 80,
          depth: 280,
          modifier: 1,
          slideShadows: true,
        }}
        navigation={{ prevEl: null, nextEl: null }}
        pagination={{ clickable: true, el: ".pkg-pagination" }}
        onSwiper={setSwiperInstance}
        className="w-full py-10"
      >
        {packages.map((pkg) => (
          <SwiperSlide key={pkg.id} style={{ width: "290px", maxWidth: "82vw" }}>
            <Link href={`/packages/${pkg.id}`} className="block group">
              {/* Tall portrait card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl"
                   style={{ height: "470px" }}>
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="320px"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

                {/* Category tag — top centre */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium tracking-wide">
                    {categories[pkg.id] ?? "#Tour"}
                  </span>
                </div>

                {/* Duration badge — top right */}
                <div className="absolute top-4 right-4">
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/90 text-white text-xs font-bold shadow">
                    {pkg.duration}d
                  </span>
                </div>

                {/* Name + tagline + price — bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-extrabold text-white uppercase leading-tight mb-2 drop-shadow-lg">
                    {pkg.title}
                  </h3>
                  <div className="w-8 h-0.5 bg-white/60 mb-2" />
                  <p className="text-white/80 text-sm leading-snug mb-3">
                    {taglines[pkg.id] ?? pkg.description.slice(0, 55) + "…"}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-amber-300 text-sm font-bold">
                    from ${pkg.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation arrows */}
      <button
        ref={prevRef}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors duration-200"
        aria-label="Previous"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        ref={nextRef}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors duration-200"
        aria-label="Next"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination dots */}
      <div className="pkg-pagination flex justify-center gap-2 mt-4
        [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:h-2
        [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/30
        [&_.swiper-pagination-bullet-active]:bg-white [&_.swiper-pagination-bullet-active]:w-6" />
    </div>
  );
}

