"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/**
 * Lightweight cinema route transition.
 * Intentionally avoids persistent `transform` or `filter` inline styles so
 * `position: fixed` modals, lightboxes, and overlays inside pages stay anchored
 * to the viewport (never trapped inside a CSS containing block).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
