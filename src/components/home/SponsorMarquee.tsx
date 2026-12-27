"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Film } from "lucide-react";
import { PREVIOUS_SPONSORS } from "@/data/abhisarga";

/**
 * Realistic Cinema Projector Sponsor Filmstrip:
 * Two giant spinning brushed-gold 35mm spools physically anchor the left & right
 * ends of a glossy, aged celluloid filmstrip rolling continuously between them,
 * complete with rebate frame stamps, sprocket shadow bevels, warm golden vignette,
 * and hanging film-strip props.
 */
export function SponsorMarquee() {
  const row = PREVIOUS_SPONSORS.slice(0, 14);

  return (
    <section
      className="relative overflow-hidden py-24 text-charcoal sm:py-28"
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #f0ca7d 0%, #dfb25c 52%, #b98532 100%)",
      }}
    >
      {/* Subtle vintage paper grain & vignette overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(25,18,14,0.06) 0px, rgba(25,18,14,0.06) 1px, transparent 1px, transparent 5px)",
        }}
        aria-hidden="true"
      />

      {/* Decorative hanging curled vertical film strips on top-left & top-right */}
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

      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-burgundy uppercase">
          <Film className="h-3.5 w-3.5" />
          Previous Edition Partners · 35MM Reel
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-wide text-[#1a1310] drop-shadow-[0_2px_0_rgba(255,235,180,0.5)] sm:text-5xl">
          WE WORK WITH SPONSORS
        </h2>
        <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-burgundy to-transparent" />
      </div>

      {/* === REALISTIC DUAL-REEL PROJECTOR ASSEMBLY === */}
      <div className="relative mt-14 flex items-center">
        {/* LEFT GIANT SPINNING BRUSHED-GOLD CINEMA REEL */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -left-24 z-30 hidden h-60 w-60 overflow-hidden rounded-full border-4 border-[#5a3d14]/80 shadow-[18px_12px_42px_rgba(0,0,0,0.65)] lg:block xl:-left-16 xl:h-72 xl:w-72"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/realistic-reel.jpg"
            alt=""
            className="h-full w-full scale-[1.09] object-cover"
            draggable={false}
          />
        </motion.div>

        {/* Horizontal Perforated Realistic 35mm Celluloid Film Strip */}
        <div className="relative w-full border-y-[5px] border-[#0f0b09] bg-gradient-to-b from-[#110d0b] via-[#1c1411] to-[#110d0b] py-3.5 shadow-[0_24px_55px_rgba(0,0,0,0.48),inset_0_2px_8px_rgba(255,224,150,0.12)]">
          {/* Top edge-print film stock rebate text */}
          <div className="pointer-events-none flex items-center justify-around overflow-hidden pb-1.5 font-mono text-[8px] font-bold tracking-[0.28em] text-[#e6be72]/55 uppercase">
            <span>KODAK 5222 • 35MM</span>
            <span>ABHISARGA ’27</span>
            <span className="hidden sm:inline">EASTMAN SAFETY FILM</span>
            <span className="hidden md:inline">FRAME 24A — 38A</span>
            <span className="hidden lg:inline">KODAK 5222 • 35MM</span>
          </div>

          {/* Top realistic rounded punched sprockets with depth shadow */}
          <div className="flex h-4 w-full items-center gap-6 overflow-hidden px-3" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, i) => (
              <span
                key={`ts-${i}`}
                className="h-3.5 w-6 shrink-0 rounded-[3px] bg-gradient-to-b from-[#c89643] to-[#f0ca7d] shadow-[inset_0_2px_4px_rgba(0,0,0,0.55)]"
              />
            ))}
          </div>

          {/* Glossy diagonal projector light sheen sweeping across the film */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "linear-gradient(108deg, transparent 22%, rgba(255,244,205,0.08) 46%, rgba(255,244,205,0.16) 50%, transparent 56%)",
            }}
            aria-hidden="true"
          />

          {/* Marquee Sponsor Frames */}
          <div className="relative z-10 my-3 overflow-hidden">
            <div className="animate-marquee flex items-center gap-4 px-2">
              {[...row, ...row].map((sp, idx) => (
                <div
                  key={`${sp.name}-${idx}`}
                  className="group relative flex h-28 w-64 shrink-0 items-center justify-center gap-3.5 rounded-[3px] border border-[#f2d086]/45 bg-gradient-to-b from-[#f0cb7f] via-[#e5b864] to-[#cfa049] px-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_16px_rgba(0,0,0,0.45)] transition duration-300 hover:scale-[1.03] hover:from-[#f7dc9d] hover:to-[#e5b864] hover:shadow-[0_0_28px_rgba(242,201,114,0.8)]"
                >
                  <span className="absolute right-2 top-1 font-mono text-[7px] font-bold text-burgundy/45">
                    {String((idx % row.length) + 1).padStart(2, "0")}A
                  </span>
                  {sp.logo && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-burgundy/15 bg-white p-1.5 shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={sp.logo}
                        alt={`${sp.name} logo`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className={sp.logo ? "text-left" : "text-center"}>
                    <span className="block font-serif text-lg font-extrabold leading-tight tracking-tight text-[#191412] transition group-hover:text-burgundy">
                      {sp.name}
                    </span>
                    <span className="mt-0.5 block text-[9px] font-bold tracking-[0.18em] text-burgundy uppercase">
                      {sp.tier}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom realistic rounded punched sprockets with depth shadow */}
          <div className="flex h-4 w-full items-center gap-6 overflow-hidden px-3" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, i) => (
              <span
                key={`bs-${i}`}
                className="h-3.5 w-6 shrink-0 rounded-[3px] bg-gradient-to-b from-[#f0ca7d] to-[#c89643] shadow-[inset_0_2px_4px_rgba(0,0,0,0.55)]"
              />
            ))}
          </div>

          {/* Bottom edge frame markers */}
          <div className="pointer-events-none flex items-center justify-around overflow-hidden pt-1.5 font-mono text-[8px] font-bold tracking-[0.28em] text-[#e6be72]/45">
            <span>▸ 24A</span>
            <span>▸ 25A</span>
            <span className="hidden sm:inline">▸ 26A</span>
            <span className="hidden md:inline">▸ 27A</span>
            <span className="hidden lg:inline">▸ 28A</span>
          </div>
        </div>

        {/* RIGHT GIANT SPINNING BRUSHED-GOLD CINEMA REEL */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-24 z-30 hidden h-60 w-60 overflow-hidden rounded-full border-4 border-[#5a3d14]/80 shadow-[-18px_12px_42px_rgba(0,0,0,0.65)] lg:block xl:-right-16 xl:h-72 xl:w-72"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/realistic-reel.jpg"
            alt=""
            className="h-full w-full scale-[1.09] object-cover"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* CTA */}
      <div className="relative z-10 mt-12 text-center">
        <Link
          href="/sponsors"
          className="ticket-btn bg-burgundy px-9 py-4 text-xs text-cream shadow-[0_12px_28px_rgba(75,7,20,0.42)] hover:bg-maroon"
        >
          Become a Sponsor
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
