"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  scaleFrom?: number;
  mask?: "none" | "inset" | "clip-left" | "clip-right";
  threshold?: number;
  margin?: string;
}

export function ImageReveal({
  children,
  className = "",
  duration = 0.8,
  delay = 0,
  scaleFrom = 1.05,
  mask = "none",
  threshold = 0.1,
  margin = "0px 0px -40px 0px",
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: threshold, margin }}
        transition={{ duration: 0.3, delay: Math.min(delay, 0.05) }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const getMaskInitial = () => {
    switch (mask) {
      case "inset":
        return { clipPath: "inset(6% 0% 6% 0%)", opacity: 0, scale: scaleFrom };
      case "clip-left":
        return { clipPath: "inset(0% 10% 0% 0%)", opacity: 0, scale: scaleFrom };
      case "clip-right":
        return { clipPath: "inset(0% 0% 0% 10%)", opacity: 0, scale: scaleFrom };
      case "none":
      default:
        return { opacity: 0, scale: scaleFrom };
    }
  };

  const getMaskTarget = () => {
    switch (mask) {
      case "inset":
      case "clip-left":
      case "clip-right":
        return { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 };
      case "none":
      default:
        return { opacity: 1, scale: 1 };
    }
  };

  return (
    <motion.div
      initial={getMaskInitial()}
      whileInView={getMaskTarget()}
      viewport={{ once: true, amount: threshold, margin }}
      transition={{
        duration,
        delay,
        ease: EASING_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
