import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { collections } from "@/data/collections";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";
import { ImageReveal } from "@/components/motion/image-reveal";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return collections.map((col) => ({
    slug: col.slug,
  }));
}

export default async function CollectionDetailPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) {
    notFound();
  }

  const collectionProducts = products.filter((p) => p.collectionSlug === slug);

  return (
    <div className="bg-white min-h-screen py-10 sm:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Pills Bar with subtle entrance */}
        <Reveal direction="down" duration={0.45} threshold={0.05} className="mb-8 sm:mb-12">
          <div className="flex gap-2 overflow-x-auto pb-4 border-b border-neutral-100 scrollbar-none">
            <Link
              href="/shop"
              className="px-4 py-2 text-xs uppercase tracking-wider text-neutral-600 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 shrink-0 transition-colors"
            >
              All Products
            </Link>
            {collections.map((col) => {
              const isCurrent = col.slug === slug;
              return (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  className={`px-4 py-2 text-xs uppercase tracking-wider shrink-0 transition-colors ${
                    isCurrent
                      ? "bg-neutral-900 text-white font-medium"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900"
                  }`}
                >
                  {col.title}
                </Link>
              );
            })}
          </div>
        </Reveal>

        {/* Collection Hero Header with Cinematic Reveal */}
        <div className="relative w-full aspect-[21/9] min-h-[220px] max-h-[380px] bg-neutral-900 mb-12 overflow-hidden flex items-end p-6 sm:p-10 border border-neutral-200">
          <ImageReveal duration={0.8} scaleFrom={1.04} className="absolute inset-0">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-60"
            />
          </ImageReveal>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <Reveal direction="up" duration={0.55} delay={0.08} className="relative z-10 text-white max-w-2xl">
            <span className="text-[11px] uppercase tracking-widest text-neutral-300 font-medium block mb-1">
              Collection Series
            </span>
            <h1 className="text-2xl sm:text-4xl font-light uppercase tracking-tight text-white mb-2">
              {collection.title}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-200 font-light leading-relaxed">
              {collection.description}
            </p>
          </Reveal>
        </div>

        {/* Product Count Status */}
        <div className="mb-6 flex items-center justify-between text-xs text-neutral-500">
          <span>{collectionProducts.length} items in this collection</span>
        </div>

        {/* Product Grid with Cascade */}
        {collectionProducts.length > 0 ? (
          <StaggerContainer
            staggerInterval={0.06}
            delayChildren={0.03}
            threshold={0.06}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12"
          >
            {collectionProducts.map((p, idx) => (
              <StaggerItem key={p.id} distance={18} duration={0.48} scale={0.985}>
                <ProductCard product={p} priority={idx < 4} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <div className="py-20 text-center border border-dashed border-neutral-200">
            <p className="text-sm font-medium text-neutral-800">No items currently available</p>
            <Link
              href="/shop"
              className="mt-4 inline-block px-6 py-2.5 bg-neutral-900 text-white text-xs uppercase tracking-wider"
            >
              Back to Catalog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
