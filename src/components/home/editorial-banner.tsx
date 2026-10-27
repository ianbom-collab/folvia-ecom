"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export function EditorialBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full h-[520px] sm:h-[620px] bg-neutral-900 flex items-center justify-center overflow-hidden">
      {/* Cinematic Image Reveal with scale 1.05 -> 1 */}
      <motion.div
        className="absolute inset-0"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
        transition={{ duration: 0.85, ease: EASING_EDITORIAL }}
      >
        <Image
          src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=2000&q=85"
          alt="Flat pack your daily carry"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/40" />

      {/* Editorial Text Reveal */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center text-white">
        <motion.span
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASING_EDITORIAL }}
          className="text-[11px] uppercase tracking-[0.25em] text-neutral-300 font-medium block mb-3"
        >
          Travel in Motion
        </motion.span>

        <motion.h2
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASING_EDITORIAL }}
          className="text-3xl sm:text-5xl font-light tracking-tight uppercase mb-4"
        >
          Flat Pack Your Daily Carry
        </motion.h2>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASING_EDITORIAL }}
          className="text-sm sm:text-base text-neutral-200 font-light mb-8 max-w-lg mx-auto leading-relaxed"
        >
          Streamline your commute with the A3 Daily Tote. Thoughtfully tailored with an integrated internal sleeve to secure your FOLVIA vessel upright.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15, margin: "0px 0px -30px 0px" }}
          transition={{ duration: 0.45, delay: 0.28, ease: EASING_EDITORIAL }}
        >
          <Link
            href="/products/folvia-daily-tote-a3"
            className="inline-block px-8 py-3.5 bg-white text-neutral-950 text-xs uppercase tracking-widest font-medium hover:bg-neutral-100 transition-colors shadow-md"
          >
            Shop A3 Daily Tote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
