"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { formatIDR } from "@/lib/format";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          p.material.toLowerCase().includes(query.toLowerCase()) ||
          p.collectionSlug.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl bg-white rounded-none shadow-2xl overflow-hidden border border-neutral-200"
        role="dialog"
        aria-modal="true"
        aria-label="Product Search"
      >
        <div className="relative flex items-center px-6 py-4 border-b border-neutral-200">
          <Search className="w-5 h-5 text-neutral-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vessels, materials, accessories..."
            className="w-full bg-transparent text-base sm:text-lg text-neutral-900 placeholder:text-neutral-400 outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 mr-2 text-neutral-400 hover:text-neutral-700"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-900 transition-colors"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6">
          {query.trim() === "" ? (
            <div>
              <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium mb-3">
                Suggested Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {["Steel 750", "Form 750", "Daily Tote", "Pocket 375", "Leather Strap", "Tritan"].map(
                  (term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="text-xs px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : filtered.length > 0 ? (
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium">
                {filtered.length} {filtered.length === 1 ? "Product" : "Products"} Found
              </p>
              <div className="divide-y divide-neutral-100">
                {filtered.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 py-3 group hover:bg-neutral-50 px-2 transition-colors"
                  >
                    <div className="relative w-14 h-14 bg-neutral-100 shrink-0 overflow-hidden">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-neutral-900 truncate group-hover:text-neutral-600 transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs text-neutral-500 truncate">
                        {product.subtitle} · {product.material}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-neutral-900">
                        {formatIDR(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="pt-2 text-center">
                <Link
                  href={`/search?q=${encodeURIComponent(query)}`}
                  onClick={onClose}
                  className="inline-flex items-center text-xs font-medium text-neutral-900 hover:underline gap-1"
                >
                  View all results on search page <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-neutral-500">
              <p className="text-sm">No products found matching &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-neutral-400 mt-1">Try searching for &ldquo;Steel&rdquo;, &ldquo;Tritan&rdquo;, or &ldquo;Tote&rdquo;</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
