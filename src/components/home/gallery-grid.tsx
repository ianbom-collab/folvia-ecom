"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export function GalleryGrid() {
  const shouldReduceMotion = useReducedMotion();

  const tiles = [
    {
      title: "Steel Series",
      subtitle: "Insulated Double-Wall Vessels",
      href: "/collections/steel-collection",
      image: "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Carry Accessories",
      subtitle: "Artisan Leather Straps & Turned Lids",
      href: "/collections/carry-accessories",
      image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Compact Editions",
      subtitle: "Pocket Geometry for Urban Commutes",
      href: "/collections/compact-collection",
      image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Gift Sets & Bundles",
      subtitle: "Curated Flagship Suites",
      href: "/collections/gift-sets",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.55, ease: EASING_EDITORIAL }}
          className="text-center max-w-xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
            Form &amp; Function
          </span>
          <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900">
            Crafted For Every Routine
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {tiles.map((tile, idx) => (
            <motion.div
              key={tile.title}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, scale: 0.98 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.6,
                delay: shouldReduceMotion ? 0 : (idx % 2) * 0.08,
                ease: EASING_EDITORIAL,
              }}
            >
              <Link
                href={tile.href}
                className="group relative h-[380px] sm:h-[460px] overflow-hidden bg-neutral-200 flex flex-col justify-end p-8 border border-neutral-200 block"
              >
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="relative z-10 text-white">
                  <span className="text-xs uppercase tracking-widest text-neutral-300 font-medium block mb-1">
                    {tile.subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-white mb-4">
                    {tile.title}
                  </h3>
                  <span className="inline-block text-xs uppercase tracking-wider border-b border-white pb-0.5 group-hover:border-neutral-300 transition-colors">
                    Explore Now
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
