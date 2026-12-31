"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useCinemaMotion";

/**
 * Subtle recurring 35mm film-frame edge HUD (e.g. REEL 01 · FRAME 24A)
 * that communicates the entire website is one continuous roll of film.
 * Strictly pointer-events-none and ultra-lightweight.
 */
export function GlobalFilmFrameHud() {
  const { scrollYProgress } = useScroll();
  const reduced = usePrefersReducedMotion();
  const [frameLabel, setFrameLabel] = useState("24A");
  const [visible, setVisible] = useState(false);

  const subtleOpacity = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 0.72, 0.72, 0.25]);
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    let lastFrame = "";
    let lastVisible = false;
    return scrollYProgress.on("change", (v) => {
      const nextFrame = `${24 + Math.min(35, Math.floor(v * 35))}A`;
      if (nextFrame !== lastFrame) {
        lastFrame = nextFrame;
        setFrameLabel(nextFrame);
      }
      const nextVisible = v > 0.03;
      if (nextVisible !== lastVisible) {
        lastVisible = nextVisible;
        setVisible(nextVisible);
      }
    });
  }, [scrollYProgress]);

  if (reduced || !visible) return null;

  return (
    <>
      {/* Continuous vertical perforated 35mm film-strip thread running the entire site */}
      <div
        className="pointer-events-none fixed right-1.5 top-24 bottom-24 z-[42] hidden w-2.5 overflow-hidden rounded-full border border-gold/15 bg-[#0e0908]/45 xl:block"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleY: spineScaleY, transformOrigin: "50% 0%" }}
          className="h-full w-full bg-gradient-to-b from-gold/30 via-gold-bright/80 to-burgundy/70"
        />
      </div>

      <motion.div
        style={{ opacity: subtleOpacity }}
        className="pointer-events-none fixed bottom-5 left-1/2 z-[45] hidden -translate-x-1/2 items-center gap-3 rounded-full border border-gold/25 bg-[#120b0a]/75 px-3.5 py-1 font-mono text-[9px] font-bold tracking-[0.26em] text-champagne/80 uppercase shadow-lg backdrop-blur-sm md:flex"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_6px_#F2C972]" />
        <span>35MM</span>
        <span className="text-gold/50">•</span>
        <span className="text-gold-bright tabular-nums">FRM {frameLabel}</span>
      </motion.div>
    </>
  );
}

interface FilmBurnBridgeProps {
  className?: string;
  tone?: "gold" | "crimson";
}

/**
 * Reusable warm edge film-burn & light-leak transition bridge for major scene cuts.
 * Placed sparingly between signature sections (e.g. Hero → Golden Ticket, FAQ → Finale).
 */
export function FilmBurnBridge({ className = "", tone = "gold" }: FilmBurnBridgeProps) {
  const grad =
    tone === "crimson"
      ? "radial-gradient(ellipse at 22% 50%, rgba(255,146,66,0.34) 0%, rgba(168,38,24,0.22) 32%, transparent 66%), radial-gradient(ellipse at 78% 50%, rgba(242,201,114,0.28) 0%, rgba(105,13,28,0.18) 38%, transparent 68%)"
      : "radial-gradient(ellipse at 50% 50%, rgba(255,222,135,0.42) 0%, rgba(214,132,42,0.2) 36%, rgba(105,13,28,0.12) 60%, transparent 80%)";

  return (
    <div
      className={`pointer-events-none relative h-16 w-full overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 animate-film-leak"
        style={{ background: grad }}
      />
      <div
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 opacity-50"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(242,201,114,0.65) 28%, rgba(255,244,205,0.9) 50%, rgba(242,201,114,0.65) 72%, transparent 100%)",
        }}
      />
    </div>
  );
}
