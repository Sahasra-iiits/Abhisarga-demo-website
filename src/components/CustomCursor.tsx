"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/useCinemaMotion";

type CursorMode = "default" | "interactive" | "drag" | "lens";

/**
 * GPU-accelerated Cinema Projector Cursor (zero re-renders per mouse move!)
 * States:
 * - default: precision brass ring + tiny aperture center dot
 * - interactive: warm expanded spotlight ring over links/buttons
 * - drag: tactile grab/grabbing ring over physical draggable objects ([data-cinema-drag])
 * - lens: 4-corner movie camera viewfinder brackets over posters/photos ([data-cinema-lens])
 */
export function CustomCursor() {
  const isFine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();

  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.25 });
  const y = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.25 });

  useEffect(() => {
    if (!isFine || reduced) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }
      if (target.closest("[data-cinema-drag]")) {
        setMode("drag");
      } else if (target.closest("[data-cinema-lens]")) {
        setMode("lens");
      } else if (target.closest("a, button, [role='button'], input, select, textarea")) {
        setMode("interactive");
      } else {
        setMode("default");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isFine, reduced, rawX, rawY]);

  if (!isFine || reduced || !visible) return null;

  const size =
    mode === "lens" ? 56 : mode === "interactive" ? 44 : mode === "drag" ? (pressed ? 34 : 46) : 24;

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[185] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          scale: pressed && mode !== "drag" ? 0.86 : 1,
          rotate: mode === "lens" ? 0 : mode === "interactive" ? 45 : 0,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="relative flex items-center justify-center rounded-full"
        style={{
          border:
            mode === "lens"
              ? "1px solid transparent"
              : mode === "drag"
              ? "1.5px dashed #F2C972"
              : mode === "interactive"
              ? "1.5px solid #F2C972"
              : "1px solid rgba(214,163,75,0.6)",
          background:
            mode === "interactive" || mode === "drag"
              ? "radial-gradient(circle, rgba(242,201,114,0.2) 0%, transparent 72%)"
              : mode === "lens"
              ? "radial-gradient(circle, rgba(242,201,114,0.12) 0%, transparent 70%)"
              : "transparent",
        }}
      >
        {/* Viewfinder corner brackets when hovering posters / photographs */}
        {mode === "lens" && (
          <>
            <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-gold-bright" />
            <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-gold-bright" />
            <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-gold-bright" />
            <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-gold-bright" />
            <span className="font-mono text-[7px] font-bold tracking-widest text-gold-bright">
              VIEW
            </span>
          </>
        )}

        {/* Tiny precision aperture dot */}
        {mode !== "lens" && (
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              mode === "interactive" || mode === "drag"
                ? "bg-gold-bright shadow-[0_0_8px_#F2C972]"
                : "bg-gold/75"
            }`}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
