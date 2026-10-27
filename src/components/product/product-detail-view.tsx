"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, ProductVariant } from "@/types";
import { formatIDR } from "@/lib/format";
import { useCartStore } from "@/store/cart-store";
import { ProductGallery } from "./product-gallery";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  ChevronDown,
  Plus,
  Minus,
  Check,
} from "lucide-react";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || {
      id: `${product.id}-default`,
      name: product.name,
      colorName: product.colors[0]?.name || "Original",
      colorHex: product.colors[0]?.hex || "#111111",
      material: product.material,
      capacity: product.capacity,
      price: product.price,
      image: product.images[0],
      sku: `${product.id}-01`,
      inStock: product.inStock,
    }
  );

  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("specs");
  const [addedAnimation, setAddedAnimation] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const handleColorChange = (colorName: string) => {
    const matchingVariant = product.variants.find(
      (v) => v.colorName.toLowerCase() === colorName.toLowerCase()
    );
    if (matchingVariant) {
      setSelectedVariant(matchingVariant);
    }
  };

  const handleAddToCart = () => {
    addItem(
      {
        id: `${product.slug}-${selectedVariant.id}`,
        productSlug: product.slug,
        variantId: selectedVariant.id,
        name: product.name,
        variantName: selectedVariant.name || `${selectedVariant.colorName} • ${product.capacity || ""}`.trim(),
        colorName: selectedVariant.colorName,
        price: selectedVariant.price || product.price,
        image: selectedVariant.image || product.images[0],
      },
      quantity
    );

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
    openCart();
  };

  // Combine variant image if not already in gallery
  const displayImages = selectedVariant.image && !product.images.includes(selectedVariant.image)
    ? [selectedVariant.image, ...product.images]
    : product.images;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
      {/* Left Column: Gallery */}
      <div className="lg:col-span-7">
        <ProductGallery images={displayImages} productName={product.name} />
      </div>

      {/* Right Column: Information & Actions with Fast Editorial Sequence */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASING_EDITORIAL }}
        className="lg:col-span-5 flex flex-col"
      >
        {/* Breadcrumb / Category Tag */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-400 mb-3">
          <Link href="/shop" className="hover:text-neutral-900 transition-colors">
            Shop
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.collectionSlug}`}
            className="hover:text-neutral-900 transition-colors"
          >
            {product.collectionSlug.replace("-", " ")}
          </Link>
        </div>

        {/* Badge */}
        {product.badge && (
          <div className="mb-2">
            <span className="inline-block text-[10px] uppercase tracking-widest font-semibold px-2.5 py-0.5 bg-neutral-900 text-white">
              {product.badge}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900">
          {product.name}
        </h1>

        {/* Subtitle / Spec summary */}
        <p className="text-xs text-neutral-500 font-light mt-1 mb-4">
          {product.subtitle}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-neutral-100">
          <span className="text-xl sm:text-2xl font-normal text-neutral-900">
            {formatIDR(selectedVariant.price || product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-sm text-neutral-400 line-through">
              {formatIDR(product.compareAtPrice)}
            </span>
          )}
          <span className="text-xs text-neutral-500 font-light">
            Tax included. Free shipping &gt; Rp500.000
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mb-6">
          {product.description}
        </p>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="uppercase tracking-wider text-neutral-500 font-medium">
                Color:
              </span>
              <span className="text-neutral-900 font-medium">{selectedVariant.colorName}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => {
                const isSelected =
                  selectedVariant.colorName.toLowerCase() === color.name.toLowerCase();
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => handleColorChange(color.name)}
                    aria-label={`Select ${color.name}`}
                    title={color.name}
                    className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? "ring-2 ring-neutral-900 ring-offset-2 scale-105"
                        : "hover:scale-105 ring-1 ring-neutral-300"
                    }`}
                  >
                    <span
                      className="w-full h-full rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                    {isSelected && (
                      <Check
                        className={`w-3.5 h-3.5 ${
                          color.hex.toLowerCase() === "#ffffff" ||
                          color.hex.toLowerCase() === "#fafafa" ||
                          color.hex.toLowerCase() === "#f5efe6"
                            ? "text-neutral-900"
                            : "text-white"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Capacity / Size Indicator */}
        {product.capacity && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="uppercase tracking-wider text-neutral-500 font-medium">
                Volume / Capacity:
              </span>
              <span className="text-neutral-900 font-mono font-medium">{product.capacity}</span>
            </div>
            <div className="inline-block px-3.5 py-1.5 text-xs font-mono bg-neutral-100 border border-neutral-200 text-neutral-900">
              {product.capacity}
            </div>
          </div>
        )}

        {/* Quantity & Add to Cart Controls */}
        <div className="flex gap-4 mb-8">
          <div className="flex items-center border border-neutral-300 w-28 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="p-3 text-neutral-600 hover:text-neutral-900 disabled:opacity-30 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="flex-1 text-center font-mono text-xs font-medium text-neutral-900">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              disabled={quantity >= 10}
              className="p-3 text-neutral-600 hover:text-neutral-900 disabled:opacity-30 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex-1 py-3 px-6 text-xs uppercase tracking-wider font-medium transition-all ${
              !product.inStock
                ? "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                : addedAnimation
                ? "bg-emerald-700 text-white"
                : "bg-neutral-900 text-white hover:bg-neutral-800"
            }`}
          >
            {!product.inStock
              ? "Out of Stock"
              : addedAnimation
              ? "Added to Bag ✓"
              : `Add to Bag • ${formatIDR((selectedVariant.price || product.price) * quantity)}`}
          </button>
        </div>

        {/* Trust Value Badges */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-neutral-50 border border-neutral-200 text-center mb-8">
          <div className="flex flex-col items-center">
            <Truck className="w-4 h-4 text-neutral-700 mb-1" />
            <span className="text-[10px] font-medium text-neutral-900">Fast Shipping</span>
            <span className="text-[9px] text-neutral-500">Free over Rp500.000</span>
          </div>
          <div className="flex flex-col items-center border-x border-neutral-200">
            <ShieldCheck className="w-4 h-4 text-neutral-700 mb-1" />
            <span className="text-[10px] font-medium text-neutral-900">2-Year Warranty</span>
            <span className="text-[9px] text-neutral-500">100% Genuine FOLVIA</span>
          </div>
          <div className="flex flex-col items-center">
            <RotateCcw className="w-4 h-4 text-neutral-700 mb-1" />
            <span className="text-[10px] font-medium text-neutral-900">30-Day Returns</span>
            <span className="text-[9px] text-neutral-500">Hassle-free guarantee</span>
          </div>
        </div>

        {/* Collapsible Accordions with Smooth Animation */}
        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {/* Specifications Accordion */}
          <div className="py-4">
            <button
              onClick={() => toggleAccordion("specs")}
              className="w-full flex items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-neutral-900"
            >
              <span>Specifications &amp; Dimensions</span>
              <ChevronDown
                className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                  openAccordion === "specs" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {openAccordion === "specs" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASING_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 text-xs text-neutral-600 font-light space-y-2.5">
                    <div className="grid grid-cols-2 gap-2 py-1 border-b border-neutral-100">
                      <span className="text-neutral-500">Dimensions</span>
                      <span className="text-neutral-900 font-mono text-right">{product.dimensions}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 py-1 border-b border-neutral-100">
                      <span className="text-neutral-500">Dry Weight</span>
                      <span className="text-neutral-900 font-mono text-right">{product.weight}</span>
                    </div>
                    {product.capacity && (
                      <div className="grid grid-cols-2 gap-2 py-1 border-b border-neutral-100">
                        <span className="text-neutral-500">Capacity</span>
                        <span className="text-neutral-900 font-mono text-right">{product.capacity}</span>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2 py-1">
                      <span className="text-neutral-500">Primary Material</span>
                      <span className="text-neutral-900 font-mono text-right">{product.material}</span>
                    </div>
                    {product.specifications &&
                      Object.entries(product.specifications).map(([k, v]) => (
                        <div key={k} className="grid grid-cols-2 gap-2 py-1 border-t border-neutral-100">
                          <span className="text-neutral-500">{k}</span>
                          <span className="text-neutral-900 text-right">{v}</span>
                        </div>
                      ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Key Features Accordion */}
          {product.features && product.features.length > 0 && (
            <div className="py-4">
              <button
                onClick={() => toggleAccordion("features")}
                className="w-full flex items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-neutral-900"
              >
                <span>Key Features &amp; Engineering</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                    openAccordion === "features" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openAccordion === "features" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASING_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <ul className="pt-4 text-xs text-neutral-600 font-light space-y-2 list-disc list-inside">
                      {product.features.map((feat, i) => (
                        <li key={i}>{feat}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Materials & Craft */}
          <div className="py-4">
            <button
              onClick={() => toggleAccordion("materials")}
              className="w-full flex items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-neutral-900"
            >
              <span>Materials &amp; Surabaya Studio</span>
              <ChevronDown
                className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                  openAccordion === "materials" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {openAccordion === "materials" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASING_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 text-xs text-neutral-600 font-light space-y-2 leading-relaxed">
                    <p>
                      Every FOLVIA vessel is developed at our industrial design studio in Surabaya, Indonesia. We select raw materials for lifespan longevity, chemical inertness, and structural circularity.
                    </p>
                    <p>
                      BPA, BPS, and phthalate free. Tested and certified to Indonesian SNI and international FDA food contact standards.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Care & Maintenance */}
          {product.careInstructions && product.careInstructions.length > 0 && (
            <div className="py-4">
              <button
                onClick={() => toggleAccordion("care")}
                className="w-full flex items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-neutral-900"
              >
                <span>Care &amp; Cleaning</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                    openAccordion === "care" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openAccordion === "care" && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASING_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <ul className="pt-4 text-xs text-neutral-600 font-light space-y-2 list-disc list-inside leading-relaxed">
                      {product.careInstructions.map((inst, i) => (
                        <li key={i}>{inst}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Shipping & Returns */}
          <div className="py-4">
            <button
              onClick={() => toggleAccordion("shipping")}
              className="w-full flex items-center justify-between text-left text-xs uppercase tracking-wider font-medium text-neutral-900"
            >
              <span>Complimentary Shipping &amp; Returns</span>
              <ChevronDown
                className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                  openAccordion === "shipping" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {openAccordion === "shipping" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASING_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 text-xs text-neutral-600 font-light space-y-2 leading-relaxed">
                    <p>
                      <strong>Domestic Indonesia:</strong> Complimentary JNE / SiCepat delivery on all orders over Rp500.000 (flat Rp25.000 under Rp500.000). Standard transit 2–4 business days.
                    </p>
                    <p>
                      <strong>Returns:</strong> We accept returns of unwashed, unused vessels in original packaging within 30 days of receipt.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
