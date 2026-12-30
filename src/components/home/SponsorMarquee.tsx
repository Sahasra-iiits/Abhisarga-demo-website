"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Film } from "lucide-react";
import { PREVIOUS_SPONSORS } from "@/data/abhisarga";
import {
  usePrefersReducedMotion,
  useSmoothScrollVelocity,
} from "@/hooks/useCinemaMotion";

/**
 * HOLY SHIT #6 — 3D ORBITING CYLINDER CINEMA MARQUEE + MECHANICAL DUAL-REEL FEED
 * - Flagship sponsor plaques physically orbit on a curved 3D cylinder stage (desktop)
 * - Hovering a plaque freezes orbit, PULLS that sponsor straight toward the camera (translateZ),
 *   pushes neighboring frames backward in depth, and flares the overhead marquee bulbs!
 * - Underneath sits the dual-reel perforated 35mm filmstrip feeding the marquee continuously
 */
export function SponsorMarquee() {
  const row = PREVIOUS_SPONSORS.slice(0, 14);
  const orbitSponsors = PREVIOUS_SPONSORS.slice(0, 8);

  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });
  const reduced = usePrefersReducedMotion();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [orbitHover, setOrbitHover] = useState<number | null>(null);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [rightEngaged, setRightEngaged] = useState(false);
  const [railHot, setRailHot] = useState(false);

  const { smoothVelocity } = useSmoothScrollVelocity();

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setRightEngaged(true), 420);
    return () => window.clearTimeout(t);
  }, [inView]);

  useEffect(() => {
    return smoothVelocity.on("change", (v) => {
      setRailHot(Math.abs(v) > 550);
    });
  }, [smoothVelocity]);

  // Smooth slow 3D marquee drum orbit (pauses while hovering a sponsor sign!)
  useEffect(() => {
    if (reduced || orbitHover !== null) return;
    const id = window.setInterval(() => {
      setOrbitAngle((a) => (a + (railHot ? 0.55 : 0.22)) % 360);
    }, 32);
    return () => window.clearInterval(id);
  }, [reduced, orbitHover, railHot]);

  const bulbs = Array.from({ length: 28 });

  return (
    <section
      ref={sectionRef}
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

      {/* Warm spotlight spill when hovering any sponsor frame */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: hoveredIdx !== null || orbitHover !== null ? 0.56 : 0,
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(255,244,205,0.48) 0%, rgba(25,18,14,0.48) 76%)",
        }}
        aria-hidden="true"
      />

      {/* Decorative hanging curled vertical film strips */}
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
          Previous Edition Partners · 3D Marquee Stage
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-wide text-[#1a1310] drop-shadow-[0_2px_0_rgba(255,235,180,0.5)] sm:text-5xl">
          WE WORK WITH SPONSORS
        </h2>
        <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-burgundy to-transparent" />
      </div>

      {/* === 3D ORBITING CYLINDER MARQUEE STAGE (Desktop) === */}
      <div
        className="relative z-20 mx-auto mt-10 hidden h-[240px] max-w-5xl items-center justify-center lg:flex"
        style={{ perspective: 1350 }}
      >
        {/* Ambient brass pedestal shadow beneath the rotating drum */}
        <div
          className="pointer-events-none absolute bottom-4 left-1/2 h-10 w-[560px] -translate-x-1/2 rounded-full bg-black/28 blur-xl"
          aria-hidden="true"
        />
        <div
          className="relative h-32 w-56"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {orbitSponsors.map((sp, i) => {
            const baseDeg = (360 / orbitSponsors.length) * i + orbitAngle;
            const rad = (baseDeg * Math.PI) / 180;
            const isFront = Math.cos(rad) > 0.25;
            const isHovered = orbitHover === i;
            const depthZ = isHovered ? 390 : Math.cos(rad) * 280;
            const posX = isHovered ? 0 : Math.sin(rad) * 370;
            const scaleVal = isHovered ? 1.18 : 0.72 + ((Math.cos(rad) + 1) / 2) * 0.34;
            const opacityVal =
              orbitHover !== null
                ? isHovered
                  ? 1
                  : 0.34
                : 0.42 + ((Math.cos(rad) + 1) / 2) * 0.58;

            return (
              <div
                key={`orbit-${sp.name}`}
                onMouseEnter={() => setOrbitHover(i)}
                onMouseLeave={() => setOrbitHover(null)}
                style={{
                  transform: `translate3d(${posX}px, ${isHovered ? -14 : 0}px, ${depthZ}px) rotateY(${
                    isHovered ? 0 : Math.sin(rad) * -28
                  }deg) scale(${scaleVal})`,
                  opacity: opacityVal,
                  zIndex: isHovered ? 60 : Math.round((Math.cos(rad) + 1) * 20),
                  transition: "transform 420ms cubic-bezier(0.22,1,0.36,1), opacity 300ms ease, box-shadow 300ms ease",
                }}
                className={`absolute inset-0 flex cursor-pointer items-center justify-center gap-3 rounded-sm border-2 bg-gradient-to-b from-[#231411] via-[#1a0f0d] to-[#120a09] px-4 text-center text-cream ${
                  isHovered
                    ? "border-gold-bright shadow-[0_32px_68px_rgba(0,0,0,0.75),0_0_46px_rgba(255,222,135,0.85)]"
                    : isFront
                    ? "border-gold/75 shadow-[0_18px_38px_rgba(0,0,0,0.5)]"
                    : "border-gold/25 shadow-[0_8px_18px_rgba(0,0,0,0.3)]"
                }`}
              >
                {sp.logo && (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white p-1.5 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sp.logo}
                      alt={`${sp.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <div className={sp.logo ? "text-left" : "text-center"}>
                  <span className="block font-serif text-sm font-bold leading-tight text-cream">
                    {sp.name}
                  </span>
                  <span className="mt-0.5 block font-mono text-[8px] font-bold tracking-[0.18em] text-gold-bright uppercase">
                    {sp.tier}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* === REALISTIC DUAL-REEL ILLUMINATED MARQUEE FEED === */}
      <div className={`relative mt-10 flex items-center lg:mt-8 ${railHot || hoveredIdx !== null || orbitHover !== null ? "marquee-rail-hot" : ""}`}>
        <motion.div
          animate={inView ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: railHot ? 11 : 20, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -left-24 z-30 hidden h-60 w-60 overflow-hidden rounded-full border-4 border-[#5a3d14]/85 shadow-[18px_12px_42px_rgba(0,0,0,0.68)] lg:block xl:-left-16 xl:h-72 xl:w-72"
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

        <div className="relative w-full border-y-[5px] border-[#0f0b09] bg-gradient-to-b from-[#110d0b] via-[#1c1411] to-[#110d0b] py-3.5 shadow-[0_24px_55px_rgba(0,0,0,0.52),inset_0_2px_10px_rgba(255,224,150,0.16)]">
          {/* Top chasing incandescent bulb rail */}
          <div className="pointer-events-none -mt-6 mb-3 flex items-center justify-around px-6" aria-hidden="true">
            {bulbs.map((_, i) => (
              <span
                key={`tb-${i}`}
                className="marquee-chase-bulb"
                style={{ animationDelay: `${(i * 0.08) % 1.8}s` }}
              />
            ))}
          </div>

          <div className="pointer-events-none flex items-center justify-around overflow-hidden pb-1.5 font-mono text-[8px] font-bold tracking-[0.28em] text-[#e6be72]/55 uppercase">
            <span>KODAK 5222 • 35MM</span>
            <span>ABHISARGA ’27</span>
            <span className="hidden sm:inline">
              {rightEngaged ? "REELS SYNCHRONIZED ●" : "SPINNING UP REELS..."}
            </span>
            <span className="hidden md:inline">FRAME 24A — 38A</span>
            <span className="hidden lg:inline">KODAK 5222 • 35MM</span>
          </div>

          <div className="flex h-4 w-full items-center gap-6 overflow-hidden px-3" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, i) => (
              <span
                key={`ts-${i}`}
                className="h-3.5 w-6 shrink-0 rounded-[3px] bg-gradient-to-b from-[#c89643] to-[#f0ca7d] shadow-[inset_0_2px_4px_rgba(0,0,0,0.55)]"
              />
            ))}
          </div>

          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "linear-gradient(108deg, transparent 22%, rgba(255,244,205,0.08) 46%, rgba(255,244,205,0.18) 50%, transparent 56%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 my-3 overflow-hidden">
            <div className="animate-marquee flex items-center gap-4 px-2">
              {[...row, ...row].map((sp, idx) => {
                const isHovered = hoveredIdx === idx;
                const dimmed = hoveredIdx !== null && !isHovered;
                return (
                  <div
                    key={`${sp.name}-${idx}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className={`group relative flex h-28 w-64 shrink-0 items-center justify-center gap-3.5 overflow-hidden rounded-[3px] border px-5 text-center transition-all duration-300 ${
                      isHovered
                        ? "border-[#fff2c2] bg-gradient-to-b from-[#fff0c4] via-[#f0cb7f] to-[#d9a64c] opacity-100 shadow-[0_0_38px_rgba(255,222,135,0.92),inset_0_0_20px_rgba(255,255,255,0.6)]"
                        : dimmed
                        ? "border-[#a87e3c]/35 bg-gradient-to-b from-[#cfa45a] via-[#bc9147] to-[#a27732] opacity-55 shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
                        : "border-[#f2d086]/45 bg-gradient-to-b from-[#f0cb7f] via-[#e5b864] to-[#cfa049] opacity-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_16px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                      aria-hidden="true"
                    />
                    <span className="absolute right-2 top-1 font-mono text-[7px] font-bold text-burgundy/55">
                      {String((idx % row.length) + 1).padStart(2, "0")}A
                    </span>
                    {sp.logo && (
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-burgundy/15 bg-white p-1.5 shadow-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={sp.logo}
                          alt={`${sp.name} logo`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <div className={`relative z-10 ${sp.logo ? "text-left" : "text-center"}`}>
                      <span className="block font-serif text-lg font-extrabold leading-tight tracking-tight text-[#191412] transition group-hover:text-burgundy">
                        {sp.name}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-bold tracking-[0.18em] text-burgundy uppercase">
                        {sp.tier}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex h-4 w-full items-center gap-6 overflow-hidden px-3" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, i) => (
              <span
                key={`bs-${i}`}
                className="h-3.5 w-6 shrink-0 rounded-[3px] bg-gradient-to-b from-[#f0ca7d] to-[#c89643] shadow-[inset_0_2px_4px_rgba(0,0,0,0.55)]"
              />
            ))}
          </div>

          <div className="pointer-events-none flex items-center justify-around overflow-hidden pt-1.5 font-mono text-[8px] font-bold tracking-[0.28em] text-[#e6be72]/45">
            <span>▸ 24A</span>
            <span>▸ 25A</span>
            <span className="hidden sm:inline">▸ 26A</span>
            <span className="hidden md:inline">▸ 27A</span>
            <span className="hidden lg:inline">▸ 28A</span>
          </div>

          {/* Bottom chasing incandescent bulb rail */}
          <div className="pointer-events-none -mb-6 mt-3 flex items-center justify-around px-6" aria-hidden="true">
            {bulbs.map((_, i) => (
              <span
                key={`bb-${i}`}
                className="marquee-chase-bulb"
                style={{ animationDelay: `${((bulbs.length - i) * 0.08) % 1.8}s` }}
              />
            ))}
          </div>
        </div>

        <motion.div
          animate={rightEngaged ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: railHot ? 11 : 20, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-24 z-30 hidden h-60 w-60 overflow-hidden rounded-full border-4 border-[#5a3d14]/85 shadow-[-18px_12px_42px_rgba(0,0,0,0.68)] lg:block xl:-right-16 xl:h-72 xl:w-72"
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
      <div className="relative z-10 mt-14 text-center">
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
