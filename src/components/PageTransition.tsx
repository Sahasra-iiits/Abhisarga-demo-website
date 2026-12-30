"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/**
 * Projected-frame route transition: each new route arrives as a freshly projected
 * cinema frame settling out of projector aperture darkness into crisp focus.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, scale: 0.992, filter: "brightness(0.72)" }}
      animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }}
      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
