"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type LoaderTone = "burgundy" | "crt" | "sepia";

interface GlobalPhoenixLoaderProps {
  visible: boolean;
  progress?: number;
  message?: string;
  tone?: LoaderTone;
}

const FRAME_COUNT = 9;
const FRAMES = Array.from({ length: FRAME_COUNT }, (_, i) => `/assets/phoenix-frames/frame-${i}.png`);

/**
 * Full-screen Abhisarga 2027 Animated Phoenix Loader.
 * Adapts projection room tint based on destination route:
 * - burgundy: default grand cinema theatre
 * - crt: 80s phosphor terminal for /hackathon
 * - sepia: Kodachrome film vault for /archive
 */
export function GlobalPhoenixLoader({
  visible,
  progress = 64,
  message = "Preparing the scene...",
  tone = "burgundy",
}: GlobalPhoenixLoaderProps) {
  const bgClass =
    tone === "crt" ? "bg-[#0a1c1c]" : tone === "sepia" ? "bg-[#23140b]" : "bg-[#4B0714]";
  const glowStyle =
    tone === "crt"
      ? "radial-gradient(circle at 50% 42%, rgba(47,165,160,0.28) 0%, rgba(16,66,64,0.45) 42%, rgba(6,16,16,0.94) 86%)"
      : tone === "sepia"
      ? "radial-gradient(circle at 50% 42%, rgba(224,162,74,0.28) 0%, rgba(92,50,18,0.48) 40%, rgba(18,9,4,0.94) 86%)"
      : "radial-gradient(circle at 50% 42%, rgba(214,163,75,0.28) 0%, rgba(105,13,28,0.45) 38%, rgba(35,3,9,0.92) 86%)";
  const [frameIdx, setFrameIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const id = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % FRAME_COUNT);
    }, 95); // Smooth ~10.5fps hand-crafted animation loop
    return () => clearInterval(id);
  }, [visible, reducedMotion]);

  const rounded = Math.round(Math.max(0, Math.min(100, progress)));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="global-phoenix-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          transition={{ duration: 0.35 }}
          className={`fixed inset-0 z-[240] flex flex-col items-center justify-center overflow-hidden px-6 text-cream ${bgClass}`}
          role="status"
          aria-live="polite"
          aria-label="Loading Abhisarga 2027"
        >
          {/* Radial golden illumination & dark vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: glowStyle }}
          />

          {/* Subtle ornamental antique-gold inner frame */}
          <div className="pointer-events-none absolute inset-4 rounded-sm border border-gold/30 sm:inset-7" />

          {/* 35mm Film-Leader Sprocket Borders */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex h-8 items-center justify-around border-b border-gold/30 bg-[#1a0409]/85 px-4" aria-hidden="true">
            {Array.from({ length: 22 }).map((_, i) => (
              <span key={`lt-${i}`} className="h-3.5 w-5 rounded-[2px] bg-[#dfb25c]/65" />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-8 items-center justify-around border-t border-gold/30 bg-[#1a0409]/85 px-4" aria-hidden="true">
            {Array.from({ length: 22 }).map((_, i) => (
              <span key={`lb-${i}`} className="h-3.5 w-5 rounded-[2px] bg-[#dfb25c]/65" />
            ))}
          </div>

          {/* Floating golden dust particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                style={{
                  left: `${(i * 19 + 7) % 92}%`,
                  top: `${(i * 23 + 11) % 86}%`,
                  width: (i % 2) + 2,
                  height: (i % 2) + 2,
                }}
                animate={{ y: [-12, 12, -12], opacity: [0.15, 0.72, 0.15] }}
                transition={{ duration: 4.5 + (i % 3), repeat: Infinity, delay: i * 0.25 }}
                className="absolute rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]"
              />
            ))}
          </div>

          {/* Center Animated Transparent Phoenix */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-[190px] w-[210px] items-center justify-center sm:h-[220px] sm:w-[240px]">
              {/* Soft golden ambient aura */}
              <div
                className="pointer-events-none absolute inset-2 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(242,201,114,0.34) 0%, rgba(214,163,75,0.08) 60%, transparent 78%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FRAMES[reducedMotion ? 0 : frameIdx]}
                alt="Abhisarga 2027 animated flying phoenix"
                className="relative z-10 h-full w-full select-none object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)]"
                draggable={false}
              />
            </div>

            {/* Subtle grounded shadow ellipse */}
            <div className="mt-1 h-2.5 w-28 rounded-full bg-black/35 blur-md" />

            {/* Title */}
            <h2 className="mt-6 font-display text-3xl tracking-wider gold-text-gradient sm:text-4xl">
              ABHISARGA 2027
            </h2>
            <p className="mt-1.5 font-mono text-[10px] font-bold tracking-[0.28em] text-champagne/85 uppercase sm:text-xs">
              35MM REEL LEADER • {rounded < 45 ? "FRAME 03" : rounded < 80 ? "FRAME 02" : "FRAME 01"}
            </p>

            {/* Antique-gold Progress Bar */}
            <div className="mt-6 w-64 sm:w-80">
              <div className="relative h-2.5 overflow-hidden rounded-full border border-gold/45 bg-[#2a040b] shadow-inner">
                <motion.div
                  animate={{ width: `${rounded}%` }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-gold via-gold-bright to-gold shadow-[0_0_12px_rgba(242,201,114,0.7)]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-medium text-champagne/80">
                <span>{message}</span>
                <span className="font-mono font-bold text-gold-bright">{rounded}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
