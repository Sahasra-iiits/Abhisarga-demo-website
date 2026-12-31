"use client";

import Image from "next/image";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  MapPin,
  Sparkles,
  Ticket,
  X,
} from "lucide-react";
import { CINEMA_EVENTS, type CinemaEvent } from "@/data/grandCinema";
import type { EventCategory } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/useCinemaMotion";

// Precomputed radial pop-up blast particles (film shards + golden sparks + light embers)
const BLAST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.11;
  const dist = 210 + (i % 4) * 95;
  const kind: "shard" | "spark" | "ribbon" =
    i % 3 === 0 ? "shard" : i % 3 === 1 ? "spark" : "ribbon";
  return {
    id: i,
    kind,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist * 0.68,
    rot: (i % 2 === 0 ? 1 : -1) * (110 + (i % 5) * 42),
  };
});

function PosterCard({
  event,
  index,
  spanClass,
  dimmed,
  reduced,
  onHoverStart,
  onHoverEnd,
  onOpen,
}: {
  event: CinemaEvent;
  index: number;
  spanClass: string;
  dimmed: boolean;
  reduced: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onOpen: () => void;
}) {
  const categoryLabel =
    event.category === "technical" ? "TECHNICAL" : "NON-TECHNICAL";
  const [spot, setSpot] = useState({ x: 50, y: 35, rx: 0, ry: 0, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    setSpot({
      x: nx * 100,
      y: ny * 100,
      rx: reduced ? 0 : (0.5 - ny) * 9,
      ry: reduced ? 0 : (nx - 0.5) * 10,
      hovered: true,
    });
  };

  const handleLeave = () => {
    setSpot((s) => ({ ...s, rx: 0, ry: 0, hovered: false }));
    onHoverEnd();
  };

  return (
    <motion.article
      data-cinema-lens
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 32, scale: 0.95 }}
      animate={{
        opacity: dimmed ? 0.42 : 1,
        y: 0,
        scale: dimmed ? 0.975 : 1,
      }}
      transition={{
        opacity: { duration: 0.28 },
        scale: { duration: 0.3 },
        y: { duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`${spanClass} group relative`}
      style={{ perspective: 1200 }}
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={onHoverStart}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: spot.hovered
            ? `translateY(-8px) rotateX(${spot.rx}deg) rotateY(${spot.ry}deg) scale(1.018)`
            : "translateY(0px) rotateX(0deg) rotateY(0deg) scale(1)",
          transition: spot.hovered
            ? "transform 140ms ease-out, box-shadow 260ms ease"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 360ms ease",
          transformStyle: "preserve-3d",
        }}
        className="relative flex h-[320px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[4px] border-2 border-gold/45 bg-[#120b0a] text-left shadow-[0_24px_60px_rgba(0,0,0,0.72)] hover:border-gold-bright hover:shadow-[0_36px_90px_rgba(0,0,0,0.88),0_0_46px_rgba(242,201,114,0.38)] focus:outline-none focus:ring-2 focus:ring-gold-bright sm:h-[360px]"
      >
        {/* FULL-BLEED CINEMATIC POSTER ARTWORK */}
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 680px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Rich graded cinema scrim so typography stays razor-sharp */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,6,7,0.72) 0%, rgba(12,6,7,0.16) 36%, rgba(14,6,8,0.78) 72%, rgba(10,4,5,0.97) 100%)",
          }}
        />

        {/* Dynamic cursor-tracking golden projector spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.hovered ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(255,228,150,0.34), transparent 64%)`,
          }}
          aria-hidden="true"
        />

        {/* Diagonal film-gloss light sweep on hover */}
        <div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          aria-hidden="true"
        />

        {/* Ornate inner hairline bevel + four brass wall pins */}
        <span className="pointer-events-none absolute inset-2.5 rounded-[2px] border border-gold/25 transition-colors group-hover:border-gold-bright/55" />
        <span className="pointer-events-none absolute left-4 top-4 h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_6px_#F2C972]" />
        <span className="pointer-events-none absolute right-4 top-4 h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_6px_#F2C972]" />
        <span className="pointer-events-none absolute bottom-4 left-4 h-1.5 w-1.5 rounded-full bg-gold-bright/80" />
        <span className="pointer-events-none absolute bottom-4 right-4 h-1.5 w-1.5 rounded-full bg-gold-bright/80" />

        {/* TOP BAR: Category label + Serial / Sample badge */}
        <div className="relative z-10 flex items-start justify-between gap-3 p-5 sm:p-6">
          <span className="inline-flex items-center rounded-full border border-gold/55 bg-[#1b0b0e]/85 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.22em] text-gold-bright uppercase backdrop-blur-sm">
            {categoryLabel}
          </span>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="rounded-[2px] border border-gold/55 bg-black/70 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase backdrop-blur-sm">
              REEL {event.serial}
            </span>
            {event.isSampleData && (
              <span className="rounded-[2px] bg-burgundy/90 px-2 py-0.5 font-mono text-[8px] font-bold tracking-widest text-champagne uppercase">
                SAMPLE
              </span>
            )}
          </div>
        </div>

        {/* BOTTOM: Bold Premiere Title, Description & Action Cue */}
        <div className="relative z-10 p-5 sm:p-7">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.26em] text-gold-bright uppercase">
            <Sparkles className="h-3 w-3" />
            {event.subCategory}
          </p>

          <h2 className="mt-1.5 font-display text-2xl leading-[1.06] tracking-wide text-cream drop-shadow-[0_6px_22px_rgba(0,0,0,0.9)] transition-colors group-hover:text-gold-bright sm:text-3xl lg:text-4xl">
            {event.title}
          </h2>

          <p className="mt-2 line-clamp-2 max-w-xl font-serif text-xs leading-relaxed text-cream/80 sm:text-sm">
            {event.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gold/25 pt-3.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-champagne/90 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" />
                {event.dayLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                {event.venue}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full border border-gold/60 bg-gold/15 px-3 py-1 font-mono text-[9px] font-bold tracking-[0.2em] text-gold-bright uppercase backdrop-blur-sm transition duration-300 group-hover:border-gold-bright group-hover:bg-gold group-hover:text-charcoal">
              Open Premiere
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

function CinemaEventsContent() {
  const params = useSearchParams();
  const initialTab: EventCategory =
    params.get("tab") === "non-technical" ? "non-technical" : "technical";

  const reduced = usePrefersReducedMotion();
  const [category, setCategory] = useState<EventCategory>(initialTab);
  const [hoveredEvent, setHoveredEvent] = useState<CinemaEvent | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [blastKey, setBlastKey] = useState(0);
  const [modalTilt, setModalTilt] = useState({ rx: 0, ry: 0 });
  const [spliceReel, setSpliceReel] = useState<{ label: string; frame: string } | null>(null);

  useEffect(() => {
    const t = params.get("tab");
    if (t === "technical" || t === "non-technical") {
      setActiveId(null);
      setCategory(t);
    }
  }, [params]);

  const events = useMemo(
    () => CINEMA_EVENTS.filter((ev) => ev.category === category),
    [category]
  );

  const activeIdx = activeId ? events.findIndex((e) => e.id === activeId) : -1;
  const activeEvent = activeIdx >= 0 ? events[activeIdx] : null;

  const openPremiere = useCallback((id: string) => {
    setActiveId(id);
    setBlastKey((k) => k + 1);
    setModalTilt({ rx: 0, ry: 0 });
  }, []);

  const closePremiere = useCallback(() => {
    setActiveId(null);
    setModalTilt({ rx: 0, ry: 0 });
  }, []);

  const goPrev = useCallback(() => {
    if (events.length === 0 || activeIdx < 0) return;
    const nextIdx = (activeIdx - 1 + events.length) % events.length;
    setActiveId(events[nextIdx].id);
    setBlastKey((k) => k + 1);
  }, [events, activeIdx]);

  const goNext = useCallback(() => {
    if (events.length === 0 || activeIdx < 0) return;
    const nextIdx = (activeIdx + 1) % events.length;
    setActiveId(events[nextIdx].id);
    setBlastKey((k) => k + 1);
  }, [events, activeIdx]);

  // Keyboard navigation inside the premiere blast modal
  useEffect(() => {
    if (!activeEvent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePremiere();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeEvent, closePremiere, goPrev, goNext]);

  // 35mm film-splice wipe on Technical <-> Non-Technical switch
  const handleCategorySwitch = useCallback(
    (next: EventCategory) => {
      if (next === category) return;
      setHoveredEvent(null);
      setActiveId(null);
      if (reduced) {
        setCategory(next);
        return;
      }
      setSpliceReel({
        label: next === "technical" ? "REEL 01 · TECHNICAL" : "REEL 02 · NON-TECHNICAL",
        frame: next === "technical" ? "FRM 12A" : "FRM 24B",
      });
      window.setTimeout(() => setCategory(next), 230);
      window.setTimeout(() => setSpliceReel(null), 620);
    },
    [category, reduced]
  );

  // Ambient crossfading theatre backdrop matching whichever poster is hovered / open
  const backdropSrc =
    activeEvent?.image ?? hoveredEvent?.image ?? "/images/cinematic/proshows/stage-backdrop.jpg";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0c0808] pt-32 pb-28 text-cream">
      {/* === DYNAMIC ATMOSPHERIC BACKDROP (crossfades to hovered poster artwork!) === */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={backdropSrc}
            initial={{ opacity: 0 }}
            animate={{ opacity: hoveredEvent || activeEvent ? 0.34 : 0.24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="absolute inset-0"
          >
            <Image
              src={backdropSrc}
              alt=""
              fill
              className="scale-110 object-cover object-center blur-2xl sepia-[0.22]"
            />
          </motion.div>
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 18%, rgba(105,13,28,0.28) 0%, rgba(16,10,9,0.78) 54%, rgba(9,6,6,0.96) 100%)",
          }}
        />
      </div>

      {/* Ornate Art Deco viewport corner brackets */}
      <div className="pointer-events-none fixed left-5 top-24 z-0 hidden h-14 w-14 border-l-2 border-t-2 border-gold/30 sm:block" aria-hidden="true" />
      <div className="pointer-events-none fixed right-5 top-24 z-0 hidden h-14 w-14 border-r-2 border-t-2 border-gold/30 sm:block" aria-hidden="true" />

      {/* === 35MM FILM-SPLICE REEL WIPE ON CATEGORY SWITCH === */}
      <AnimatePresence>
        {spliceReel && (
          <motion.div
            key="film-splice-wipe"
            initial={{ x: "-105%" }}
            animate={{ x: ["-105%", "0%", "105%"] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, times: [0, 0.44, 1], ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-0 z-[195] flex flex-col justify-between border-y-4 border-gold bg-[#0b0706]/98 shadow-[0_0_80px_rgba(0,0,0,0.95)]"
            aria-hidden="true"
          >
            <div className="flex h-10 items-center justify-around border-b border-gold/30 bg-[#140e0d] px-4">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="h-5 w-7 rounded-[3px] bg-[#dfb25c]/80" />
              ))}
            </div>
            <div className="flex flex-col items-center justify-center px-6 text-center">
              <span className="rounded-sm border border-gold/60 bg-burgundy/80 px-4 py-1 font-mono text-[10px] font-bold tracking-[0.34em] text-gold-bright uppercase">
                CHANGING FILM REEL • {spliceReel.frame}
              </span>
              <p className="mt-4 font-display text-3xl tracking-widest gold-text-gradient sm:text-5xl">
                {spliceReel.label}
              </p>
            </div>
            <div className="flex h-10 items-center justify-around border-t border-gold/30 bg-[#140e0d] px-4">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="h-5 w-7 rounded-[3px] bg-[#dfb25c]/80" />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* === 1. CINEMA MARQUEE HEADER === */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.34em] text-gold-bright uppercase">
            <Film className="h-3.5 w-3.5" />
            Now Showing · Abhisarga 2027
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-[0.04em] gold-text-gradient drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl">
            THE GRAND CINEMA
          </h1>
          <div className="mx-auto mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold/65 sm:w-24" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-bright shadow-[0_0_8px_#F2C972]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold/65 sm:w-24" />
          </div>
          <p className="mt-4 font-serif text-base text-champagne/85 sm:text-lg">
            Select any premiere poster to launch the full-screen spotlight showcase.
          </p>
        </motion.header>

        {/* === 2. MARQUEE CATEGORY TABS === */}
        <div className="mt-10 flex flex-col items-center">
          <div
            role="tablist"
            aria-label="Event category"
            className="flex w-full max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:gap-5"
          >
            {(
              [
                { id: "technical", label: "Technical Events" },
                { id: "non-technical", label: "Non-Technical Events" },
              ] as const
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategorySwitch(tab.id)}
                  className={`relative flex-1 cursor-pointer overflow-hidden rounded-[3px] border-2 px-6 py-3.5 text-center font-mono text-[11px] font-bold tracking-[0.24em] uppercase transition-all duration-300 ${
                    active
                      ? "border-gold-bright bg-gradient-to-b from-[#690d1c] to-[#3a060f] text-[#fff6dc] shadow-[0_14px_38px_rgba(0,0,0,0.65),0_0_24px_rgba(242,201,114,0.28)]"
                      : "border-gold/30 bg-[#171110]/85 text-champagne/75 hover:border-gold/70 hover:text-cream"
                  }`}
                >
                  <span className="pointer-events-none absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#0c0808]" aria-hidden="true" />
                  <span className="pointer-events-none absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#0c0808]" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* === 3. ASYMMETRICAL FULL-BLEED CINEMA POSTER SHOWCASE === */}
        <section aria-label="Interactive movie poster showcase" className="mt-12 sm:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-12"
            >
              {events.map((event, idx) => {
                // Cinematic alternating wide / feature rhythm (7+5, 5+7)
                const cycle = idx % 4;
                const spanClass =
                  events.length === 1
                    ? "md:col-span-12"
                    : cycle === 0 || cycle === 3
                    ? "md:col-span-7"
                    : "md:col-span-5";
                const dimmed = hoveredEvent !== null && hoveredEvent.id !== event.id;
                return (
                  <PosterCard
                    key={event.id}
                    event={event}
                    index={idx}
                    spanClass={spanClass}
                    dimmed={dimmed}
                    reduced={reduced}
                    onHoverStart={() => setHoveredEvent(event)}
                    onHoverEnd={() => setHoveredEvent(null)}
                    onOpen={() => openPremiere(event.id)}
                  />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>

      {/* === 4. HOLLYWOOD PREMIERE POP-UP BLAST MODAL === */}
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            key="premiere-blast-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closePremiere}
            onPointerMove={(e) => {
              if (reduced) return;
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              setModalTilt({ rx: -ny * 4.5, ry: nx * 5.5 });
            }}
            onPointerLeave={() => setModalTilt({ rx: 0, ry: 0 })}
            style={{ perspective: 1500 }}
            className="fixed inset-0 z-[185] flex items-center justify-center overflow-hidden bg-black/88 p-3 backdrop-blur-lg sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeEvent.title}
          >
            {/* === EXPLOSIVE POP-UP SHOCKWAVE + SHARDS (fires fresh on every event open / flip!) === */}
            {!reduced && (
              <div
                key={`blast-${blastKey}`}
                className="pointer-events-none fixed left-1/2 top-1/2 z-0"
                aria-hidden="true"
              >
                {/* Radial golden shockwave ring */}
                <motion.span
                  initial={{ scale: 0.2, opacity: 0.95 }}
                  animate={{ scale: 3.1, opacity: 0 }}
                  transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -left-48 -top-48 h-96 w-96 rounded-full border-[6px] border-gold-bright/90 shadow-[0_0_80px_rgba(242,201,114,0.8)]"
                />
                {/* Central flash bloom */}
                <motion.span
                  initial={{ scale: 0.4, opacity: 0.85 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 0.48, ease: "easeOut" }}
                  className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[radial-gradient(circle,#fff6d6_0%,rgba(242,201,114,0.65)_42%,transparent_75%)] blur-xl"
                />
                {/* 18 radial film shards, ribbons & sparks */}
                {BLAST_PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 0, scale: 0.35, opacity: 1, rotate: 0 }}
                    animate={{ x: p.tx, y: p.ty, scale: 1.05, opacity: 0, rotate: p.rot }}
                    transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                    className={
                      p.kind === "shard"
                        ? "absolute -left-3 -top-2 h-4 w-7 rounded-[1px] border border-gold-bright bg-gradient-to-br from-burgundy via-[#a82436] to-[#26090e] shadow-[0_0_16px_rgba(242,201,114,0.75)]"
                        : p.kind === "ribbon"
                        ? "absolute -left-1 -top-4 h-8 w-2 rounded-full bg-gradient-to-b from-[#fff5cc] via-gold-bright to-transparent shadow-[0_0_14px_rgba(242,201,114,0.85)]"
                        : "absolute -left-1.5 -top-1.5 h-3.5 w-3.5 rounded-full bg-[#fff7dc] shadow-[0_0_18px_4px_rgba(242,201,114,0.95)]"
                    }
                  />
                ))}
              </div>
            )}

            {/* Prev Premiere Arrow */}
            {events.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous event premiere"
                className="relative z-20 mr-3 hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-gold/55 bg-[#1b0b0e]/90 text-gold-bright shadow-xl transition hover:scale-110 hover:border-gold-bright hover:bg-gold hover:text-charcoal md:inline-flex"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* === THE SLAMMING PREMIERE POSTER DOSSIER === */}
            <motion.article
              key={activeEvent.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 36, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.84, y: 20 }}
              transition={{ type: "spring", stiffness: 290, damping: 22, mass: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                transform: `rotateX(${modalTilt.rx}deg) rotateY(${modalTilt.ry}deg)`,
                transition: "transform 180ms ease-out",
              }}
              className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[6px] border-2 border-gold-bright bg-gradient-to-br from-[#230b10] via-[#15090b] to-[#0d0708] text-cream shadow-[0_48px_120px_rgba(0,0,0,0.95),0_0_70px_rgba(242,201,114,0.34)]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closePremiere}
                aria-label="Close event showcase"
                className="absolute right-4 top-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-gold/70 bg-black/80 text-gold-bright shadow-lg transition hover:scale-110 hover:bg-gold hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid md:grid-cols-12">
                {/* LEFT — Full-Height Hero Poster Art */}
                <div className="relative min-h-[260px] overflow-hidden md:col-span-5 md:min-h-[470px]">
                  <Image
                    src={activeEvent.image}
                    alt={activeEvent.title}
                    fill
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(16,6,8,0.88) 100%)",
                    }}
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-sm bg-gold px-2.5 py-1 font-mono text-[10px] font-black tracking-[0.22em] text-charcoal uppercase shadow-md">
                      REEL {activeEvent.serial}
                    </span>
                    {activeEvent.isSampleData && (
                      <span className="rounded-sm bg-burgundy/95 px-2.5 py-1 font-mono text-[9px] font-bold tracking-widest text-champagne uppercase">
                        Sample Preview
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="inline-flex items-center rounded-full border border-gold/55 bg-[#1b0b0e]/85 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.22em] text-gold-bright uppercase backdrop-blur-sm">
                      {activeEvent.category === "technical" ? "TECHNICAL" : "NON-TECHNICAL"}
                    </span>
                    <p className="mt-2 font-mono text-[10px] font-bold tracking-[0.24em] text-gold-bright uppercase">
                      {activeEvent.subCategory}
                    </p>
                  </div>
                </div>

                {/* RIGHT — Complete Premiere Dossier */}
                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.28em] text-gold uppercase">
                      <Sparkles className="h-3.5 w-3.5 text-gold-bright" />
                      Feature Premiere • {activeIdx + 1} / {events.length}
                    </p>
                    <h2 className="mt-2 pr-10 font-display text-3xl leading-tight tracking-wide gold-text-gradient sm:text-4xl">
                      {activeEvent.title}
                    </h2>
                    <div className="mt-3 h-[2px] w-24 bg-gradient-to-r from-gold-bright via-gold/50 to-transparent" />

                    <p className="mt-4 font-serif text-sm leading-relaxed text-cream/85 sm:text-base">
                      {activeEvent.description}
                    </p>

                    {/* Prize / Date / Time / Venue 2x2 Tickets */}
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="rounded-sm border border-gold/25 bg-black/40 p-3">
                        <span className="flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] text-gold uppercase">
                          <Award className="h-3 w-3" /> Prize
                        </span>
                        <p className="mt-1 font-serif text-sm font-bold text-cream">
                          {activeEvent.prizeLabel}
                        </p>
                      </div>
                      <div className="rounded-sm border border-gold/25 bg-black/40 p-3">
                        <span className="flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] text-gold uppercase">
                          <Calendar className="h-3 w-3" /> Date
                        </span>
                        <p className="mt-1 font-serif text-sm font-bold text-cream">
                          {activeEvent.dayLabel}
                        </p>
                      </div>
                      <div className="rounded-sm border border-gold/25 bg-black/40 p-3">
                        <span className="flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] text-gold uppercase">
                          <Clock className="h-3 w-3" /> Time
                        </span>
                        <p className="mt-1 font-serif text-sm font-bold text-cream">
                          {activeEvent.timeLabel}
                        </p>
                      </div>
                      <div className="rounded-sm border border-gold/25 bg-black/40 p-3">
                        <span className="flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] text-gold uppercase">
                          <MapPin className="h-3 w-3" /> Venue
                        </span>
                        <p className="mt-1 font-serif text-sm font-bold text-cream">
                          {activeEvent.venue}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Registration CTA + Mobile Flip Controls */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 pt-5">
                    {activeEvent.registrationUrl ? (
                      <a
                        href={activeEvent.registrationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-7 py-3 text-xs text-charcoal shadow-[0_10px_28px_rgba(214,163,75,0.42)]"
                      >
                        <Ticket className="h-4 w-4" />
                        Register Now
                      </a>
                    ) : (
                      <span className="ticket-btn cursor-not-allowed border border-gold/40 bg-gold/15 px-6 py-3 text-xs text-champagne">
                        <Ticket className="h-4 w-4" />
                        Registration Opening Soon
                      </span>
                    )}

                    {events.length > 1 && (
                      <div className="flex items-center gap-2 md:hidden">
                        <button
                          type="button"
                          onClick={goPrev}
                          aria-label="Previous event"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-gold-bright"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          aria-label="Next event"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-gold-bright"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Next Premiere Arrow */}
            {events.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next event premiere"
                className="relative z-20 ml-3 hidden h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-gold/55 bg-[#1b0b0e]/90 text-gold-bright shadow-xl transition hover:scale-110 hover:border-gold-bright hover:bg-gold hover:text-charcoal md:inline-flex"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0c0808] font-serif text-[#e6c077]">
          Loading The Grand Cinema…
        </div>
      }
    >
      <CinemaEventsContent />
    </Suspense>
  );
}
