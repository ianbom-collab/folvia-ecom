"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4">
      {/* Thumbnail strip */}
      {images.length > 1 && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: EASING_EDITORIAL }}
          className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-none"
        >
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`relative w-18 h-18 sm:w-20 sm:h-20 bg-neutral-100 shrink-0 border transition-all ${
                activeIndex === idx
                  ? "border-neutral-900 ring-1 ring-neutral-900"
                  : "border-transparent hover:border-neutral-300 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </motion.div>
      )}

      {/* Main Large Image Frame */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASING_EDITORIAL }}
        className="relative flex-1 aspect-[4/5] bg-neutral-100 overflow-hidden group"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.2 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.22, ease: EASING_EDITORIAL }}
            className="absolute inset-0"
          >
            <Image
              src={images[activeIndex] || images[0]}
              alt={`${productName} - Image ${activeIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white text-neutral-800 transition-colors opacity-0 group-hover:opacity-100 shadow-sm z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white text-neutral-800 transition-colors opacity-0 group-hover:opacity-100 shadow-sm z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Counter indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 px-2 py-1 bg-white/80 text-[11px] font-mono text-neutral-800 backdrop-blur-xs z-10">
            {activeIndex + 1} / {images.length}
          </div>
        )}
      </motion.div>
    </div>
  );
}
