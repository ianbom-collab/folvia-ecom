"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { footerLinks } from "@/data/navigation";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");
  const shouldReduceMotion = useReducedMotion();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: shouldReduceMotion ? 0 : 0.02,
      },
    },
  };

  const columnVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.55,
        ease: EASING_EDITORIAL,
      },
    },
  };

  return (
    <footer className="bg-neutral-900 text-white pt-16 pb-12 border-t border-neutral-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid with Progressive Staggered Entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -30px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-neutral-800"
        >
          {/* Brand Intro Column */}
          <motion.div variants={columnVariants} className="lg:col-span-2 pr-0 lg:pr-8">
            <h3 className="text-xl font-light tracking-[0.25em] text-white uppercase mb-4">
              FOLVIA
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4 max-w-sm">
              FOLVIA is an industrial design studio based in Surabaya, Indonesia.
              We reimagine everyday hydration through flat-pack geometry, durable materials,
              and refined minimalism.
            </p>
            <p className="text-xs text-neutral-500 tracking-wide uppercase">
              Designed to move with you.
            </p>
          </motion.div>

          {/* Shop Column */}
          <motion.div variants={columnVariants}>
            <h4 className="text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Column */}
          <motion.div variants={columnVariants}>
            <h4 className="text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-4">
              Support
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter Column */}
          <motion.div variants={columnVariants}>
            <h4 className="text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-4">
              Join Our Journal
            </h4>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              Receive updates on seasonal editions, sustainable design insights, and studio dispatches.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-neutral-800/80 text-emerald-400 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you for subscribing to FOLVIA Journal.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter email address"
                    className="w-full bg-neutral-800/90 text-white text-xs px-3.5 py-3 pr-10 border border-neutral-700 placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Submit newsletter subscription"
                    className="absolute right-0 top-0 h-full px-3 text-neutral-400 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && <p className="text-[11px] text-red-400">{error}</p>}
              </form>
            )}
          </motion.div>
        </motion.div>

        {/* Bottom Bar: Payments, Currency & Copyright */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1, margin: "0px 0px -20px 0px" }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASING_EDITORIAL }}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-400"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-800 text-[11px] text-neutral-300 rounded-none border border-neutral-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              Indonesia (IDR Rp)
            </span>
            <span className="text-neutral-500">|</span>
            <span>Studio Surabaya</span>
          </div>

          {/* Payment Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] uppercase font-mono text-neutral-400">
            <span className="px-2 py-1 bg-neutral-800 border border-neutral-700">QRIS</span>
            <span className="px-2 py-1 bg-neutral-800 border border-neutral-700">BCA</span>
            <span className="px-2 py-1 bg-neutral-800 border border-neutral-700">Mandiri</span>
            <span className="px-2 py-1 bg-neutral-800 border border-neutral-700">Visa</span>
            <span className="px-2 py-1 bg-neutral-800 border border-neutral-700">Mastercard</span>
            <span className="px-2 py-1 bg-neutral-800 border border-neutral-700">Apple Pay</span>
          </div>

          <div className="text-center sm:text-right text-[11px] text-neutral-400">
            © {new Date().getFullYear()} FOLVIA. Designed to Move With You.
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
