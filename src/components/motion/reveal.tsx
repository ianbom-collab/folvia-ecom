"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

export type RevealDirection = "up" | "down" | "left" | "right" | "scale" | "fade";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  threshold?: number;
  margin?: string;
  once?: boolean;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  distance = 24,
  className = "",
  threshold = 0.1,
  margin = "0px 0px -40px 0px",
  once = true,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once, amount: threshold, margin }}
        transition={{ duration: 0.2, delay: Math.min(delay, 0.05) }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const getInitial = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: distance };
      case "down":
        return { opacity: 0, y: -distance };
      case "left":
        return { opacity: 0, x: -distance };
      case "right":
        return { opacity: 0, x: distance };
      case "scale":
        return { opacity: 0, scale: 1.04 };
      case "fade":
      default:
        return { opacity: 0 };
    }
  };

  const getTarget = () => {
    switch (direction) {
      case "scale":
        return { opacity: 1, scale: 1 };
      case "up":
      case "down":
        return { opacity: 1, y: 0 };
      case "left":
      case "right":
        return { opacity: 1, x: 0 };
      case "fade":
      default:
        return { opacity: 1 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={getTarget()}
      viewport={{ once, amount: threshold, margin }}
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
