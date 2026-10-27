"use client";

import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";
import { FilterSidebar, type FilterState } from "@/components/product/filter-sidebar";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export default function ShopPage() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc">("featured");
  const shouldReduceMotion = useReducedMotion();

  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    material: "all",
    capacity: "all",
    priceBand: "all",
    inStockOnly: false,
  });

  const handleResetFilters = () => {
    setFilters({
      category: "all",
      material: "all",
      capacity: "all",
      priceBand: "all",
      inStockOnly: false,
    });
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category
      if (filters.category !== "all" && p.collectionSlug !== filters.category) {
        return false;
      }
      // Material
      if (filters.material !== "all" && p.material !== filters.material) {
        return false;
      }
      // Capacity
      if (filters.capacity !== "all") {
        const ml = parseInt(p.capacity?.replace(/\D/g, "") || "0", 10);
        if (filters.capacity === "compact" && (ml < 180 || ml > 350)) return false;
        if (filters.capacity === "mid" && (ml < 500 || ml > 750)) return false;
        if (filters.capacity === "large" && ml < 900) return false;
      }
      // Price Band
      if (filters.priceBand !== "all") {
        if (filters.priceBand === "under-350" && p.price >= 350000) return false;
        if (filters.priceBand === "350-600" && (p.price < 350000 || p.price > 600000)) return false;
        if (filters.priceBand === "above-600" && p.price <= 600000) return false;
      }
      // Stock
      if (filters.inStockOnly && !p.inStock) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (sortBy) {
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "name-asc":
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case "name-desc":
        return list.sort((a, b) => b.name.localeCompare(a.name));
      case "featured":
      default:
        return list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }, [filteredProducts, sortBy]);

  return (
    <div className="bg-white min-h-screen py-10 sm:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASING_EDITORIAL }}
          className="mb-8 pb-6 border-b border-neutral-200"
        >
          <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium block mb-2">
            Catalog &amp; Essentials
          </span>
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 uppercase">
            All Products
          </h1>
          <p className="text-sm text-neutral-500 font-light mt-2 max-w-2xl">
            Explore the complete range of planar Tritan bottles, double-wall insulated steel flasks, heavyweight organic totes, and precision accessories.
          </p>
        </motion.div>

        {/* Toolbar: Mobile trigger & Sort */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASING_EDITORIAL }}
          className="flex items-center justify-between pb-6 mb-8 border-b border-neutral-100"
        >
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-neutral-900 px-3 py-2 border border-neutral-300"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters ({sortedProducts.length})</span>
          </button>

          <span className="hidden lg:inline text-xs text-neutral-500">
            Showing {sortedProducts.length} of {products.length} products
          </span>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-neutral-400 uppercase tracking-wider">
              Sort by:
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-white text-xs font-medium text-neutral-900 border border-neutral-300 px-3 py-2 pr-8 focus:outline-none focus:border-neutral-900 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Alphabetically: A–Z</option>
                <option value="name-desc">Alphabetically: Z–A</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500" />
            </div>
          </div>
        </motion.div>

        {/* Layout Grid */}
        <div className="flex gap-10">
          {/* Desktop Left Sidebar */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={handleResetFilters}
              totalCount={sortedProducts.length}
            />
          </div>

          {/* Product Grid with Stable Motion Layout */}
          <div className="flex-1">
            {sortedProducts.length > 0 ? (
              <motion.div
                layout="position"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10"
              >
                <AnimatePresence mode="popLayout">
                  {sortedProducts.map((p, idx) => (
                    <motion.div
                      layout
                      key={p.id}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.98, y: 16 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.15 : 0.4,
                        delay: shouldReduceMotion ? 0 : Math.min(idx * 0.03, 0.25),
                        ease: EASING_EDITORIAL,
                      }}
                    >
                      <ProductCard product={p} priority={idx < 4} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-24 text-center border border-dashed border-neutral-200 p-8"
              >
                <p className="text-base font-medium text-neutral-900 mb-1">No products match your selection</p>
                <p className="text-xs text-neutral-500 mb-6">Try clearing some filter criteria to view more items.</p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />
          <div className="relative w-4/5 max-w-sm bg-white h-full flex flex-col z-10 p-6 overflow-y-auto shadow-2xl animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200 mb-6">
              <span className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
                Filters
              </span>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-neutral-500 hover:text-neutral-900"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={handleResetFilters}
              totalCount={sortedProducts.length}
            />

            <div className="pt-8 mt-auto">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
              >
                Show {sortedProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
