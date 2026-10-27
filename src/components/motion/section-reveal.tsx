"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  threshold?: number;
  margin?: string;
}

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  threshold = 0.08,
  margin = "0px 0px -40px 0px",
}: SectionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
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
