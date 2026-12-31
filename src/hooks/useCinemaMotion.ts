"use client";

import { useEffect, useState } from "react";
import { useScroll, useSpring, useVelocity } from "framer-motion";

/**
 * Reactive prefers-reduced-motion hook.
 * Safely defaults to false during SSR to avoid hydration mismatch.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Detects fine desktop pointer devices (disables cursor/heavy hover effects on touch).
 */
export function useIsFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    setFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return fine;
}

/**
 * Shared scroll velocity motion value (px/s, smoothed with spring inertia).
 * Drives velocity-reactive film strips, reels, dust motes, and projector warmth.
 */
export function useSmoothScrollVelocity() {
  const { scrollY } = useScroll();
  const rawVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(rawVelocity, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
    restDelta: 1,
  });
  return { scrollY, rawVelocity, smoothVelocity };
}
