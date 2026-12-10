import type { Variants } from "framer-motion";

export function createAnimationVariants(reducedMotion: boolean) {
  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: reducedMotion ? 0 : 0.45, ease: "easeOut" },
    },
  };

  const slideUp: Variants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.5, ease: "easeOut" },
    },
  };

  const staggerChildren: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reducedMotion ? 0 : 0.1 },
    },
  };

  const hover: Variants = {
    rest: { y: 0 },
    hover: { y: reducedMotion ? 0 : -4, transition: { duration: 0.2 } },
  };

  return { fadeIn, slideUp, staggerChildren, hover };
}
