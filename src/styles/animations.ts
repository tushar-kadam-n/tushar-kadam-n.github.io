import type { Variants } from "framer-motion";

export function createAnimationVariants(reducedMotion: boolean) {
  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: reducedMotion ? 0 : 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const slideUp: Variants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.44,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const staggerChildren: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reducedMotion ? 0 : 0.075 },
    },
  };

  const hover: Variants = {
    rest: { y: 0 },
    hover: { y: reducedMotion ? 0 : -4, transition: { duration: 0.2 } },
  };

  return { fadeIn, slideUp, staggerChildren, hover };
}
