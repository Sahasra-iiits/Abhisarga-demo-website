"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface CinemaTiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Physical 3D perspective tilt card with pointer-following champagne specular sheen.
 * Smooth spring physics; zero layout shift.
 */
export function CinemaTiltCard({
  children,
  className = "",
  intensity = 6,
}: CinemaTiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 200, damping: 24 });
  const y = useSpring(rawY, { stiffness: 200, damping: 24 });

  const rotateY = useTransform(x, [-0.5, 0.5], [-intensity, intensity]);
  const rotateX = useTransform(y, [-0.5, 0.5], [intensity, -intensity]);
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
    setSheen({ x: nx * 100, y: ny * 100, active: true });
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setSheen((s) => ({ ...s, active: false }));
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        {children}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${sheen.x}% ${sheen.y}%, rgba(242,201,114,0.16), transparent 68%)`,
          }}
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}
