"use client";

import Image from "next/image";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Award, Calendar, Clock, MapPin, Ticket, X } from "lucide-react";
import {
  CINEMA_EVENTS,
  getClubsForEvent,
  type CinemaEvent,
} from "@/data/grandCinema";
import {
  ClubEmblem,
  CollaborativeClubIdentity,
} from "@/components/events/CollaborativeClubIdentity";
import type { EventCategory } from "@/types";

const MORPH_SPRING = {
  type: "spring" as const,
  stiffness: 250,
  damping: 30,
  mass: 0.9,
};

const PAPER_GRAIN =
  "radial-gradient(ellipse at 18% 16%, rgba(255,249,235,0.88) 0%, transparent 62%), repeating-linear-gradient(0deg, rgba(64,28,18,0.028) 0px, rgba(64,28,18,0.028) 1px, transparent 1px, transparent 5px)";

interface BentoTheme {
  surface: string;
  ink: "dark" | "light";
  restSpan: string;
  restAspect: string;
  showShortDesc: boolean;
  restRotate: number;
}

function getBentoTheme(index: number): BentoTheme {
  const cycle = index % 4;
  if (cycle === 0) {
    return {
      surface: "bg-[#5a221d] border-[#c49a52]/45",
      ink: "light",
      restSpan: "lg:col-span-14",
      restAspect: "",
      showShortDesc: false,
      restRotate: 0,
    };
  }
  if (cycle === 1) {
    return {
      surface: "bg-[#e3cfa8] border-[#6b4827]/45",
      ink: "dark",
      restSpan: "lg:col-span-10",
      restAspect: "",
      showShortDesc: false,
      restRotate: 0,
    };
  }
  if (cycle === 2) {
    return {
      surface: "bg-[#e3cfa8] border-[#6b4827]/45",
      ink: "dark",
      restSpan: "lg:col-span-10",
      restAspect: "",
      showShortDesc: false,
      restRotate: 0,
    };
  }
  return {
    surface: "bg-[#2e1e18] border-[#c49a52]/40",
    ink: "light",
    restSpan: "lg:col-span-14",
    restAspect: "",
    showShortDesc: false,
    restRotate: 0,
  };
}

function MorphingBentoContent() {
  const params = useSearchParams();
  const initialTab: EventCategory =
    params.get("tab") === "non-technical" ? "non-technical" : "technical";

  const [category, setCategory] = useState<EventCategory>(initialTab);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const t = params.get("tab");
    if (t === "technical" || t === "non-technical") {
      setExpandedId(null);
      setCategory(t);
    }
  }, [params]);

  // Escape collapses the expanded bento card back into the grid
  useEffect(() => {
    if (!expandedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedId]);

  const events: CinemaEvent[] = useMemo(
    () => CINEMA_EVENTS.filter((ev) => ev.category === category),
    [category]
  );

  // Gracefully close expanded card before switching categories
  const handleCategorySwitch = useCallback(
    (next: EventCategory) => {
      if (next === category) return;
      if (expandedId) {
        setExpandedId(null);
        window.setTimeout(() => setCategory(next), 180);
      } else {
        setCategory(next);
      }
    },
    [category, expandedId]
  );

  const hasExpanded = expandedId !== null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#100c0b] pt-32 pb-28 text-cream">
      {/* Elevated full-page vintage cinema atmosphere backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/cinematic/proshows/stage-backdrop.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-[0.28] sepia-[0.22]"
        />
        {/* Subtle amber-gold cinema reel sheen */}
        <Image
          src="/assets/cinema-reel-bg.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-[0.14] mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 22%, rgba(105,13,28,0.22) 0%, rgba(22,12,11,0.72) 56%, rgba(11,7,7,0.95) 100%)",
          }}
        />
        {/* Warm diagonal projector beam sweep */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(118deg, transparent 18%, rgba(242,201,114,0.08) 44%, rgba(242,201,114,0.03) 56%, transparent 72%)",
          }}
        />
      </div>

      {/* Ornate antique-gold Art Deco viewport corner brackets */}
      <div
        className="pointer-events-none fixed left-5 top-24 z-0 hidden h-14 w-14 border-l-2 border-t-2 border-gold/30 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed right-5 top-24 z-0 hidden h-14 w-14 border-r-2 border-t-2 border-gold/30 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-6 left-5 z-0 hidden h-14 w-14 border-b-2 border-l-2 border-gold/30 sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-6 right-5 z-0 hidden h-14 w-14 border-b-2 border-r-2 border-gold/30 sm:block"
        aria-hidden="true"
      />

      {/* Ambient floating golden dust particles */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            style={{
              left: `${(i * 19 + 7) % 94}%`,
              top: `${(i * 23 + 11) % 88}%`,
              width: (i % 2) + 2,
              height: (i % 2) + 2,
            }}
            animate={{ y: [-10, 10, -10], opacity: [0.12, 0.58, 0.12] }}
            transition={{
              duration: 5 + (i % 3),
              repeat: Infinity,
              delay: i * 0.25,
            }}
            className="absolute rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]"
          />
        ))}
      </div>

      {/* Overhead gallery spotlight */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[560px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(235,200,132,0.24) 0%, rgba(105,13,28,0.12) 44%, transparent 74%)",
        }}
        aria-hidden="true"
      />

      {/* Restrained vintage grain over charcoal gallery wall */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(245,235,215,0.6) 0px, rgba(245,235,215,0.6) 1px, transparent 1px, transparent 4px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* === 1. EDITORIAL PAGE HEADING === */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-mono text-[10px] font-bold tracking-[0.34em] text-gold/80 uppercase">
            Abhisarga 2027 · Interactive Poster Bento
          </p>
          <h1 className="mt-4 font-display text-5xl tracking-[0.04em] text-[#f3dfb8] drop-shadow-[0_8px_28px_rgba(0,0,0,0.75)] sm:text-6xl md:text-7xl">
            THE GRAND CINEMA
          </h1>
          <div className="mx-auto mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/55 sm:w-20" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold/80" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/55 sm:w-20" />
          </div>
          <p className="mt-4 font-mono text-xs font-semibold tracking-[0.28em] text-champagne/85 uppercase sm:text-[13px]">
            Every Event Has a Story. Find Yours.
          </p>
        </motion.header>

        {/* === 2. CATEGORY SELECTOR === */}
        <div
          role="tablist"
          aria-label="Event category"
          className="mx-auto mt-11 flex max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:gap-5"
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
                className={`relative flex-1 cursor-pointer overflow-hidden rounded-[2px] border px-6 py-3.5 text-center font-mono text-[11px] font-bold tracking-[0.24em] uppercase transition-colors duration-300 ${
                  active
                    ? "border-[#e6c077] bg-gradient-to-b from-[#430c16] to-[#28070d] text-[#f7e7c8] shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
                    : "border-gold/25 bg-[#171211]/80 text-champagne/70 hover:border-gold/55 hover:text-cream"
                }`}
              >
                <span
                  className="pointer-events-none absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#100c0b]"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-[#100c0b]"
                  aria-hidden="true"
                />
                {active && (
                  <motion.span
                    layoutId="bento-active-tab-edge"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#e6c077]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* === 3. MORPHING ASYMMETRICAL CINEMA BENTO GRID === */}
        <section aria-label="Interactive event bento grid" className="mt-14 sm:mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26 }}
            >
              <LayoutGroup id={`cinema-bento-${category}`}>
                <motion.div
                  layout
                  transition={MORPH_SPRING}
                  className="grid grid-flow-dense gap-5 sm:gap-6 lg:grid-cols-[repeat(24,minmax(0,1fr))]"
                >
                  {events.map((event, idx) => {
                    const theme = getBentoTheme(idx);
                    const isExpanded = expandedId === event.id;
                    const isSupporting = hasExpanded && !isExpanded;
                    const isLight = theme.ink === "dark";
                    const clubs = getClubsForEvent(event);

                    // Grid placement morphs smoothly when any card expands
                    const spanClass = isExpanded
                      ? "order-first lg:col-span-16 lg:row-span-2"
                      : isSupporting
                      ? "lg:col-span-8"
                      : theme.restSpan;

                    return (
                      <motion.article
                        key={event.id}
                        layout
                        transition={MORPH_SPRING}
                        initial={{ opacity: 0, y: 20, rotate: theme.restRotate }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          rotate: isExpanded ? 0 : isSupporting ? 0 : theme.restRotate,
                        }}
                        whileHover={
                          isExpanded
                            ? undefined
                            : { y: -5, rotate: 0, transition: { duration: 0.22 } }
                        }
                        style={isLight ? { backgroundImage: PAPER_GRAIN } : undefined}
                        className={`${spanClass} group relative overflow-hidden rounded-[3px] border shadow-[0_22px_50px_rgba(0,0,0,0.62)] transition-shadow duration-300 ${
                          isExpanded
                            ? "z-20 border-[#e6c077] shadow-[0_32px_78px_rgba(0,0,0,0.82),0_0_0_1px_rgba(230,192,119,0.4)]"
                            : `${theme.surface} hover:shadow-[0_28px_62px_rgba(0,0,0,0.75)]`
                        }`}
                      >
                        {/* Inner hairline print frame */}
                        <span
                          className={`pointer-events-none absolute inset-2 z-10 border ${
                            isLight ? "border-[#5d261d]/25" : "border-[#d8b16a]/25"
                          }`}
                          aria-hidden="true"
                        />

                        {isExpanded ? (
                          /* === EXPANDED IN-PLACE EDITORIAL EVENT POSTER === */
                          <motion.div
                            layout="position"
                            className={`flex h-full flex-col p-5 sm:p-6 ${
                              isLight ? "text-[#2b1710]" : "text-cream"
                            }`}
                          >
                            {/* Top bar: club identity + accessible Close control */}
                            <div className="relative z-20 flex items-start justify-between gap-4">
                              <CollaborativeClubIdentity
                                clubs={clubs}
                                compact
                                tone={isLight ? "light" : "dark"}
                              />
                              <button
                                type="button"
                                onClick={() => setExpandedId(null)}
                                aria-label="Close expanded event poster"
                                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] uppercase transition ${
                                  isLight
                                    ? "border-[#5d261d]/40 bg-[#fbf3e3] text-[#4b0f17] hover:bg-[#4b0f17] hover:text-cream"
                                    : "border-gold/50 bg-black/45 text-gold-bright hover:bg-gold hover:text-charcoal"
                                }`}
                              >
                                <X className="h-3.5 w-3.5" />
                                Close
                              </button>
                            </div>

                            {/* Expanded Artwork (compact cinematic aspect) */}
                            <div
                              className={`relative mt-4 aspect-[21/9] w-full overflow-hidden rounded-[2px] border ${
                                isLight ? "border-[#5d261d]/35" : "border-gold/35"
                              }`}
                            >
                              <Image
                                src={event.image}
                                alt={event.title}
                                fill
                                className="object-cover"
                              />
                              {event.isSampleData && (
                                <span className="absolute left-2.5 top-2.5 rounded-sm bg-black/80 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-gold-bright uppercase">
                                  Sample Preview
                                </span>
                              )}
                            </div>

                            {/* Full Editorial Content */}
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.12, duration: 0.34 }}
                              className="relative z-20 mt-4 flex flex-1 flex-col"
                            >
                              <p
                                className={`font-mono text-[10px] font-bold tracking-[0.26em] uppercase ${
                                  isLight ? "text-[#7a242b]" : "text-gold"
                                }`}
                              >
                                Archive Reel {event.serial}
                              </p>

                              <h2
                                className={`mt-1 font-display text-2xl leading-tight tracking-wide sm:text-3xl md:text-4xl ${
                                  isLight ? "text-[#4b0f17]" : "text-[#f2dfb7]"
                                }`}
                              >
                                {event.title}
                              </h2>

                              <p
                                className={`mt-2.5 font-serif text-sm leading-relaxed sm:text-base ${
                                  isLight ? "text-[#351e16]" : "text-cream/85"
                                }`}
                              >
                                {event.description}
                              </p>

                              {/* Prize, Date, Time, Venue Grid */}
                              <div
                                className={`mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2 md:grid-cols-4 ${
                                  isLight
                                    ? "border-[#5d261d]/20"
                                    : "border-gold/25"
                                }`}
                              >
                                <div>
                                  <span
                                    className={`flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] uppercase ${
                                      isLight ? "text-[#7a242b]" : "text-gold"
                                    }`}
                                  >
                                    <Award className="h-3 w-3" /> Prize
                                  </span>
                                  <p className="mt-1 font-serif text-sm font-bold">
                                    {event.prizeLabel}
                                  </p>
                                </div>
                                <div>
                                  <span
                                    className={`flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] uppercase ${
                                      isLight ? "text-[#7a242b]" : "text-gold"
                                    }`}
                                  >
                                    <Calendar className="h-3 w-3" /> Date
                                  </span>
                                  <p className="mt-1 font-serif text-sm font-bold">
                                    {event.dayLabel}
                                  </p>
                                </div>
                                <div>
                                  <span
                                    className={`flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] uppercase ${
                                      isLight ? "text-[#7a242b]" : "text-gold"
                                    }`}
                                  >
                                    <Clock className="h-3 w-3" /> Time
                                  </span>
                                  <p className="mt-1 font-serif text-sm font-bold">
                                    {event.timeLabel}
                                  </p>
                                </div>
                                <div>
                                  <span
                                    className={`flex items-center gap-1 font-mono text-[9px] font-bold tracking-[0.18em] uppercase ${
                                      isLight ? "text-[#7a242b]" : "text-gold"
                                    }`}
                                  >
                                    <MapPin className="h-3 w-3" /> Venue
                                  </span>
                                  <p className="mt-1 font-serif text-sm font-bold">
                                    {event.venue}
                                  </p>
                                </div>
                              </div>

                              {/* Registration CTA */}
                              <div className="mt-5 flex flex-wrap items-center gap-3">
                                {event.registrationUrl ? (
                                  <a
                                    href={event.registrationUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="ticket-btn bg-gold px-7 py-3 text-xs text-charcoal hover:bg-gold-bright"
                                  >
                                    <Ticket className="h-4 w-4" />
                                    Register Now
                                  </a>
                                ) : (
                                  <span
                                    className={`ticket-btn cursor-not-allowed px-6 py-3 text-xs ${
                                      isLight
                                        ? "bg-[#4b0f17]/15 text-[#4b0f17]"
                                        : "border border-gold/40 bg-gold/15 text-champagne"
                                    }`}
                                  >
                                    <Ticket className="h-4 w-4" />
                                    Registration Opening Soon
                                  </span>
                                )}
                              </div>
                            </motion.div>
                          </motion.div>
                        ) : (
                          /* === INITIAL / SUPPORTING COMPACT HORIZONTAL POSTER CARD === */
                          <button
                            type="button"
                            onClick={() => setExpandedId(event.id)}
                            className={`relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden text-left ${
                              isSupporting
                                ? "min-h-[126px] p-5"
                                : "min-h-[168px] p-6 sm:min-h-[188px] sm:p-7"
                            }`}
                          >
                            {/* Cohesive vintage cinema surface motifs (3 matching combos, zero seams) */}
                            <div
                              className="pointer-events-none absolute inset-0 overflow-hidden"
                              aria-hidden="true"
                            >
                              {isLight ? (
                                /* Combo B — Aged cream parchment + subtle halftone print & Deco rays */
                                <>
                                  <div
                                    className="absolute inset-0"
                                    style={{
                                      backgroundImage:
                                        "radial-gradient(ellipse at 18% 18%, rgba(255,250,236,0.72) 0%, transparent 60%), radial-gradient(circle, rgba(95,56,28,0.08) 1px, transparent 1.2px)",
                                      backgroundSize: "100% 100%, 10px 10px",
                                    }}
                                  />
                                  <div
                                    className="absolute -right-10 -bottom-10 h-44 w-44 rounded-full border-[10px] border-[#6b2626]/[0.07]"
                                  />
                                  <div
                                    className="absolute -right-4 -bottom-4 h-28 w-28 rounded-full border-[2px] border-dashed border-[#6b2626]/[0.12]"
                                  />
                                </>
                              ) : idx % 4 === 3 ? (
                                /* Combo C — Espresso charcoal + warm diagonal spotlight & sprocket bar */
                                <>
                                  <div
                                    className="absolute inset-0"
                                    style={{
                                      background:
                                        "radial-gradient(ellipse at 82% 28%, rgba(214,163,75,0.16) 0%, transparent 58%), linear-gradient(125deg, transparent 36%, rgba(242,201,114,0.07) 52%, transparent 68%)",
                                    }}
                                  />
                                  <div className="absolute -right-3 bottom-3 flex gap-2 opacity-[0.14]">
                                    {Array.from({ length: 6 }).map((_, s) => (
                                      <span
                                        key={s}
                                        className="h-3 w-4 rounded-[1px] border border-[#e6c077]"
                                      />
                                    ))}
                                  </div>
                                </>
                              ) : (
                                /* Combo A — Deep burgundy + vintage cinema reel rings & warm glow */
                                <>
                                  <div
                                    className="absolute inset-0"
                                    style={{
                                      background:
                                        "radial-gradient(ellipse at 85% 50%, rgba(242,201,114,0.16) 0%, transparent 60%), repeating-linear-gradient(0deg, rgba(255,240,210,0.02) 0px, rgba(255,240,210,0.02) 1px, transparent 1px, transparent 5px)",
                                    }}
                                  />
                                  <div className="absolute -right-12 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border-[14px] border-[#e6c077]/[0.07]" />
                                  <div className="absolute -right-2 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full border-2 border-dashed border-[#e6c077]/[0.14]" />
                                </>
                              )}
                            </div>

                            {/* Top: Club identity + crisp corner emblem */}
                            <div className="relative z-20 flex items-center justify-between gap-3">
                              <CollaborativeClubIdentity
                                clubs={clubs}
                                compact
                                tone={isLight ? "light" : "dark"}
                                showEmblems={false}
                              />
                              {!isSupporting && clubs[0] && (
                                <div className="hidden items-center gap-2 opacity-90 transition-transform duration-300 group-hover:scale-105 sm:flex">
                                  {clubs.map((club) => (
                                    <ClubEmblem
                                      key={club.id}
                                      club={club}
                                      sizeClass="h-14 w-14"
                                    />
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Center: Prominent Event Title */}
                            <h2
                              className={`relative z-20 my-3 font-display leading-tight tracking-wide ${
                                isSupporting
                                  ? "text-xl sm:text-2xl"
                                  : "text-2xl sm:text-3xl"
                              } ${
                                isLight ? "text-[#3f1612]" : "text-[#f2dfb7]"
                              }`}
                            >
                              {event.title}
                            </h2>

                            {/* Bottom: Day / Venue */}
                            <div
                              className={`relative z-20 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${
                                isLight
                                  ? "text-[#5d261d]/85"
                                  : "text-champagne/85"
                              }`}
                            >
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {event.dayLabel}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {event.venue}
                              </span>
                            </div>
                          </button>
                        )}
                      </motion.article>
                    );
                  })}
                </motion.div>
              </LayoutGroup>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#100c0b] font-serif text-[#e6c077]">
          Loading The Grand Cinema…
        </div>
      }
    >
      <MorphingBentoContent />
    </Suspense>
  );
}
