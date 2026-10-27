"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { formatIDR } from "@/lib/format";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotal, hasHydrated } = useCartStore();
  const [orderNote, setOrderNote] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const currentSubtotal = subtotal();
  const freeShippingThreshold = 500000;
  const isFreeShipping = currentSubtotal >= freeShippingThreshold;
  const shippingAmount = isFreeShipping || currentSubtotal === 0 ? 0 : 25000;
  const totalAmount = currentSubtotal + shippingAmount;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      clearCart();
    }, 2000);
  };

  if (!hasHydrated) {
    return (
      <div className="bg-white min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-neutral-100 w-48" />
            <div className="h-64 bg-neutral-100" />
          </div>
        </div>
      </div>
    );
  }

  if (checkoutComplete) {
    return (
      <div className="bg-white min-h-[70vh] flex items-center justify-center py-20 px-4">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: EASING_EDITORIAL }}
          className="max-w-md w-full text-center border border-neutral-200 p-8 sm:p-12 bg-neutral-50"
        >
          <div className="w-12 h-12 bg-neutral-900 text-white rounded-full flex items-center justify-center mx-auto mb-6">
            ✓
          </div>
          <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
            Order Confirmed
          </span>
          <h1 className="text-2xl font-light uppercase tracking-tight text-neutral-900 mb-3">
            Terima Kasih Atas Pesanan Anda
          </h1>
          <p className="text-xs text-neutral-600 font-light leading-relaxed mb-6">
            Your FOLVIA order has been placed. An order confirmation invoice and tracking code will be transmitted to your registered email.
          </p>
          <div className="p-4 bg-white border border-neutral-200 text-xs font-mono text-neutral-700 mb-8">
            Order Reference: FLV-{Math.floor(100000 + Math.random() * 900000)}
          </div>
          <Link
            href="/shop"
            onClick={() => setCheckoutComplete(false)}
            className="inline-block w-full py-3 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white min-h-[65vh] flex items-center justify-center py-20 px-4">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASING_EDITORIAL }}
          className="text-center max-w-md mx-auto"
        >
          <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6 text-neutral-400">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900 mb-3">
            Your Bag is Empty
          </h1>
          <p className="text-xs text-neutral-500 font-light leading-relaxed mb-8">
            Explore our collection of planar reusable bottles, double-wall steel flasks, and carry accessories designed in Surabaya.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            <span>Explore The Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-10 sm:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASING_EDITORIAL }}
          className="flex items-center justify-between pb-6 mb-8 border-b border-neutral-200"
        >
          <div>
            <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-medium block mb-1">
              Shopping Bag
            </span>
            <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-neutral-900">
              Review Your Selection ({items.reduce((acc, i) => acc + i.quantity, 0)})
            </h1>
          </div>
          <button
            onClick={() => clearCart()}
            className="text-xs text-neutral-400 hover:text-neutral-900 underline transition-colors"
          >
            Clear Entire Bag
          </button>
        </motion.div>

        {/* Free Shipping Alert Bar */}
        <div className="p-4 bg-neutral-50 border border-neutral-200 mb-10">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-neutral-700 font-medium">
              {isFreeShipping ? (
                <span className="text-emerald-700 font-medium">
                  ✓ Complimentary Domestic Delivery Unlocked!
                </span>
              ) : (
                <span>
                  Add{" "}
                  <strong className="text-neutral-900">
                    {formatIDR(freeShippingThreshold - currentSubtotal)}
                  </strong>{" "}
                  more for Free Indonesia Shipping
                </span>
              )}
            </span>
            <span className="font-mono text-neutral-500">
              {Math.min(100, Math.round((currentSubtotal / freeShippingThreshold) * 100))}%
            </span>
          </div>
          <div className="w-full bg-neutral-200 h-1.5 overflow-hidden">
            <div
              className="bg-neutral-900 h-full transition-all duration-300"
              style={{
                width: `${Math.min(100, (currentSubtotal / freeShippingThreshold) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
          {/* Left Column: Items List */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    layout
                    key={`${item.productSlug}-${item.variantId}`}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: EASING_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <div className="py-6 flex gap-4 sm:gap-6">
                      {/* Thumbnail */}
                      <Link
                        href={`/products/${item.productSlug}`}
                        className="relative w-20 h-24 sm:w-28 sm:h-32 bg-neutral-100 shrink-0 border border-neutral-200 overflow-hidden"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </Link>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <Link
                                href={`/products/${item.productSlug}`}
                                className="text-sm sm:text-base font-normal uppercase tracking-wide text-neutral-900 hover:underline"
                              >
                                {item.name}
                              </Link>
                              <p className="text-xs text-neutral-500 font-light mt-0.5">
                                {item.variantName}
                              </p>
                            </div>
                            <span className="text-sm font-medium text-neutral-900 font-mono">
                              {formatIDR(item.price * item.quantity)}
                            </span>
                          </div>

                          <div className="text-[11px] text-neutral-400 font-mono mt-1">
                            Unit Price: {formatIDR(item.price)}
                          </div>
                        </div>

                        {/* Quantity & Delete */}
                        <div className="flex items-center justify-between pt-4 mt-2">
                          <div className="flex items-center border border-neutral-300">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1.5 sm:p-2 text-neutral-500 hover:text-neutral-900"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-mono font-medium text-neutral-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1.5 sm:p-2 text-neutral-500 hover:text-neutral-900"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Note */}
            <div className="mt-8">
              <label
                htmlFor="order-note"
                className="text-xs uppercase tracking-wider text-neutral-700 font-medium block mb-2"
              >
                Special Delivery Notes / Corporate Inscription Requests
              </label>
              <textarea
                id="order-note"
                rows={3}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Add gate pass instructions, gift note inscription, or billing tax identification..."
                className="w-full p-3.5 border border-neutral-300 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASING_EDITORIAL }}
            className="lg:col-span-4"
          >
            <div className="bg-neutral-50 border border-neutral-200 p-6 sm:p-8 sticky top-24">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 pb-4 mb-4 border-b border-neutral-200">
                Order Summary
              </h2>

              <div className="space-y-3 text-xs mb-6 pb-6 border-b border-neutral-200">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="font-mono text-neutral-900 font-medium">
                    {formatIDR(currentSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Estimated Domestic Shipping</span>
                  <span className="font-mono text-neutral-900 font-medium">
                    {shippingAmount === 0 ? "FREE" : formatIDR(shippingAmount)}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Estimated VAT (11% included)</span>
                  <span className="font-mono text-neutral-900">
                    {formatIDR(Math.round(currentSubtotal * 0.11))}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="text-sm font-medium uppercase tracking-wider text-neutral-900">
                  Total (IDR)
                </span>
                <span className="text-xl sm:text-2xl font-normal text-neutral-900 font-mono">
                  {formatIDR(totalAmount)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-3.5 px-6 bg-neutral-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isCheckingOut ? (
                  <span>Processing Secure Checkout...</span>
                ) : (
                  <>
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="mt-6 pt-6 border-t border-neutral-200 space-y-2.5 text-[11px] text-neutral-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>256-bit SSL encrypted checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>JNE / SiCepat tracking dispatch in 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-neutral-700 shrink-0" />
                  <span>30-day domestic return guarantee</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mt-6 pt-4 border-t border-neutral-200 text-center">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-2">
                  Accepted Payment Methods
                </span>
                <div className="flex items-center justify-center gap-2 flex-wrap text-[10px] font-mono text-neutral-500">
                  <span className="px-1.5 py-0.5 border border-neutral-300 bg-white">QRIS</span>
                  <span className="px-1.5 py-0.5 border border-neutral-300 bg-white">BCA</span>
                  <span className="px-1.5 py-0.5 border border-neutral-300 bg-white">Mandiri</span>
                  <span className="px-1.5 py-0.5 border border-neutral-300 bg-white">Visa</span>
                  <span className="px-1.5 py-0.5 border border-neutral-300 bg-white">Mastercard</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
