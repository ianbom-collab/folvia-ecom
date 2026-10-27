import Link from "next/link";
import Image from "next/image";
import { collections } from "@/data/collections";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";

export const metadata = {
  title: "Collections | FOLVIA Minimalist Hydration",
  description: "Browse curated FOLVIA categories: Everyday Bottles, Steel Collection, Compact Editions, Travel Essentials, Accessories, and Gift Sets.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-white min-h-screen py-12 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Soft Fade-up */}
        <Reveal direction="up" duration={0.55} threshold={0.1} className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
            Curated Categories
          </span>
          <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-tight text-neutral-900 mb-4">
            Collections
          </h1>
          <p className="text-sm sm:text-base text-neutral-500 font-light leading-relaxed">
            Every collection is formulated around specific movement routines — from desk work and daily transit to cross-country travel.
          </p>
        </Reveal>

        {/* Collections Grid with Cascading Stagger */}
        <StaggerContainer
          staggerInterval={0.07}
          delayChildren={0.04}
          threshold={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {collections.map((col) => (
            <StaggerItem key={col.id} distance={24} duration={0.55}>
              <Link
                href={`/collections/${col.slug}`}
                className="group flex flex-col bg-neutral-50 border border-neutral-200 overflow-hidden hover:border-neutral-900 transition-colors h-full"
              >
                <div className="relative aspect-[4/3] bg-neutral-200 overflow-hidden">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors" />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs text-[11px] font-mono px-2.5 py-1 text-neutral-900">
                    {col.productCount} {col.productCount === 1 ? "Product" : "Products"}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-medium uppercase tracking-wide text-neutral-900 mb-2">
                      {col.title}
                    </h2>
                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                      {col.description}
                    </p>
                  </div>

                  <div className="pt-6 flex items-center text-xs uppercase tracking-wider font-medium text-neutral-900 group-hover:underline gap-1.5">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
