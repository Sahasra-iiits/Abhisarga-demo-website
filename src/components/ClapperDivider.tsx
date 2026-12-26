"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface ClapperDividerProps {
  label?: string;
  scene?: string;
}

/**
 * Interactive hinged cinema clapperboard divider.
 * - Snaps open & shut automatically when scrolled into view
 * - Snaps again with a golden flash & take increment when clicked
 */
export function ClapperDivider({
  label = "ABHISARGA '27",
  scene = "SCENE 01",
}: ClapperDividerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [clapping, setClapping] = useState(false);
  const [flash, setFlash] = useState(false);
  const [take, setTake] = useState(1);

  const triggerClap = useCallback((incrementTake: boolean) => {
    setClapping(false);
    // Restart animation cleanly on next frame
    requestAnimationFrame(() => {
      setClapping(true);
      if (incrementTake) {
        setTake((t) => t + 1);
      }
      setTimeout(() => {
        setFlash(true);
        setTimeout(() => setFlash(false), 260);
      }, 280);
      setTimeout(() => setClapping(false), 700);
    });
  }, []);

  useEffect(() => {
    if (inView) {
      triggerClap(false);
    }
  }, [inView, triggerClap]);

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center py-6 select-none"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/45 to-gold/75" />

      <button
        type="button"
        onClick={() => triggerClap(true)}
        className="group relative mx-4 cursor-pointer focus:outline-none"
        title="Click to clap!"
        aria-label={`${scene} ${label} clapperboard divider — click to clap`}
      >
        {/* Golden impact flash ring */}
        <motion.span
          animate={
            flash
              ? { opacity: [0, 0.9, 0], scale: [0.85, 1.35, 1.6] }
              : { opacity: 0, scale: 0.85 }
          }
          transition={{ duration: 0.28 }}
          className="pointer-events-none absolute -inset-3 rounded-lg bg-gold-bright/35 blur-md"
        />

        {/* Clapperboard assembly */}
        <motion.div
          animate={clapping ? { y: [0, -3, 2, 0] } : { y: 0 }}
          transition={{ duration: 0.48, times: [0, 0.4, 0.65, 1] }}
          className="relative w-40 pt-3 transition-transform group-hover:scale-105"
        >
          {/* Hinged Top Striped Arm */}
          <motion.div
            style={{
              transformOrigin: "left bottom",
              backgroundImage:
                "repeating-linear-gradient(-45deg, #F5EBD7 0px, #F5EBD7 9px, #191817 9px, #191817 18px)",
            }}
            initial={{ rotate: -22 }}
            animate={
              clapping
                ? { rotate: [-2, -32, 0, -2, 0] }
                : { rotate: 0 }
            }
            transition={{
              duration: 0.52,
              times: [0, 0.35, 0.58, 0.78, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-0 right-0 top-0 z-10 h-3.5 rounded-t-[3px] border border-gold/75 shadow-md"
          />

          {/* Hinge Rivet */}
          <span className="absolute left-1 top-2.5 z-20 h-2 w-2 rounded-full border border-gold bg-[#3a3532]" />

          {/* Clapperboard Body */}
          <div className="overflow-hidden rounded-b-[4px] border border-gold/65 bg-charcoal shadow-[0_8px_22px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-2 border-b border-gold/25 px-3 py-1.5 text-[9px] font-bold tracking-[0.18em] text-gold uppercase">
              <span>{scene}</span>
              <span className="text-champagne">T{String(take).padStart(2, "0")}</span>
            </div>
            <div className="px-3 py-1 text-center text-[9px] font-semibold tracking-[0.22em] text-cream/90 uppercase">
              {label}
            </div>
          </div>
        </motion.div>
      </button>

      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/45 to-gold/75" />
    </div>
  );
}
