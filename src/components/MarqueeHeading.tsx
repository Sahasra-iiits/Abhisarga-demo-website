interface MarqueeHeadingProps {
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export function MarqueeHeading({
  title,
  subtitle,
  compact = false,
}: MarqueeHeadingProps) {
  const bulbs = Array.from({ length: compact ? 8 : 12 });
  return (
    <div className="inline-flex flex-col items-center">
      <div className="marquee-box rounded-xl px-6 py-3 sm:px-10 sm:py-4">
        {/* Top bulbs */}
        <div className="pointer-events-none absolute -top-[5px] left-4 right-4 flex justify-between">
          {bulbs.map((_, i) => (
            <span key={`t-${i}`} className="marquee-bulb" />
          ))}
        </div>
        {/* Bottom bulbs */}
        <div className="pointer-events-none absolute -bottom-[5px] left-4 right-4 flex justify-between">
          {bulbs.map((_, i) => (
            <span key={`b-${i}`} className="marquee-bulb" />
          ))}
        </div>
        <h2
          className={`text-center font-serif font-bold tracking-wide text-cream drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] ${
            compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl"
          }`}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-3 text-center text-xs font-semibold tracking-[0.26em] text-gold uppercase">
          {subtitle}
        </p>
      )}
    </div>
  );
}
