"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Razor-thin golden 35mm cinema scroll progress bar anchored at the top edge
 * of every page, with subtle live percentage marker.
 */
export function ScrollProgressReel() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [showPct, setShowPct] = useState(false);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => setShowPct(v > 0.04));
  }, [scrollYProgress]);

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[3px] bg-black/30" aria-hidden="true">
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-full bg-gradient-to-r from-burgundy via-gold to-gold-bright shadow-[0_0_12px_rgba(242,201,114,0.85)]"
      />
      {showPct && (
        <span className="sr-only">Reading progress indicator active</span>
      )}
    </div>
  );
}
