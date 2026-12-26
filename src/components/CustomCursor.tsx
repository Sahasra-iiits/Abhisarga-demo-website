"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer (desktop mouse) devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button'], input, select")) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed z-[180] hidden -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 ease-out md:block"
      style={{
        left: pos.x,
        top: pos.y,
        width: active ? 46 : 26,
        height: active ? 46 : 26,
        border: active ? "1.5px solid #F2C972" : "1px solid rgba(214, 163, 75, 0.55)",
        background: active
          ? "radial-gradient(circle, rgba(242,201,114,0.22) 0%, transparent 70%)"
          : "radial-gradient(circle, rgba(214,163,75,0.09) 0%, transparent 70%)",
      }}
      aria-hidden="true"
    />
  );
}
