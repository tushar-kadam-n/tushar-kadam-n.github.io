import { motion, useReducedMotion } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";
import { createAnimationVariants } from "../../styles/animations";

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
}

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const reducedMotion = useReducedMotion();
  const variants = createAnimationVariants(reducedMotion ?? false);
  return (
    <motion.div
      className={className}
      variants={variants.slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reducedMotion ? 0 : 0.44,
        ease: [0.22, 1, 0.36, 1],
        delay: reducedMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
