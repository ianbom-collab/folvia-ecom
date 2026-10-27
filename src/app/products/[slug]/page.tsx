import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductDetailView } from "@/components/product/product-detail-view";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/motion/reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/stagger-container";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | FOLVIA",
    };
  }

  return {
    title: `${product.name} | FOLVIA Minimalist Hydration`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} — FOLVIA`,
      description: product.subtitle,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Related products from the same collection or fallback
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.collectionSlug === product.collectionSlug)
    .slice(0, 4);

  // If fewer than 4 in the same collection, backfill with featured products
  const backfillProducts = relatedProducts.length < 4
    ? products
        .filter((p) => p.id !== product.id && !relatedProducts.some((r) => r.id === p.id))
        .slice(0, 4 - relatedProducts.length)
    : [];

  const finalRecommendations = [...relatedProducts, ...backfillProducts];

  return (
    <div className="bg-white min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Product Layout */}
        <ProductDetailView product={product} />

        {/* Related Products Section */}
        {finalRecommendations.length > 0 && (
          <div className="mt-20 pt-16 border-t border-neutral-200">
            <Reveal direction="up" duration={0.5} threshold={0.1} className="text-center max-w-xl mx-auto mb-12">
              <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
                Curated Recommendations
              </span>
              <h2 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900">
                You May Also Need
              </h2>
            </Reveal>

            <StaggerContainer
              staggerInterval={0.06}
              delayChildren={0.04}
              threshold={0.08}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {finalRecommendations.map((rec) => (
                <StaggerItem key={rec.id} distance={20} duration={0.45}>
                  <ProductCard product={rec} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </div>
    </div>
  );
}
