import type { Variants, Transition } from "motion/react";

export const EASING_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASING_SUBTLE = [0.25, 0.8, 0.25, 1] as const;

export const defaultTransition: Transition = {
  duration: 0.6,
  ease: EASING_EDITORIAL,
};

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASING_EDITORIAL,
    },
  },
};

export const fadeDown: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASING_EDITORIAL,
    },
  },
};

export const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -28,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: EASING_EDITORIAL,
    },
  },
};

export const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: 28,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: EASING_EDITORIAL,
    },
  },
};

export const scaleReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: EASING_EDITORIAL,
    },
  },
};

export const cardEntrance: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: EASING_EDITORIAL,
    },
  },
};

export const createStaggerContainer = (
  staggerInterval = 0.07,
  delayChildren = 0.04
): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerInterval,
      delayChildren,
    },
  },
});

export const staggerContainer = createStaggerContainer(0.07, 0.04);
export const gridCascade = createStaggerContainer(0.06, 0.02);

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
};
