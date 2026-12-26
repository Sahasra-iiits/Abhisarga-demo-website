"use client";

interface PhoenixMarkProps {
  className?: string;
  animated?: boolean;
  size?: number;
}

/**
 * Renders ONLY the transparent Abhisarga 2027 phoenix cutout
 * (no circular background or yellow medallion).
 */
export function PhoenixMark({
  className = "",
  size = 120,
}: PhoenixMarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/assets/phoenix-transparent.png"
      alt="Abhisarga 2027 Phoenix"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
