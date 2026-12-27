"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticTicketProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Delightful magnetic spring wrapper for desktop CTAs.
 * Gently pulls ticket buttons toward the cursor and snaps smoothly back on leave.
 */
export function MagneticTicket({
  children,
  className = "",
  strength = 0.22,
}: MagneticTicketProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface CinemaTextRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}

/**
 * Word-by-word masked editorial heading reveal (once on scroll).
 * Applies any gradient/text classes directly on the leaf motion.span so
 * background-clip: text never turns invisible inside overflow-hidden masks.
 */
export function CinemaTextReveal({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
}: CinemaTextRevealProps) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.26em] ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden py-1">
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.58,
              delay: delay + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
