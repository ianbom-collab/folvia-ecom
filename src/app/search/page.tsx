"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/product-card";
import { Search, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

const SUGGESTED_SEARCHES = ["A5", "Steel", "Pocket", "Tote", "Cap", "Silicone", "Tritan", "Brass"];

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push(`/search`);
    }
  };

  const handleSuggestionClick = (term: string) => {
    setQuery(term);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return products.filter((p) => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchSubtitle = p.subtitle?.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchCollection = p.collectionSlug.toLowerCase().includes(q);
      const matchMaterial = p.material.toLowerCase().includes(q);
      const matchCapacity = p.capacity?.toLowerCase().includes(q);
      const matchColors = p.colors?.some((c) => c.name.toLowerCase().includes(q));

      return (
        matchName ||
        matchSubtitle ||
        matchDesc ||
        matchCollection ||
        matchMaterial ||
        matchCapacity ||
        matchColors
      );
    });
  }, [query]);

  return (
    <div className="bg-white min-h-screen py-12 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header Form */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASING_EDITORIAL }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] text-neutral-400 font-semibold block mb-2">
            Catalog Search
          </span>
          <h1 className="text-3xl sm:text-4xl font-light uppercase tracking-tight text-neutral-900 mb-6">
            Find Your FOLVIA Vessel
          </h1>

          <form onSubmit={handleSearchSubmit} className="relative w-full mb-6">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by model, material, capacity, or color..."
              className="w-full pl-12 pr-12 py-3.5 bg-neutral-50 border border-neutral-300 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 transition-colors"
              autoFocus
            />
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  router.push("/search");
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Suggested Search Terms */}
          <div className="flex items-center justify-center gap-2 flex-wrap text-xs">
            <span className="text-neutral-400 font-medium">Popular:</span>
            {SUGGESTED_SEARCHES.map((term) => (
              <button
                key={term}
                onClick={() => handleSuggestionClick(term)}
                className="px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 uppercase tracking-wider text-[11px] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results Area */}
        {query.trim() ? (
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between pb-4 mb-8 border-b border-neutral-200 text-xs text-neutral-500"
            >
              <span>
                Found {searchResults.length} {searchResults.length === 1 ? "result" : "results"} for &ldquo;
                <strong className="text-neutral-900 font-medium">{query}</strong>&rdquo;
              </span>
              {searchResults.length > 0 && (
                <Link href="/shop" className="hover:text-neutral-900 uppercase tracking-wider font-medium">
                  View Full Catalog →
                </Link>
              )}
            </motion.div>

            {searchResults.length > 0 ? (
              <motion.div
                layout="position"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {searchResults.map((product, idx) => (
                    <motion.div
                      layout
                      key={product.id}
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: 0.4,
                        delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                        ease: EASING_EDITORIAL,
                      }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center border border-dashed border-neutral-200 p-8 max-w-xl mx-auto"
              >
                <p className="text-base font-medium text-neutral-900 mb-2">
                  No matching vessels found
                </p>
                <p className="text-xs text-neutral-500 font-light mb-6">
                  Check your spelling or explore one of our popular categories below.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  <span>Browse All Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            )}
          </div>
        ) : (
          <div className="py-16 text-center text-xs text-neutral-400 border-t border-neutral-100">
            <p>Type a search term above to explore bottles, flasks, and carry accessories.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SearchContent />
    </Suspense>
  );
}
