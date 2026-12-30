"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type LoaderTone = "burgundy" | "crt" | "sepia";

interface GlobalPhoenixLoaderProps {
  visible: boolean;
  progress?: number;
  message?: string;
  tone?: LoaderTone;
}

const FRAME_COUNT = 9;
const FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/assets/phoenix-frames/frame-${i}.png`
);

// Trailing golden ember sparks sweeping behind the Phoenix's wings & tail
const EMBERS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  y: -52 + (i % 6) * 20,
  size: i % 3 === 0 ? 5 : 3,
  driftX: -95 - (i % 4) * 32,
  driftY: ((i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 10)),
  delay: (i * 0.08) % 0.65,
  duration: 0.72 + (i % 3) * 0.18,
}));

/**
 * Full-screen Abhisarga 2027 Cinematic Phoenix Reel-Leader Loader.
 * Features:
 * - Zero-rerender 9-frame flying Phoenix (swaps img.src via ref) with entrance swoop & exit surge
 * - Concentric rotating 35mm projector iris crosshair rings & expanding wingbeat shockwave
 * - Trailing golden wing-ember sparks
 * - Live countdown stamp (03 → 02 → 01 → ACTION) & glossy gold progress bar
 * - Adapts projection tint (burgundy default, warm sepia for /archive)
 */
export function GlobalPhoenixLoader({
  visible,
  progress = 64,
  message = "Preparing the scene...",
  tone = "burgundy",
}: GlobalPhoenixLoaderProps) {
  const phoenixImgRef = useRef<HTMLImageElement | null>(null);
  const frameRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isSepia = tone === "sepia";
  const bgClass = isSepia ? "bg-[#21120a]" : "bg-[#3d0611]";
  const glowStyle = isSepia
    ? "radial-gradient(circle at 50% 42%, rgba(235,176,82,0.34) 0%, rgba(102,52,18,0.48) 42%, rgba(16,8,3,0.95) 86%)"
    : "radial-gradient(circle at 50% 42%, rgba(242,196,98,0.34) 0%, rgba(110,14,30,0.48) 40%, rgba(24,2,7,0.94) 86%)";

  useEffect(() => {
    if (typeof window === "undefined") return;
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Warm the browser cache so every wingbeat plays crisply with zero flicker
    FRAMES.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  // Direct DOM frame swap — silky smooth ~12fps wingbeats with ZERO React re-renders
  useEffect(() => {
    if (!visible || reducedMotion) return;
    const id = window.setInterval(() => {
      frameRef.current = (frameRef.current + 1) % FRAME_COUNT;
      if (phoenixImgRef.current) {
        phoenixImgRef.current.src = FRAMES[frameRef.current];
      }
    }, 82);
    return () => window.clearInterval(id);
  }, [visible, reducedMotion]);

  const rounded = Math.round(Math.max(0, Math.min(100, progress)));
  const countdown =
    rounded < 35 ? "03" : rounded < 68 ? "02" : rounded < 96 ? "01" : "★";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="global-phoenix-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
          }}
          transition={{ duration: 0.12 }}
          className={`pointer-events-none fixed inset-0 z-[240] flex flex-col items-center justify-center overflow-hidden px-6 text-cream ${bgClass}`}
          role="status"
          aria-live="polite"
          aria-label="Loading Abhisarga 2027"
        >
          {/* Radial golden illumination & theatre vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: glowStyle }}
            aria-hidden="true"
          />

          {/* Subtle projector crosshair lines spanning the reel leader */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gold/15" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold/15" aria-hidden="true" />

          {/* Ornamental antique-gold inner frame */}
          <div className="pointer-events-none absolute inset-4 rounded-sm border border-gold/30 sm:inset-7" aria-hidden="true" />

          {/* Moving 35mm film-leader sprocket borders */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex h-8 items-center justify-around border-b border-gold/35 bg-[#160308]/90 px-4"
            aria-hidden="true"
          >
            {Array.from({ length: 22 }).map((_, i) => (
              <span key={`lt-${i}`} className="h-3.5 w-5 rounded-[2px] bg-[#e5bd6c]/75" />
            ))}
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-8 items-center justify-around border-t border-gold/35 bg-[#160308]/90 px-4"
            aria-hidden="true"
          >
            {Array.from({ length: 22 }).map((_, i) => (
              <span key={`lb-${i}`} className="h-3.5 w-5 rounded-[2px] bg-[#e5bd6c]/75" />
            ))}
          </div>

          {/* Center Phoenix & Rotating 35mm Projector Iris */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-[230px] w-[250px] items-center justify-center sm:h-[264px] sm:w-[290px]">
              {/* Outer slow-rotating dashed brass countdown dial */}
              <motion.div
                initial={reducedMotion ? undefined : { rotate: 0, scale: 0.85, opacity: 0 }}
                animate={reducedMotion ? { opacity: 0.45 } : { rotate: 360, scale: 1, opacity: 0.7 }}
                transition={{
                  rotate: { duration: 14, repeat: Infinity, ease: "linear" },
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.3 },
                }}
                className="pointer-events-none absolute h-[218px] w-[218px] rounded-full border-2 border-dashed border-gold/45 sm:h-[252px] sm:w-[252px]"
                aria-hidden="true"
              />

              {/* Inner counter-rotating fine aperture ring */}
              <motion.div
                initial={reducedMotion ? undefined : { rotate: 0, scale: 0.8 }}
                animate={reducedMotion ? undefined : { rotate: -360, scale: 1 }}
                transition={{
                  rotate: { duration: 9, repeat: Infinity, ease: "linear" },
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                }}
                className="pointer-events-none absolute h-[176px] w-[176px] rounded-full border border-gold-bright/50 sm:h-[204px] sm:w-[204px]"
                aria-hidden="true"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-gold-bright shadow-[0_0_10px_#F2C972]" />
                <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-gold-bright shadow-[0_0_10px_#F2C972]" />
              </motion.div>

              {/* Expanding wingbeat golden shockwave ring */}
              {!reducedMotion && (
                <motion.div
                  initial={{ scale: 0.65, opacity: 0.75 }}
                  animate={{ scale: 1.48, opacity: 0 }}
                  transition={{ duration: 0.95, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute h-36 w-36 rounded-full border-2 border-gold-bright/70 sm:h-44 sm:w-44"
                  aria-hidden="true"
                />
              )}

              {/* Warm pulsing golden halo behind the Phoenix */}
              <motion.div
                animate={reducedMotion ? undefined : { scale: [0.95, 1.12, 0.95], opacity: [0.55, 0.95, 0.55] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-4 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,222,135,0.52) 0%, rgba(214,163,75,0.16) 58%, transparent 78%)",
                }}
                aria-hidden="true"
              />

              {/* Trailing golden feather embers sweeping off the tail */}
              {!reducedMotion && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-0" aria-hidden="true">
                  {EMBERS.map((e) => (
                    <motion.span
                      key={e.id}
                      style={{
                        top: e.y,
                        width: e.size,
                        height: e.size,
                      }}
                      initial={{ x: 0, y: 0, opacity: 0, scale: 1 }}
                      animate={{
                        x: e.driftX,
                        y: e.driftY,
                        opacity: [0, 0.95, 0],
                        scale: [1, 0.6, 0.2],
                      }}
                      transition={{
                        duration: e.duration,
                        repeat: Infinity,
                        delay: e.delay,
                        ease: "easeOut",
                      }}
                      className="absolute rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]"
                    />
                  ))}
                </div>
              )}

              {/* Heroic Flying Phoenix (swoops in, gently bobs — NO exit prop alongside repeat:Infinity so AnimatePresence always unmounts cleanly!) */}
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { scale: 0.72, y: 18, rotate: -8, opacity: 0 }}
                animate={
                  reducedMotion
                    ? { opacity: 1 }
                    : { scale: 1, y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5], opacity: 1 }
                }
                transition={{
                  scale: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.24 },
                  y: { duration: 1.05, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 1.05, repeat: Infinity, ease: "easeInOut" },
                }}
                className="relative z-10 h-[190px] w-[210px] sm:h-[224px] sm:w-[248px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  ref={phoenixImgRef}
                  src={FRAMES[0]}
                  alt="Abhisarga 2027 animated flying phoenix"
                  className="h-full w-full select-none object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.62)]"
                  draggable={false}
                />
              </motion.div>

              {/* Corner Reel Countdown Stamp */}
              <motion.span
                key={countdown}
                initial={reducedMotion ? undefined : { scale: 1.35, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="absolute -right-2 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-gold-bright/75 bg-black/60 font-mono text-xs font-black text-gold-bright shadow-[0_0_16px_rgba(242,201,114,0.4)]"
                aria-hidden="true"
              >
                {countdown}
              </motion.span>
            </div>

            {/* Grounded shadow ellipse breathing with the Phoenix */}
            <motion.div
              animate={reducedMotion ? undefined : { scaleX: [1, 0.82, 1], opacity: [0.42, 0.24, 0.42] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
              className="mt-1 h-2.5 w-32 rounded-full bg-black/45 blur-md"
              aria-hidden="true"
            />

            {/* Title */}
            <h2 className="mt-5 font-display text-3xl tracking-wider gold-text-gradient drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] sm:text-4xl">
              ABHISARGA 2027
            </h2>
            <p className="mt-1.5 font-mono text-[10px] font-bold tracking-[0.28em] text-champagne/85 uppercase sm:text-xs">
              35MM REEL LEADER • {rounded < 96 ? `COUNTDOWN ${countdown}` : "ACTION"}
            </p>

            {/* Antique-gold Shimmering Progress Bar */}
            <div className="mt-5 w-64 sm:w-80">
              <div className="relative h-2.5 overflow-hidden rounded-full border border-gold/50 bg-[#21030a] shadow-inner">
                <motion.div
                  animate={{ width: `${rounded}%` }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                  className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#b88029] via-gold-bright to-gold shadow-[0_0_14px_rgba(242,201,114,0.75)]"
                >
                  {!reducedMotion && (
                    <motion.span
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    />
                  )}
                </motion.div>
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-medium text-champagne/85">
                <span>{message}</span>
                <span className="font-mono font-bold text-gold-bright tabular-nums">
                  {rounded}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
