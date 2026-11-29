"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Subtle fixed top reading progress bar synced to page scroll position.
 */
export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-accent-text to-accent print:hidden"
    />
  );
}
