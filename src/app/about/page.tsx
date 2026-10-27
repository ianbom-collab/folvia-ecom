import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { ImageReveal } from "@/components/motion/image-reveal";

export const metadata = {
  title: "About Studio FOLVIA | Surabaya Industrial Design",
  description: "Designed in Surabaya, Indonesia. FOLVIA is an industrial design practice dedicated to eliminating single-use plastic through spatial hydration architecture.",
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen overflow-hidden">
      {/* Editorial Hero */}
      <section className="relative w-full py-20 sm:py-28 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal direction="down" duration={0.45} delay={0.05}>
              <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-3">
                About The Studio
              </span>
            </Reveal>
            <Reveal direction="up" duration={0.6} delay={0.1}>
              <h1 className="text-3xl sm:text-5xl font-light uppercase tracking-tight text-neutral-900 mb-6 leading-tight">
                Designed In Surabaya. Made For Movement Everywhere.
              </h1>
            </Reveal>
            <Reveal direction="up" duration={0.55} delay={0.18}>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                FOLVIA is an independent product studio founded in Surabaya, East Java. We design utilitarian objects for daily commutes, desk spaces, and intentional travel — pairing precise geometric discipline with honest materials.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main Narrative Split */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal direction="left" duration={0.65} threshold={0.1}>
            <div className="relative aspect-[4/3] bg-neutral-200 border border-neutral-200 overflow-hidden">
              <ImageReveal duration={0.8} scaleFrom={1.04} className="w-full h-full">
                <Image
                  src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80"
                  alt="FOLVIA Design Studio in Surabaya"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </Reveal>

          <Reveal direction="right" duration={0.6} threshold={0.1}>
            <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold block mb-2">
              The Genesis
            </span>
            <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900 mb-6">
              Escaping the Cylindrical Paradigm
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
              <p>
                In Indonesia’s vibrant commercial hubs, millions of professionals and creatives navigate daily life with laptops, notebooks, chargers, and documents stowed in tailored bags. Yet, for over a century, water bottles remained stubbornly cylindrical.
              </p>
              <p>
                A round vessel inside a flat bag forces uncomfortable bulge points, stresses leather stitching, and wastes over 40% of spatial volume.
              </p>
              <p>
                We spent two years prototyping planar hydration vessels: engineering structural ribbing that withstands internal hydro-pressure without bulging, machining precision metal caps with airtight silicone seals, and matching the dimensions of standard stationery sizes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Material Philosophy */}
      <section className="bg-neutral-900 text-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" duration={0.5} threshold={0.1} className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
              Material Ethics
            </span>
            <h2 className="text-3xl sm:text-4xl font-light uppercase tracking-tight text-white mb-4">
              Honest, Certified Substances
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
              We never cut corners on food-contact security. Every material in the FOLVIA ecosystem is selected for purity, tactile dignity, and circular recyclability.
            </p>
          </Reveal>

          <StaggerContainer
            staggerInterval={0.07}
            delayChildren={0.04}
            threshold={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <StaggerItem distance={20} duration={0.5}>
              <div className="p-8 bg-neutral-800/60 border border-neutral-700 h-full">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium block mb-3">
                  Polymers
                </span>
                <h3 className="text-base font-normal uppercase tracking-wider text-white mb-3">
                  Eastman Tritan™ Copolyester
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Crystal clarity with shatterproof resilience. 100% free of Bisphenol-A (BPA), BPS, and hormonal endocrine disruptors. Dishwasher-safe up to 80°C.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={20} duration={0.5}>
              <div className="p-8 bg-neutral-800/60 border border-neutral-700 h-full">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium block mb-3">
                  Metals
                </span>
                <h3 className="text-base font-normal uppercase tracking-wider text-white mb-3">
                  18/8 (304) Stainless Steel
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Medical-grade austenitic stainless steel. Resistant to oxidation, zero flavor transfer from acidic liquids, and powder-coated with ultra-durable matte finishes.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem distance={20} duration={0.5}>
              <div className="p-8 bg-neutral-800/60 border border-neutral-700 h-full">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium block mb-3">
                  Textiles &amp; Leather
                </span>
                <h3 className="text-base font-normal uppercase tracking-wider text-white mb-3">
                  Javanese Vegetable-Tanned Hide
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Our carry straps and sleeves are crafted in collaboration with heritage leather artisans in Magetan and Yogyakarta using plant extracts and zero heavy metals.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Studio Location & Contact Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.55} threshold={0.1}>
          <div className="border border-neutral-200 bg-neutral-50 p-8 sm:p-14 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold block mb-2">
                Physical Location
              </span>
              <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900 mb-4">
                Studio &amp; Showroom Surabaya
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mb-6">
                Visit our design workshop by appointment to explore material samples, custom laser-engraving for corporate partners, and the complete vessel catalog.
              </p>

              <div className="space-y-3 text-xs text-neutral-600">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>Jl. Dharmahusada Indah Timur No. 42, Mulyorejo, Surabaya 60115</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>studio@folvia.id / care@folvia.id</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-neutral-900 shrink-0" />
                  <span>Monday – Friday: 09:00 – 17:00 WIB</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-start md:justify-end">
              <Link
                href="/contact"
                className="px-6 py-3.5 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 text-center transition-colors"
              >
                Contact Customer Care
              </Link>
              <Link
                href="/shop"
                className="px-6 py-3.5 border border-neutral-900 text-neutral-900 text-xs font-medium uppercase tracking-wider hover:bg-neutral-900 hover:text-white text-center transition-colors"
              >
                Browse The Vessels
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
