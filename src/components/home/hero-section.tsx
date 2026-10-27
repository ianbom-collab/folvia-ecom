"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full h-[82vh] min-h-[580px] max-h-[880px] bg-neutral-900 flex items-center justify-center overflow-hidden">
      {/* Background Editorial Image with Scale & Opacity reveal */}
      <motion.div
        className="absolute inset-0"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASING_EDITORIAL }}
      >
        <Image
          src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=2000&q=85"
          alt="FOLVIA Minimalist Hydration"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
      </motion.div>

      {/* Subtle overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/30" />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <motion.span
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASING_EDITORIAL }}
          className="inline-block text-[11px] sm:text-xs uppercase tracking-[0.3em] font-medium text-neutral-300 mb-4"
        >
          Everyday Essentials, Reimagined
        </motion.span>

        <motion.h1
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASING_EDITORIAL }}
          className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white mb-6 uppercase"
        >
          Designed to Move With You.
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASING_EDITORIAL }}
          className="text-sm sm:text-base text-neutral-200 max-w-xl mx-auto mb-8 font-light leading-relaxed"
        >
          Planar hydration vessels engineered to slip seamlessly alongside notebooks, laptops, and everyday carry.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32, ease: EASING_EDITORIAL }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/shop"
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-neutral-950 text-xs uppercase tracking-widest font-medium hover:bg-neutral-100 transition-colors shadow-lg"
          >
            Explore Collection
          </Link>
          <Link
            href="/discover"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white/80 text-white text-xs uppercase tracking-widest font-medium hover:bg-white hover:text-neutral-950 transition-colors"
          >
            Our Philosophy
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
