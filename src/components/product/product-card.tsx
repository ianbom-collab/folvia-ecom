"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { formatIDR } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCartStore();

  const activeVariant = product.variants[selectedVariantIndex] || product.variants[0];
  const displayImage = isHovered && product.images.length > 1 ? product.images[1] : activeVariant?.image || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: `${product.slug}-${activeVariant.id}`,
      productSlug: product.slug,
      variantId: activeVariant.id,
      name: product.name,
      variantName: activeVariant.name,
      colorName: activeVariant.colorName,
      price: product.price,
      image: activeVariant.image || product.images[0],
    });
  };

  return (
    <div
      className="group relative flex flex-col bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame */}
      <Link
        href={`/products/${product.slug}`}
        className="relative w-full aspect-[4/5] bg-neutral-100 overflow-hidden block"
      >
        <Image
          src={displayImage}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-xs text-[10px] uppercase tracking-widest font-semibold text-neutral-900 shadow-xs">
            {product.badge}
          </span>
        )}

        {/* Quick Add Overlay on Desktop Hover */}
        <button
          onClick={handleQuickAdd}
          className="absolute inset-x-3 bottom-3 py-2.5 bg-white/95 text-neutral-900 text-xs uppercase tracking-wider font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-neutral-950 hover:text-white shadow-md text-center"
        >
          Quick Add
        </button>
      </Link>

      {/* Meta Information */}
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/products/${product.slug}`} className="focus:outline-none">
            <h3 className="text-sm font-medium text-neutral-900 hover:text-neutral-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="text-right">
            <p className="text-sm font-medium text-neutral-900">
              {formatIDR(product.price)}
            </p>
            {product.compareAtPrice && (
              <p className="text-xs text-neutral-400 line-through">
                {formatIDR(product.compareAtPrice)}
              </p>
            )}
          </div>
        </div>

        <p className="text-xs text-neutral-500 mt-1 line-clamp-1">
          {product.subtitle} · {product.capacity || product.material}
        </p>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 1 && (
          <div className="flex items-center gap-1.5 mt-3">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedVariantIndex(idx % product.variants.length);
                }}
                title={color.name}
                aria-label={`Select ${color.name}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedVariantIndex === idx % product.variants.length
                    ? "ring-1 ring-offset-1 ring-neutral-900 scale-110 border-neutral-400"
                    : "border-neutral-300 hover:scale-105"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
