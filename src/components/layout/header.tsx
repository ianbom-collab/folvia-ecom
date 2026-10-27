"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { SearchModal } from "./search-modal";

export function Header() {
  const pathname = usePathname();
  const { openCart, itemCount, hasHydrated } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cartCount = hasHydrated ? itemCount() : 0;

  const navLinks = [
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "/collections" },
    { label: "Discover", href: "/discover" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          {/* Mobile menu trigger */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-neutral-800 hover:text-black transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-neutral-800 hover:text-black transition-colors ml-1"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Desktop Left Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.slice(0, 3).map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] uppercase tracking-wider font-medium transition-colors ${
                    isActive
                      ? "text-neutral-900 border-b border-neutral-900 pb-0.5"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Brand Wordmark Logo */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-block group focus:outline-none"
              aria-label="FOLVIA Home"
            >
              <span className="text-2xl sm:text-3xl font-light tracking-[0.25em] text-neutral-950 uppercase block font-sans">
                FOLVIA
              </span>
            </Link>
          </div>

          {/* Desktop Right Navigation & Actions */}
          <div className="flex items-center space-x-6 sm:space-x-8">
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.slice(3).map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[13px] uppercase tracking-wider font-medium transition-colors ${
                      isActive
                        ? "text-neutral-900 border-b border-neutral-900 pb-0.5"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Search Icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-1.5 text-[13px] text-neutral-600 hover:text-neutral-900 uppercase tracking-wider transition-colors p-1"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-xs">Search</span>
            </button>

            {/* Cart Bag Icon with live badge */}
            <button
              onClick={openCart}
              className="flex items-center gap-1.5 p-2 text-neutral-900 hover:text-neutral-600 transition-colors relative"
              aria-label={`Shopping Cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              <span className="text-xs font-medium tabular-nums min-w-[1rem] text-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />
          <div className="relative w-4/5 max-w-sm bg-white h-full flex flex-col z-10 p-6 shadow-xl animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between pb-6 border-b border-neutral-200">
              <span className="text-xl font-light tracking-[0.2em] text-neutral-950 uppercase">
                FOLVIA
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-neutral-500 hover:text-neutral-900"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 py-8 space-y-6">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium tracking-wide text-neutral-900 hover:text-neutral-600 block transition-colors"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}

              <div className="pt-6 border-t border-neutral-100">
                <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold mb-4">
                  Collections
                </p>
                <div className="space-y-3">
                  <Link
                    href="/collections/everyday-bottles"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-neutral-600 hover:text-neutral-900 block"
                  >
                    Everyday Bottles
                  </Link>
                  <Link
                    href="/collections/steel-collection"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-neutral-600 hover:text-neutral-900 block"
                  >
                    Steel Collection
                  </Link>
                  <Link
                    href="/collections/compact-collection"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-neutral-600 hover:text-neutral-900 block"
                  >
                    Compact Bottles
                  </Link>
                  <Link
                    href="/collections/travel-essentials"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-neutral-600 hover:text-neutral-900 block"
                  >
                    Travel Essentials
                  </Link>
                </div>
              </div>
            </nav>

            <div className="pt-6 border-t border-neutral-200 text-xs text-neutral-500 space-y-2">
              <p>Surabaya, Indonesia</p>
              <p className="text-[11px] text-neutral-400">© {new Date().getFullYear()} FOLVIA. All rights reserved.</p>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
