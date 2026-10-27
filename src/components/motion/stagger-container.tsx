"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASING_EDITORIAL } from "@/lib/animations/variants";

interface StaggerContainerProps {
  children: ReactNode;
  staggerInterval?: number;
  delayChildren?: number;
  className?: string;
  threshold?: number;
  margin?: string;
  once?: boolean;
}

export function StaggerContainer({
  children,
  staggerInterval = 0.06,
  delayChildren = 0.02,
  className = "",
  threshold = 0.08,
  margin = "0px 0px -40px 0px",
  once = true,
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : staggerInterval,
        delayChildren: shouldReduceMotion ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
  scale?: number;
}

export function StaggerItem({
  children,
  className = "",
  distance = 20,
  duration = 0.5,
  scale = 0.985,
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: shouldReduceMotion
      ? { opacity: 0 }
      : { opacity: 0, y: distance, scale },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: EASING_EDITORIAL,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
