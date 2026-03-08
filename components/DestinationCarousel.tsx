"use client";

import { useRef, useEffect, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "@/data/destinations";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

const taglines: Record<string, string> = {
  bali:           "Temples, rice terraces & tropical bliss",
  santorini:      "Whitewashed cliffs above the Aegean Sea",
  kyoto:          "Ancient culture wrapped in cherry blossoms",
  maldives:       "Overwater villas in turquoise paradise",
  paris:          "Romance, art & the Eiffel Tower at dusk",
  "new-york":     "The city that never sleeps",
  "machu-picchu": "Lost Incan citadel in the clouds",
  dubai:          "Futuristic skylines & desert adventures",
};

const regions: Record<string, string> = {
  bali:           "#South_Asia",
  santorini:      "#Europe",
  kyoto:          "#East_Asia",
  maldives:       "#Indian_Ocean",
  paris:          "#Europe",
  "new-york":     "#North_America",
  "machu-picchu": "#Central_America",
  dubai:          "#Middle_East",
};

export default function DestinationCarousel() {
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
        pagination={{ clickable: true, el: ".dest-pagination" }}
        onSwiper={setSwiperInstance}
        className="w-full py-10"
      >
        {destinations.map((dest) => (
          <SwiperSlide key={dest.id} style={{ width: "290px", maxWidth: "82vw" }}>
            <Link href="/destinations" className="block group">
              {/* Tall portrait card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl"
                   style={{ height: "470px" }}>
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="320px"
                />
                {/* Dark gradient overlay — heavier at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

                {/* Category tag — top centre */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium tracking-wide">
                    {regions[dest.id] ?? "#Travel"}
                  </span>
                </div>

                {/* Name + tagline — bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-2xl font-extrabold text-white uppercase leading-tight mb-2 drop-shadow-lg">
                    {dest.name}
                  </h3>
                  {/* Short divider line */}
                  <div className="w-8 h-0.5 bg-white/60 mb-2" />
                  <p className="text-white/80 text-sm leading-snug">
                    {taglines[dest.id] ?? dest.description.slice(0, 55) + "…"}
                  </p>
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
      <div className="dest-pagination flex justify-center gap-2 mt-4
        [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:h-2
        [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/30
        [&_.swiper-pagination-bullet-active]:bg-white [&_.swiper-pagination-bullet-active]:w-6" />
    </div>
  );
}

