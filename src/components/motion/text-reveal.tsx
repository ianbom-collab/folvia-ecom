"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  className?: string;
  threshold?: number;
  margin?: string;
}

export function TextReveal({
  children,
  delay = 0,
  duration = 0.55,
  yOffset = 20,
  className = "",
  threshold = 0.1,
  margin = "0px 0px -40px 0px",
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: threshold, margin }}
        transition={{ duration: 0.2, delay: Math.min(delay, 0.04) }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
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
