"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import { ABHISARGA_2026_STATS } from "@/data/abhisarga";
import { usePrefersReducedMotion } from "@/hooks/useCinemaMotion";

gsap.registerPlugin(ScrollTrigger);

const CARD_TILTS = [-1.6, 1.0, -0.8, 1.3, -1.2];
const LAUNCH_OFFSETS = [
  { x: 320, y: -180, rot: -32 },
  { x: 160, y: -210, rot: -18 },
  { x: 0, y: -230, rot: 4 },
  { x: -160, y: -210, rot: 18 },
  { x: -320, y: -180, rot: 32 },
];

const REEL_SPARKS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return {
    id: i,
    x: Math.cos(angle) * (120 + (i % 3) * 55),
    y: Math.sin(angle) * (70 + (i % 2) * 40),
    rot: i * 32,
  };
});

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
  const inView = useInView(ref, { once: true, amount: 0.35 });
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

    const duration = 1450;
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

/**
 * HOLY SHIT #3 — FILM REEL EXPLOSION → 5 BOX-OFFICE FRAMES ASSEMBLE
 * A giant central machined-gold 35mm reel spins up, snaps with a burst of film sparks,
 * and launches all 5 physical admission-ticket stat frames out into their final 5-column
 * box-office wall positions with overshoot collision bounce & odometer counters!
 */
export function ImpactCounters() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sourceReelRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sparkRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });

        // 1. Source reel revs rapidly and slightly lifts off its brass axle
        tl.fromTo(
          sourceReelRef.current,
          { rotate: 0, scale: 0.78, opacity: 0.4 },
          {
            rotate: 540,
            scale: 1.08,
            opacity: 1,
            duration: 0.65,
            ease: "power3.in",
          }
        )
          // 2. Snap / burst sparks outward from the reel hub
          .to(
            sparkRefs.current.filter(Boolean),
            {
              x: (i: number) => REEL_SPARKS[i].x,
              y: (i: number) => REEL_SPARKS[i].y,
              rotate: (i: number) => REEL_SPARKS[i].rot,
              opacity: 1,
              scale: 1,
              duration: 0.34,
              ease: "power3.out",
            },
            0.55
          )
          .to(
            sparkRefs.current.filter(Boolean),
            { opacity: 0, scale: 0.4, duration: 0.32, ease: "power2.in" },
            0.85
          )
          // 3. All 5 stat frames literally erupt from the central reel & collide into formation!
          .fromTo(
            cardRefs.current.filter(Boolean),
            {
              x: (i: number) => LAUNCH_OFFSETS[i].x,
              y: (i: number) => LAUNCH_OFFSETS[i].y,
              rotate: (i: number) => LAUNCH_OFFSETS[i].rot,
              scale: 0.24,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              rotate: (i: number) => CARD_TILTS[i % CARD_TILTS.length],
              scale: 1,
              opacity: 1,
              duration: 0.88,
              stagger: 0.06,
              ease: "back.out(1.38)",
            },
            0.58
          )
          // 4. Reel cools down into a steady ambient spin
          .to(
            sourceReelRef.current,
            { rotate: 720, scale: 1, duration: 0.9, ease: "power2.out" },
            0.65
          );
      });

      // Tablet & Mobile: tighter crisp assembly burst
      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          cardRefs.current.filter(Boolean),
          { y: 34, scale: 0.86, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "back.out(1.25)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-center overflow-hidden py-20 text-charcoal sm:py-24"
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #f0ca7d 0%, #dfb25c 52%, #b98532 100%)",
      }}
    >
      {/* Top burgundy seam separating from About section */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-transparent via-burgundy/65 to-transparent" />

      {/* Subtle vintage paper grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(25,18,14,0.06) 0px, rgba(25,18,14,0.06) 1px, transparent 1px, transparent 5px)",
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

      {/* Ornate Art Deco corner brackets */}
      <div className="pointer-events-none absolute left-5 top-8 h-12 w-12 border-l-2 border-t-2 border-burgundy/40 sm:left-10 sm:top-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute right-5 top-8 h-12 w-12 border-r-2 border-t-2 border-burgundy/40 sm:right-10 sm:top-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-12 left-5 h-12 w-12 border-b-2 border-l-2 border-burgundy/40 sm:bottom-14 sm:left-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-12 right-5 h-12 w-12 border-b-2 border-r-2 border-burgundy/40 sm:bottom-14 sm:right-10 sm:h-16 sm:w-16" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* === CENTRAL SOURCE 35MM FILM REEL (EXPLOSION ORIGIN) === */}
        <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32" aria-hidden="true">
          <div
            ref={sourceReelRef}
            className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#3c2410] shadow-[0_18px_38px_rgba(25,18,14,0.52)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/realistic-reel.jpg"
              alt=""
              className="h-full w-full scale-[1.09] object-cover"
              draggable={false}
            />
          </div>
          {/* Film-shard sparks bursting out of the reel axle */}
          <div className="pointer-events-none absolute left-1/2 top-1/2">
            {REEL_SPARKS.map((sp, i) => (
              <span
                key={sp.id}
                ref={(el) => {
                  sparkRefs.current[i] = el;
                }}
                style={{ opacity: 0 }}
                className="absolute -left-2 -top-1 h-2.5 w-4 rounded-[1px] border border-[#fff2c2] bg-burgundy shadow-[0_0_12px_rgba(75,7,20,0.65)]"
              />
            ))}
          </div>
        </div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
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

        {/* 5-in-a-row ticket-stub cards exploded out of the central reel (outer div GSAP, inner Framer hover!) */}
        <div
          style={{ perspective: 1100 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:gap-5"
        >
          {ABHISARGA_2026_STATS.map((stat, idx) => {
            const serial = `NO. 026-${String(idx + 1).padStart(2, "0")}`;
            return (
              <div
                key={stat.label}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="will-change-transform"
              >
                <motion.article
                  whileHover={{
                    y: -10,
                    rotate: 0,
                    rotateX: 5,
                    rotateY: idx % 2 === 0 ? -4 : 4,
                    scale: 1.03,
                    transition: { type: "spring", stiffness: 280, damping: 18 },
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    backgroundImage:
                      "radial-gradient(ellipse at 50% 0%, rgba(214,163,75,0.12) 0%, transparent 65%), repeating-linear-gradient(0deg, rgba(245,235,215,0.018) 0px, rgba(245,235,215,0.018) 1px, transparent 1px, transparent 4px)",
                  }}
                  className="group relative flex h-full min-w-0 flex-col items-center justify-center rounded-sm border-2 border-dashed border-gold/65 bg-[#1b1210]/95 px-3.5 py-8 text-center text-cream shadow-[0_22px_48px_rgba(26,19,16,0.44),0_4px_10px_rgba(0,0,0,0.3)] transition-colors duration-300 hover:border-gold-bright hover:shadow-[0_28px_58px_rgba(26,19,16,0.56),0_0_28px_rgba(242,201,114,0.48)]"
                >
                  <span className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#d8aa56] shadow-inner" />
                  <span className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#d8aa56] shadow-inner" />

                  <div className="mb-3 flex w-full items-center justify-between px-1 font-mono text-[8px] font-bold tracking-[0.2em] text-gold/65 uppercase">
                    <span>{serial}</span>
                    <span className="rounded-[2px] border border-gold/35 bg-burgundy/65 px-1.5 py-0.5 text-[7px] text-gold-bright">
                      ★ 0{idx + 1}
                    </span>
                  </div>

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

                  <span className="mt-4 h-px w-14 border-t border-dotted border-gold/35 transition-colors group-hover:border-gold-bright/70" />
                </motion.article>
              </div>
            );
          })}
        </div>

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

      {/* Bottom perforated 35mm film transition */}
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
