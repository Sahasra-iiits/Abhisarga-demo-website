"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Film } from "lucide-react";
import { PREVIOUS_SPONSORS } from "@/data/abhisarga";

/**
 * Clean, airy, effortless Sponsors section:
 * - Warm champagne-gold backdrop with generous breathing room
 * - Soft edge-faded single-row infinite marquee of uniform ivory logo plaques
 *   (pauses smoothly on hover so visitors can comfortably read any brand)
 * - Clean subtle dual-button CTA linking directly to /sponsors
 */
export function SponsorMarquee() {
  const row = PREVIOUS_SPONSORS.slice(0, 14);
  const track = [...row, ...row];

  return (
    <section
      id="sponsors"
      className="relative overflow-hidden py-24 text-charcoal sm:py-28"
      style={{
        background:
          "radial-gradient(ellipse at 50% 38%, #f5dfb0 0%, #e7c67f 56%, #d3a652 100%)",
      }}
    >
      {/* Subtle top & bottom hairline seams for clean rhythm between sections */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-burgundy/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-burgundy/25" aria-hidden="true" />

      {/* Clean, Centered Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6"
      >
        <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.28em] text-burgundy/85 uppercase">
          <Film className="h-3.5 w-3.5" />
          Our Past Partners
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-wide text-[#1f1410] sm:text-5xl">
          SPONSORS &amp; PARTNERS
        </h2>
        <p className="mx-auto mt-3 max-w-xl font-serif text-sm leading-relaxed text-[#3b251c]/85 sm:text-base">
          Proudly backed by leading banks, technology companies, and media brands
          across previous editions of Abhisarga.
        </p>
      </motion.div>

      {/* Airy, Edge-Faded Smooth Marquee Track */}
      <div className="relative mt-14">
        {/* Soft left & right edge fade masks so logos glide cleanly in and out */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 sm:w-32"
          style={{
            background: "linear-gradient(90deg, #deb665 0%, rgba(222,182,101,0) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 sm:w-32"
          style={{
            background: "linear-gradient(270deg, #deb665 0%, rgba(222,182,101,0) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Delicate minimal sprocket hairline accent above */}
        <div className="mx-auto mb-5 flex max-w-6xl items-center gap-3 px-6 opacity-30" aria-hidden="true">
          <span className="h-px flex-1 bg-burgundy" />
          <span className="h-1.5 w-1.5 rotate-45 bg-burgundy" />
          <span className="h-px flex-1 bg-burgundy" />
        </div>

        <div className="overflow-hidden py-3">
          <div
            className="animate-marquee flex items-center gap-5 px-3"
            style={{ animationDuration: "38s" }}
          >
            {track.map((sp, idx) => {
              const initials = sp.name
                .replace(/[^a-zA-Z0-9\s]/g, "")
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() ?? "")
                .join("");

              return (
                <div
                  key={`${sp.name}-${idx}`}
                  className="group flex w-52 shrink-0 flex-col items-center rounded-md border border-burgundy/15 bg-[#fdf8ed] px-5 py-5 text-center shadow-[0_8px_24px_rgba(75,7,20,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-burgundy/40 hover:shadow-[0_14px_32px_rgba(75,7,20,0.14)]"
                >
                  <div className="flex h-14 w-full items-center justify-center">
                    {sp.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={sp.logo}
                        alt={`${sp.name} logo`}
                        className="max-h-12 max-w-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="font-display text-xl tracking-wider text-burgundy">
                        {initials}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 truncate font-serif text-sm font-bold text-[#1f1410]">
                    {sp.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] font-semibold tracking-[0.16em] text-burgundy/75 uppercase">
                    {sp.tier}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delicate minimal hairline accent below */}
        <div className="mx-auto mt-5 flex max-w-6xl items-center gap-3 px-6 opacity-30" aria-hidden="true">
          <span className="h-px flex-1 bg-burgundy" />
          <span className="h-1.5 w-1.5 rotate-45 bg-burgundy" />
          <span className="h-px flex-1 bg-burgundy" />
        </div>
      </div>

      {/* Balanced, Calm Action Row */}
      <div className="relative z-10 mt-12 flex flex-col items-center justify-center gap-3.5 px-4 sm:flex-row">
        <Link
          href="/sponsors"
          className="ticket-btn bg-burgundy px-8 py-3.5 text-xs text-cream shadow-[0_10px_24px_rgba(75,7,20,0.28)] hover:bg-maroon"
        >
          Become a Sponsor
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/sponsors"
          className="inline-flex items-center gap-1.5 rounded-sm border border-burgundy/35 bg-[#fdf8ed]/60 px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-burgundy uppercase transition hover:border-burgundy hover:bg-[#fdf8ed]"
        >
          View Tiers &amp; Benefits
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
