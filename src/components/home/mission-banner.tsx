"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export function MissionBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full h-[520px] sm:h-[600px] bg-neutral-900 flex items-center justify-center overflow-hidden">
      {/* Background with cinematic scale reveal */}
      <motion.div
        className="absolute inset-0"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
        transition={{ duration: 0.85, ease: EASING_EDITORIAL }}
      >
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85"
          alt="FOLVIA Studio Surabaya craft"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/45" />

      {/* Text Content Reveal */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center text-white">
        <motion.span
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASING_EDITORIAL }}
          className="text-[11px] uppercase tracking-[0.25em] text-neutral-300 font-medium block mb-3"
        >
          Sustainable Footprint
        </motion.span>

        <motion.h2
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASING_EDITORIAL }}
          className="text-3xl sm:text-5xl font-light tracking-tight uppercase mb-4"
        >
          A Mission in Every Vessel
        </motion.h2>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASING_EDITORIAL }}
          className="text-sm sm:text-base text-neutral-200 font-light mb-8 max-w-lg mx-auto leading-relaxed"
        >
          Through planar geometry and lifetime-grade materials, FOLVIA has diverted over 100,000 single-use bottles from Indonesian coastlines. Less noise. More living.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.45, delay: 0.28, ease: EASING_EDITORIAL }}
        >
          <Link
            href="/about"
            className="inline-block px-8 py-3.5 bg-white text-neutral-950 text-xs uppercase tracking-widest font-medium hover:bg-neutral-100 transition-colors shadow-md"
          >
            The FOLVIA Story
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
