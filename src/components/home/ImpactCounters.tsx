"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ABHISARGA_2026_STATS } from "@/data/abhisarga";

const CARD_TILTS = [-1.4, 0.9, -0.7, 1.2, -1.1];

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  formatIndian = false,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  formatIndian?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(target);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  const formatted = formatIndian
    ? value.toLocaleString("en-IN")
    : value.toLocaleString("en-US");

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function ImpactCounters() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-center overflow-hidden py-20 text-charcoal sm:py-24"
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #f0ca7d 0%, #dfb25c 52%, #b98532 100%)",
      }}
    >
      {/* Subtle top burgundy seam separating from About section */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-burgundy/65 to-transparent" />

      {/* Subtle vintage paper grain overlay matching Sponsors section */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(25,18,14,0.06) 0px, rgba(25,18,14,0.06) 1px, transparent 1px, transparent 5px)",
        }}
        aria-hidden="true"
      />

      {/* Decorative hanging curled vertical film strips matching Sponsors section */}
      <div
        className="pointer-events-none absolute -top-4 left-[8%] hidden h-32 w-10 rotate-6 flex-col justify-between rounded-b border-x-2 border-b-2 border-[#191512] bg-[#1b1210]/90 px-1 py-2 shadow-[0_14px_26px_rgba(0,0,0,0.38)] md:flex"
        aria-hidden="true"
      >
        <div className="h-full w-full sprocket-column !gap-2 !py-0 items-center">
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
        </div>
      </div>
      <div
        className="pointer-events-none absolute -top-4 right-[9%] hidden h-28 w-10 -rotate-6 flex-col justify-between rounded-b border-x-2 border-b-2 border-[#191512] bg-[#1b1210]/90 px-1 py-2 shadow-[0_14px_26px_rgba(0,0,0,0.38)] md:flex"
        aria-hidden="true"
      >
        <div className="h-full w-full sprocket-column !gap-2 !py-0 items-center">
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
          <span className="h-2.5 w-4 rounded-[1px] bg-[#dfb25c]" />
        </div>
      </div>

      {/* Ornate deep-burgundy Art Deco corner brackets */}
      <div className="pointer-events-none absolute left-5 top-8 h-12 w-12 border-l-2 border-t-2 border-burgundy/40 sm:left-10 sm:top-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute right-5 top-8 h-12 w-12 border-r-2 border-t-2 border-burgundy/40 sm:right-10 sm:top-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-12 left-5 h-12 w-12 border-b-2 border-l-2 border-burgundy/40 sm:bottom-14 sm:left-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-12 right-5 h-12 w-12 border-b-2 border-r-2 border-burgundy/40 sm:bottom-14 sm:right-10 sm:h-16 sm:w-16" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cinematic heading reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3 text-[10px] text-burgundy" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-burgundy/75 sm:w-20" />
            <span>◆</span>
            <span className="font-bold tracking-[0.34em] text-burgundy uppercase">Box Office Legacy</span>
            <span>◆</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-burgundy/75 sm:w-20" />
          </div>
          <h2 className="font-display text-4xl tracking-wide text-[#1a1310] drop-shadow-[0_2px_0_rgba(255,235,180,0.55)] sm:text-5xl md:text-6xl">
            ABHISARGA ’26 BENCHMARK
          </h2>
          <p className="mt-4 text-xs font-bold tracking-[0.26em] text-burgundy uppercase sm:text-sm">
            March 26–28, 2026 • Previous Edition Results
          </p>
        </motion.div>

        {/* Responsive 5-in-a-row ticket-stub cards on large screens */}
        <div
          style={{ perspective: 1000 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:gap-5"
        >
          {ABHISARGA_2026_STATS.map((stat, idx) => {
            const baseTilt = CARD_TILTS[idx % CARD_TILTS.length];
            const serial = `NO. 026-${String(idx + 1).padStart(2, "0")}`;
            return (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 28, rotate: baseTilt }}
                whileInView={{ opacity: 1, y: 0, rotate: baseTilt }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                  rotate: 0,
                  rotateX: 4,
                  rotateY: idx % 2 === 0 ? -3 : 3,
                  transition: { type: "spring", stiffness: 280, damping: 20 },
                }}
                style={{
                  transformStyle: "preserve-3d",
                  backgroundImage:
                    "radial-gradient(ellipse at 50% 0%, rgba(214,163,75,0.12) 0%, transparent 65%), repeating-linear-gradient(0deg, rgba(245,235,215,0.018) 0px, rgba(245,235,215,0.018) 1px, transparent 1px, transparent 4px)",
                }}
                className="group relative flex min-w-0 flex-col items-center justify-center rounded-sm border-2 border-dashed border-gold/65 bg-[#1b1210]/95 px-3.5 py-8 text-center text-cream shadow-[0_20px_44px_rgba(26,19,16,0.42),0_4px_10px_rgba(0,0,0,0.3)] transition-colors duration-300 hover:border-gold-bright hover:shadow-[0_26px_54px_rgba(26,19,16,0.52),0_0_26px_rgba(242,201,114,0.45)]"
              >
                {/* Decorative ticket stub side notches blending with warm gold backdrop */}
                <span className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#d8aa56] shadow-inner" />
                <span className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#d8aa56] shadow-inner" />

                {/* Top admission stamp + serial number */}
                <div className="mb-3 flex w-full items-center justify-between px-1 font-mono text-[8px] font-bold tracking-[0.2em] text-gold/65 uppercase">
                  <span>{serial}</span>
                  <span className="rounded-[2px] border border-gold/35 bg-burgundy/65 px-1.5 py-0.5 text-[7px] text-gold-bright">
                    ★ 0{idx + 1}
                  </span>
                </div>

                {/* Large, prominent non-overflowing counter */}
                <div className="whitespace-nowrap font-display text-3xl tracking-wide text-gold-bright drop-shadow-[0_2px_10px_rgba(242,201,114,0.2)] sm:text-4xl lg:text-[26px] xl:text-[34px]">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    formatIndian={stat.formatIndian}
                  />
                </div>

                <p className="mt-2.5 text-[11px] font-bold tracking-[0.18em] text-cream uppercase lg:text-[10px] xl:text-[11px]">
                  {stat.label}
                </p>
                <p className="mt-1 font-hand text-xl leading-none text-champagne/85">
                  {stat.sub}
                </p>

                {/* Bottom subtle perforated divider line */}
                <span className="mt-4 h-px w-14 border-t border-dotted border-gold/35 transition-colors group-hover:border-gold-bright/70" />
              </motion.article>
            );
          })}
        </div>

        {/* Subtle vintage admission stamp below */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-14 text-center"
        >
          <span className="inline-block -rotate-2 rounded-sm border-2 border-dashed border-burgundy/65 bg-[#1b1210]/90 px-5 py-1.5 font-hand text-xl text-gold-bright shadow-lg">
            Housefull Celebration · Setting the Stage for 2027
          </span>
        </motion.div>
      </div>

      {/* Bottom perforated 35mm film transition into burgundy Pro Shows */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex h-7 items-center gap-6 overflow-hidden border-y border-gold/30 bg-[#0d0a09] px-3">
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="h-3.5 w-6 shrink-0 rounded-[2px] bg-[#d6a34b]/75 shadow-[inset_0_1px_2px_rgba(0,0,0,0.65)]"
          />
        ))}
      </div>
    </section>
  );
}
