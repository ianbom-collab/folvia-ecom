"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { collections } from "@/data/collections";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export function CollectionSlider() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 28, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.55,
        ease: EASING_EDITORIAL,
      },
    },
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-neutral-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Controls */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.5, ease: EASING_EDITORIAL }}
          className="flex items-center justify-between mb-8 sm:mb-12"
        >
          <div>
            <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block mb-1">
              Curated Profiles
            </span>
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-neutral-900 uppercase">
              Shop by Collection
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll collections left"
              className="p-2 border border-neutral-300 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll collections right"
              className="p-2 border border-neutral-300 hover:border-neutral-900 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Scrollable Container with Staggered Card Cascade */}
        <motion.div
          ref={scrollContainerRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08, margin: "0px 0px -40px 0px" }}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
        >
          {collections.map((col) => (
            <motion.div key={col.id} variants={cardVariants} className="flex-none snap-start">
              <Link
                href={`/collections/${col.slug}`}
                className="group flex flex-col w-[260px] sm:w-[300px]"
              >
                <div className="relative aspect-square bg-neutral-100 overflow-hidden mb-4 border border-neutral-200">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                </div>
                <div className="text-center">
                  <h3 className="text-sm font-medium text-neutral-900 uppercase tracking-wider group-hover:underline">
                    {col.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    {col.productCount} {col.productCount === 1 ? "Product" : "Products"}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
