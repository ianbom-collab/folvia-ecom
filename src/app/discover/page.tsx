import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplets, Shield, Sparkles, Compass } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { ImageReveal } from "@/components/motion/image-reveal";

export const metadata = {
  title: "Discover FOLVIA | Industrial Hydration & Environmental Mission",
  description: "Learn about FOLVIA's industrial design ethos: planar form factors designed in Surabaya, Indonesia to eliminate single-use plastic bottles.",
};

export default function DiscoverPage() {
  return (
    <div className="bg-white min-h-screen overflow-hidden">
      {/* Hero Header */}
      <section className="relative w-full py-24 sm:py-32 bg-neutral-900 text-white overflow-hidden">
        <ImageReveal duration={0.9} scaleFrom={1.05} className="absolute inset-0 opacity-40">
          <Image
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=2000&q=80"
            alt="FOLVIA Industrial Design Studio"
            fill
            priority
            className="object-cover"
          />
        </ImageReveal>
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/90 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Reveal direction="down" duration={0.45} delay={0.05}>
              <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-3">
                Studio Philosophy
              </span>
            </Reveal>
            <Reveal direction="up" duration={0.6} delay={0.1}>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light uppercase tracking-tight text-white mb-6 leading-tight">
                Reinventing How Water Moves
              </h1>
            </Reveal>
            <Reveal direction="up" duration={0.55} delay={0.16}>
              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8">
                Round water bottles were designed for car cup holders and gym racks. In bags, laptop sleeves, and modern totes, they bulge awkwardly and roll off tables. FOLVIA changed the geometry of everyday hydration.
              </p>
            </Reveal>
            <Reveal direction="up" duration={0.5} delay={0.22}>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/shop"
                  className="px-6 py-3 bg-white text-neutral-900 text-xs font-medium uppercase tracking-wider hover:bg-neutral-100 transition-colors"
                >
                  Explore The Collection
                </Link>
                <Link
                  href="/about"
                  className="px-6 py-3 border border-white text-white text-xs font-medium uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  Our Surabaya Studio
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The Core Insight: Paper Standards in Spatial Design */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal direction="left" duration={0.6} threshold={0.1}>
            <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold block mb-2">
              Geometric Innovation
            </span>
            <h2 className="text-3xl sm:text-4xl font-light uppercase tracking-tight text-neutral-900 mb-6">
              Flat-Pack Hydration For Modern Bags
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
              <p>
                In 2022, our studio team in Surabaya asked a simple question: why do everyday carry items like notebooks, tablets, and laptops follow planar dimensions, while water bottles remain rigidly cylindrical?
              </p>
              <p>
                By adopting international ISO 216 paper dimensions (A5, A6, A7), FOLVIA bottles slide naturally beside a 15-inch laptop, inside a slim crossbody pouch, or between textbook folios.
              </p>
              <p>
                Zero excess bulk. No unnatural bulging. Just pure ergonomic harmony that feels like an intentional tool, not an afterthought.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-neutral-100 grid grid-cols-3 gap-6">
              <div>
                <span className="text-2xl font-light font-mono text-neutral-900 block">30mm</span>
                <span className="text-[11px] text-neutral-500 uppercase tracking-wider">Slim Profile</span>
              </div>
              <div>
                <span className="text-2xl font-light font-mono text-neutral-900 block">100%</span>
                <span className="text-[11px] text-neutral-500 uppercase tracking-wider">Leakproof Cap</span>
              </div>
              <div>
                <span className="text-2xl font-light font-mono text-neutral-900 block">2-Yr</span>
                <span className="text-[11px] text-neutral-500 uppercase tracking-wider">Warranty</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" duration={0.65} threshold={0.1}>
            <div className="relative aspect-[4/3] sm:aspect-square bg-neutral-100 border border-neutral-200 overflow-hidden">
              <ImageReveal duration={0.8} scaleFrom={1.05} className="w-full h-full">
                <Image
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80"
                  alt="Planar bottle inside a slim leather bag"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 Pillars of Product Design */}
      <section className="bg-neutral-50 py-20 sm:py-24 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" duration={0.5} threshold={0.1} className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
              Engineering Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900">
              Four Principles of FOLVIA Craft
            </h2>
          </Reveal>

          <StaggerContainer
            staggerInterval={0.06}
            delayChildren={0.04}
            threshold={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <StaggerItem distance={20} duration={0.5}>
              <div className="p-6 bg-white border border-neutral-200 h-full">
                <Compass className="w-6 h-6 text-neutral-900 mb-4" />
                <h3 className="text-sm font-medium uppercase tracking-wider text-neutral-900 mb-2">
                  Planar Ergonomics
                </h3>
                <p className="text-xs text-neutral-600 font-light leading-relaxed">
                  Slim flat-pack form factor engineered to maximize volume while minimizing spatial depth inside professional bags.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={20} duration={0.5}>
              <div className="p-6 bg-white border border-neutral-200 h-full">
                <Droplets className="w-6 h-6 text-neutral-900 mb-4" />
                <h3 className="text-sm font-medium uppercase tracking-wider text-neutral-900 mb-2">
                  Eastman Tritan &amp; 304 Steel
                </h3>
                <p className="text-xs text-neutral-600 font-light leading-relaxed">
                  Food-contact certified materials without chemical leaching, taste transfer, or structural degradation under daily use.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={20} duration={0.5}>
              <div className="p-6 bg-white border border-neutral-200 h-full">
                <Shield className="w-6 h-6 text-neutral-900 mb-4" />
                <h3 className="text-sm font-medium uppercase tracking-wider text-neutral-900 mb-2">
                  Thermal Integrity
                </h3>
                <p className="text-xs text-neutral-600 font-light leading-relaxed">
                  Double-wall vacuum insulation on all Steel Series flasks keeps ice-cold drinks chilled for 24h and hot coffee warm for 12h.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={20} duration={0.5}>
              <div className="p-6 bg-white border border-neutral-200 h-full">
                <Sparkles className="w-6 h-6 text-neutral-900 mb-4" />
                <h3 className="text-sm font-medium uppercase tracking-wider text-neutral-900 mb-2">
                  Circular Architecture
                </h3>
                <p className="text-xs text-neutral-600 font-light leading-relaxed">
                  Modular silicone seals, replaceable brass caps, and 100% recyclable vessel bodies designed for decade-long lifespans.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Environmental Impact Stats */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.5} threshold={0.1} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
            Measurable Action
          </span>
          <h2 className="text-3xl sm:text-4xl font-light uppercase tracking-tight text-neutral-900 mb-4">
            Hydration With Purpose
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">
            Every FOLVIA vessel diverted an estimated 1,460 single-use plastic bottles from landfills and Indonesian coastal waterways per user per year.
          </p>
        </Reveal>

        <StaggerContainer
          staggerInterval={0.08}
          delayChildren={0.04}
          threshold={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <StaggerItem distance={22} duration={0.52}>
            <div className="p-8 border border-neutral-200 text-center bg-neutral-50 h-full">
              <span className="text-4xl sm:text-5xl font-light font-mono text-neutral-900 block mb-2">
                100K+
              </span>
              <span className="text-xs uppercase tracking-wider text-neutral-600 font-medium block mb-2">
                Plastic Bottles Diverted
              </span>
              <p className="text-xs text-neutral-500 font-light">
                Through Indonesian consumers choosing lifetime reusable planar vessels over disposables.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem distance={22} duration={0.52}>
            <div className="p-8 border border-neutral-200 text-center bg-neutral-50 h-full">
              <span className="text-4xl sm:text-5xl font-light font-mono text-neutral-900 block mb-2">
                0g
              </span>
              <span className="text-xs uppercase tracking-wider text-neutral-600 font-medium block mb-2">
                Plastic in Packaging
              </span>
              <p className="text-xs text-neutral-500 font-light">
                All retail packaging is 100% unbleached post-consumer FSC certified cardboard printed with soy inks.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem distance={22} duration={0.52}>
            <div className="p-8 border border-neutral-200 text-center bg-neutral-50 h-full">
              <span className="text-4xl sm:text-5xl font-light font-mono text-neutral-900 block mb-2">
                1%
              </span>
              <span className="text-xs uppercase tracking-wider text-neutral-600 font-medium block mb-2">
                Clean Water Action
              </span>
              <p className="text-xs text-neutral-500 font-light">
                Portion of proceeds directly funds community potable water filtration infrastructure in East Java.
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <Reveal direction="up" duration={0.45} delay={0.1} threshold={0.1} className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            <span>Choose Your Everyday Vessel</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
