"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Clock, Film, MapPin } from "lucide-react";
import { SCREENPLAY_DAYS, type ScreenplayCategory, type ScreenplayEvent } from "@/data/screenplay";
import { useSmoothScrollVelocity } from "@/hooks/useCinemaMotion";

const CATEGORY_COLORS: Record<ScreenplayCategory, string> = {
  Ceremony: "bg-gold/20 text-gold-bright border-gold/50",
  Hackathon: "bg-teal-phoenix/25 text-[#7fe6e2] border-teal-phoenix/60",
  Technical: "bg-[#2b4d6e]/35 text-[#a9d4ff] border-[#4f86bd]/50",
  "Non-Technical": "bg-burgundy/80 text-champagne border-gold/40",
  Workshop: "bg-[#5e4418]/45 text-gold-bright border-gold/40",
  "Guest Talk": "bg-[#3f264f]/45 text-[#e4c6ff] border-[#8b5eb0]/50",
  "Pro Show": "bg-gradient-to-r from-burgundy to-maroon text-gold-bright border-gold-bright/70",
};

interface GroupedRow {
  key: string;
  items: ScreenplayEvent[];
  isParallel: boolean;
}

/**
 * PHASE 4 — SIGNATURE THREE-DAY SCREENPLAY
 * Vertical movie-reel unrolling timeline with:
 * - Rotating vintage SVG film reel synchronized to scroll progress
 * - Scroll-driven golden glowing line + travelling particle
 * - Chapter Day selectors (Day 01 / 02 / 03)
 * - Parallel branches for overlapping simultaneous events
 */
export function TimelinePreview() {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(1);
  const [projectedIndex, setProjectedIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Track the exact filmstrip container so the unrolling leading edge stays locked to the viewport center line
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 62%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    mass: 0.25,
    restDelta: 0.001,
  });

  const { smoothVelocity } = useSmoothScrollVelocity();
  const reelAuraOpacity = useTransform(smoothVelocity, [-2000, 0, 2000], [1, 0.58, 1]);

  // Physically calibrated reel rotation (~1.75 turns matches a ~208px spool feeding ~1100px of 35mm strip)
  const reelRotation = useTransform(smoothProgress, [0, 1], [0, 630]);
  // Filmstrip unrolls smoothly using clip-path so sprocket holes never stretch or distort
  const unrollClip = useTransform(smoothProgress, [0, 1], ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"]);
  // Travelling warm projector glow tracks exact leading edge of the unrolling filmstrip
  const particleTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const day = SCREENPLAY_DAYS.find((d) => d.day === activeDay) ?? SCREENPLAY_DAYS[0];

  // Group events with matching parallelGroup so simultaneous events render side-by-side
  const rows: GroupedRow[] = useMemo(() => {
    const out: GroupedRow[] = [];
    const seen = new Set<string>();
    for (const ev of day.events) {
      if (ev.parallelGroup) {
        if (seen.has(ev.parallelGroup)) continue;
        seen.add(ev.parallelGroup);
        const group = day.events.filter((e) => e.parallelGroup === ev.parallelGroup);
        out.push({ key: ev.parallelGroup, items: group, isParallel: group.length > 1 });
      } else {
        out.push({ key: ev.id, items: [ev], isParallel: false });
      }
    }
    return out;
  }, [day]);

  // Illuminate each film frame sequentially — only calls setState when index actually changes!
  useEffect(() => {
    let lastIdx = -1;
    return smoothProgress.on("change", (v) => {
      const idx = Math.floor(v * (rows.length + 0.35));
      if (idx !== lastIdx) {
        lastIdx = idx;
        setProjectedIndex(idx);
      }
    });
  }, [smoothProgress, rows.length]);

  return (
    <section
      id="screenplay"
      className="relative overflow-hidden bg-[#120b0a] py-24 text-cream sm:py-28"
    >
      {/* Subtle fiery amber-gold backlit cinema atmosphere (user reference image) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden" aria-hidden="true">
        <Image
          src="/assets/cinema-reel-bg.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-22 mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(18,11,10,0.35) 0%, rgba(18,11,10,0.88) 68%, #120b0a 100%), linear-gradient(180deg, #120b0a 0%, transparent 18%, transparent 58%, #120b0a 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.3em] text-gold uppercase">
            <Film className="h-3.5 w-3.5 text-gold-bright" />
            Interactive Schedule · March 11–13, 2027
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-wide gold-text-gradient sm:text-5xl md:text-6xl">
            THE THREE-DAY SCREENPLAY
          </h2>
        </div>

        {/* Day Chapter Selectors */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-sm border border-gold/45 bg-[#1b0e10] p-1.5 shadow-xl">
            {SCREENPLAY_DAYS.map((d) => {
              const active = activeDay === d.day;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setActiveDay(d.day)}
                  className={`relative shrink-0 px-4 py-2.5 text-[10px] font-bold tracking-[0.18em] uppercase transition sm:px-6 sm:text-[11px] ${
                    active ? "text-charcoal" : "text-champagne/80 hover:text-cream"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="screenplay-day-pill"
                      className="absolute inset-0 rounded-[2px] bg-gradient-to-r from-gold via-gold-bright to-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {d.label} — {d.dateShort}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Header (positioned cleanly above reel so the filmstrip unrolls uninterrupted) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`chapter-${day.day}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-10 text-center"
          >
            <h3 className="font-serif text-2xl font-bold text-gold-bright sm:text-3xl">
              {day.chapterTitle}
            </h3>
            <p className="mt-1 text-xs text-cream/65">{day.tagline}</p>
          </motion.div>
        </AnimatePresence>

        {/* Photorealistic Brushed-Gold 35mm Cinema Film Reel (studio render) */}
        <div className="relative mt-8 flex flex-col items-center">
          <div className="relative z-20 flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52" aria-hidden="true">
            {/* Warm fiery amber-gold volumetric backlight behind the reel (velocity-reactive!) */}
            <motion.div
              className="pointer-events-none absolute -inset-8 rounded-full blur-3xl"
              style={{
                opacity: reelAuraOpacity,
                background:
                  "radial-gradient(circle, rgba(242,193,94,0.48) 0%, rgba(154,60,18,0.28) 48%, transparent 72%)",
              }}
            />

            {/* Rotating photorealistic brass reel (perfect circle crop + seamless black drop) */}
            <motion.div
              style={{ rotate: reelRotation }}
              className="relative h-full w-full overflow-hidden rounded-full drop-shadow-[0_24px_50px_rgba(0,0,0,0.9)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/realistic-reel.jpg"
                alt="Rotating vintage brushed-gold 35mm cinema film reel"
                className="h-full w-full scale-[1.09] select-none object-cover"
                draggable={false}
              />
            </motion.div>

            {/* Stationary warm rim light reflection (stays fixed in world space while reel spins) */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,235,175,0.22) 0%, transparent 36%, transparent 70%, rgba(180,95,22,0.18) 100%)",
              }}
            />

            {/* Machined brass guide gate directly beneath the reel feeding the filmstrip */}
            <div className="absolute -bottom-2 left-1/2 z-30 h-4 w-16 -translate-x-1/2 rounded-sm border border-gold-bright/75 bg-gradient-to-b from-[#4a3726] via-[#261b14] to-[#0f0a08] shadow-[0_8px_18px_rgba(0,0,0,0.8)]" />
          </div>
        </div>

        {/* Scroll-Driven Unrolling Backlit Amber-Gold 35mm Celluloid Filmstrip */}
        <div ref={trackRef} className="relative -mt-1 pb-12 pt-10">
          {/* Dim unexposed celluloid track ahead */}
          <div
            className="pointer-events-none absolute bottom-0 left-5 top-0 w-12 -translate-x-1/2 border-x border-gold/15 bg-[#100b0a]/70 md:left-1/2"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 10px, rgba(214,163,75,0.08) 10px, rgba(214,163,75,0.08) 18px, transparent 18px, transparent 26px)",
            }}
            aria-hidden="true"
          />

          {/* Actual unrolling backlit 35mm amber-gold filmstrip emerging from the reel */}
          <motion.div
            style={{ clipPath: unrollClip }}
            className="pointer-events-none absolute bottom-0 left-5 top-0 z-10 flex w-12 -translate-x-1/2 justify-between border-x-2 border-[#e3b25a] bg-gradient-to-r from-[#241309] via-[#5e3112] to-[#241309] px-1 shadow-[0_0_32px_rgba(242,181,78,0.42),inset_0_0_16px_rgba(255,214,125,0.22)] md:left-1/2"
            aria-hidden="true"
          >
            {/* Left punched sprocket holes */}
            <div
              className="h-full w-2.5"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 7px, #fff0c4 7px, #fff0c4 16px, transparent 16px, transparent 25px)",
              }}
            />

            {/* Center backlit amber celluloid frames with bright champagne dividers */}
            <div
              className="relative h-full w-4"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(255,215,130,0.14) 0%, rgba(255,200,105,0.34) 50%, rgba(255,215,130,0.14) 100%), repeating-linear-gradient(to bottom, rgba(255,240,196,0.75) 0px, rgba(255,240,196,0.75) 2.5px, transparent 2.5px, transparent 52px)",
              }}
            />

            {/* Right punched sprocket holes */}
            <div
              className="h-full w-2.5"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 7px, #fff0c4 7px, #fff0c4 16px, transparent 16px, transparent 25px)",
              }}
            />

            {/* Subtle edge-print frame numbers */}
            <div className="pointer-events-none absolute right-[-28px] top-12 hidden flex-col gap-24 font-mono text-[8px] font-bold tracking-widest text-gold-bright/55 md:flex">
              <span>24A</span>
              <span>25A</span>
              <span>26A</span>
              <span>27A</span>
              <span>28A</span>
              <span>29A</span>
            </div>
          </motion.div>

          {/* Warm projector leading-edge glow riding the tip of the expanding filmstrip */}
          <motion.span
            style={{ top: particleTop }}
            className="pointer-events-none absolute left-5 z-20 h-4 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-bright/90 blur-[4px] shadow-[0_0_28px_8px_rgba(242,193,94,0.8)] md:left-1/2"
            aria-hidden="true"
          />

          {/* Event Rows */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`rows-${day.day}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="relative z-20 space-y-10 pl-12 md:pl-0"
            >
              {rows.map((row, rowIdx) => {
                const isProjected = rowIdx <= projectedIndex;
                return (
                  <div key={row.key} className="relative">
                    {/* Film-frame clasp node pinned onto the strip — flares bright when projected! */}
                    <span
                      className={`absolute -left-7 top-6 z-20 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-300 md:left-1/2 ${
                        isProjected
                          ? "scale-125 border-[#fff4cf] bg-gold-bright shadow-[0_0_20px_6px_rgba(242,201,114,0.85)]"
                          : "border-gold/45 bg-[#1b090c] shadow-[0_0_8px_rgba(242,193,94,0.25)]"
                      }`}
                    />

                    {row.isParallel ? (
                      /* Simultaneous Overlapping Events Branch */
                      <div className="grid gap-5 md:grid-cols-2 md:gap-16">
                        {row.items.map((ev, i) => (
                          <ScreenplayCard
                            key={ev.id}
                            event={ev}
                            projected={isProjected}
                            frameCode={`${24 + rowIdx}A`}
                            badgeNote={`PARALLEL SLOT ${i + 1}`}
                          />
                        ))}
                      </div>
                    ) : (
                      /* Alternating Left / Right Desktop Movie Frame */
                      <div className="grid md:grid-cols-2 md:gap-16">
                        <div className={rowIdx % 2 === 1 ? "md:col-start-2" : ""}>
                          <ScreenplayCard
                            event={row.items[0]}
                            projected={isProjected}
                            frameCode={`${24 + rowIdx}A`}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ScreenplayCard({
  event,
  badgeNote,
  projected = true,
  frameCode,
}: {
  event: ScreenplayEvent;
  badgeNote?: string;
  projected?: boolean;
  frameCode?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
      className={`group relative overflow-hidden rounded-sm border bg-[#191111] transition-all duration-500 ${
        projected
          ? "border-gold-bright/80 shadow-[0_18px_42px_rgba(0,0,0,0.62),0_0_26px_rgba(242,201,114,0.22)] brightness-105"
          : "border-gold/25 opacity-70 shadow-[0_10px_24px_rgba(0,0,0,0.45)] brightness-90"
      }`}
    >
      {/* Brief warm projection gate flash sweep when illuminated */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-700 ${
          projected ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(112deg, transparent 22%, rgba(255,240,196,0.14) 48%, transparent 66%)",
        }}
        aria-hidden="true"
      />
      <div className="grid sm:grid-cols-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:col-span-5 sm:aspect-auto">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 90vw, 240px"
            className={`object-cover transition duration-700 group-hover:scale-105 ${
              projected ? "sepia-0" : "sepia-[0.5]"
            }`}
          />
          {badgeNote && (
            <span className="absolute left-2 top-2 rounded-sm bg-black/80 px-2 py-0.5 text-[8px] font-bold tracking-widest text-gold-bright uppercase">
              {badgeNote}
            </span>
          )}
          {frameCode && (
            <span className="absolute bottom-2 left-2 rounded-[2px] bg-black/70 px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-widest text-gold-bright/90">
              FRM {frameCode}
            </span>
          )}
        </div>
        <div className="p-4 sm:col-span-7 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-sm border px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] uppercase ${CATEGORY_COLORS[event.category]}`}
            >
              {event.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-champagne/80">
              <Clock className="h-3 w-3 text-gold" />
              {event.timeStart} · {event.timeEnd}
            </span>
          </div>

          <h4 className="mt-2 font-serif text-lg font-bold leading-snug text-cream group-hover:text-gold-bright">
            {event.title}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-cream/70">
            {event.description}
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-champagne/75 uppercase">
            <MapPin className="h-3 w-3 text-gold" />
            {event.venue}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
