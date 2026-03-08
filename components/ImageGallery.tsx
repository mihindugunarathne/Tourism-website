"use client";

import { useState } from "react";
import Image from "next/image";
import { Tag } from "lucide-react";

interface ImageGalleryProps {
  image: string;
  title: string;
  category: string;
}

function getGalleryImages(image: string) {
  return [
    image,
    image.replace("w=800", "w=801"),
    image.replace("w=800", "w=802"),
    image.replace("w=800", "w=803"),
  ];
}

export default function ImageGallery({ image, title, category }: ImageGalleryProps) {
  const [activeImg, setActiveImg] = useState(0);
  const gallery = getGalleryImages(image);

  return (
    <div>
      {/* Main image */}
      <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-lg mb-3">
        <Image
          src={gallery[activeImg]}
          alt={title}
          fill
          className="object-cover transition-all duration-500"
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
        />
        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm text-gray-800 text-xs font-semibold shadow">
          <Tag className="w-3 h-3 text-blue-600" />
          {category}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3">
        {gallery.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveImg(i)}
            className={`relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
              activeImg === i
                ? "border-blue-600 shadow-md"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={img}
              alt={`Gallery ${i + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
