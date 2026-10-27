"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatIDR } from "@/lib/format";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, hasHydrated } = useCartStore();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setCheckoutNotice(false);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const currentSubtotal = hasHydrated ? subtotal() : 0;
  const freeShippingThreshold = 500000;
  const progressPercent = Math.min(100, Math.round((currentSubtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - currentSubtotal);

  const handleCheckout = () => {
    setCheckoutNotice(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className="w-screen max-w-md bg-white border-l border-neutral-200 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart Drawer"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-200">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-neutral-900" />
              <h2 className="text-base font-medium tracking-tight text-neutral-900">
                Your Bag ({hasHydrated ? items.reduce((acc, i) => acc + i.quantity, 0) : 0})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1 text-neutral-400 hover:text-neutral-900 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3.5 bg-neutral-50 border-b border-neutral-200 text-xs">
            {remainingForFreeShipping > 0 ? (
              <p className="text-neutral-600 mb-2">
                Add <span className="font-semibold text-neutral-900">{formatIDR(remainingForFreeShipping)}</span> more for complimentary shipping across Indonesia.
              </p>
            ) : (
              <p className="text-emerald-700 font-medium mb-2">
                You&apos;ve unlocked complimentary express shipping!
              </p>
            )}
            <div className="w-full h-1 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-neutral-900 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-neutral-100">
            {!hasHydrated || items.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-neutral-100 flex items-center justify-center rounded-full text-neutral-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-base font-medium text-neutral-900 mb-1">Your bag is empty</p>
                <p className="text-xs text-neutral-500 mb-6">Explore our slim vessels designed to move with you.</p>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 bg-neutral-900 text-white text-xs font-medium tracking-wider uppercase hover:bg-neutral-800 transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 flex gap-4">
                  <div className="relative w-20 h-20 bg-neutral-100 shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link
                          href={`/products/${item.productSlug}`}
                          onClick={closeCart}
                          className="text-sm font-medium text-neutral-900 hover:underline truncate pr-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-neutral-400 hover:text-red-600 transition-colors p-0.5"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {item.variantName}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center border border-neutral-300">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 hover:bg-neutral-100 transition-colors text-neutral-600"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 hover:bg-neutral-100 transition-colors text-neutral-600"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-neutral-900">
                        {formatIDR(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {hasHydrated && items.length > 0 && (
            <div className="border-t border-neutral-200 px-6 py-5 bg-neutral-50/50 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Subtotal</span>
                <span className="font-semibold text-neutral-900">{formatIDR(currentSubtotal)}</span>
              </div>
              <p className="text-[11px] text-neutral-500">
                Taxes and shipping calculated at checkout.
              </p>

              {checkoutNotice && (
                <div className="p-3 bg-neutral-900 text-white text-xs space-y-1">
                  <p className="font-medium">Checkout Flow Ready</p>
                  <p className="text-neutral-300">
                    Review your order details on the dedicated cart page.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="w-full py-3 border border-neutral-900 text-center text-xs font-medium uppercase tracking-wider text-neutral-900 hover:bg-neutral-100 transition-colors"
                >
                  View Cart
                </Link>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5"
                >
                  Checkout <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
