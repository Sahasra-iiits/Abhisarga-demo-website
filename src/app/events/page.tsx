"use client";

import Image from "next/image";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clapperboard, LayoutGrid, List, MapPin, Ticket } from "lucide-react";
import { FEST_EVENTS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";
import type { EventCategory } from "@/types";

gsap.registerPlugin(ScrollTrigger);

function EventsContent() {
  const params = useSearchParams();
  const initialTab = params.get("tab") === "non-technical" ? "non-technical" : "technical";
  const [category, setCategory] = useState<EventCategory>(initialTab);
  const [viewMode, setViewMode] = useState<"reel" | "list">("reel");
  const reelRef = useRef<HTMLDivElement | null>(null);

  const filteredEvents = useMemo(
    () => FEST_EVENTS.filter((e) => e.category === category),
    [category]
  );

  useEffect(() => {
    const t = params.get("tab");
    if (t === "technical" || t === "non-technical") setCategory(t);
  }, [params]);

  useEffect(() => {
    if (viewMode !== "reel" || !reelRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray<HTMLElement>(".film-frame-item");
      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { opacity: 0.35, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 82%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );
      });
    }, reelRef);

    return () => ctx.revert();
  }, [category, viewMode]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle concert arena atmosphere behind Events header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/proshows/stage-backdrop.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/70 to-[#140f0d]" />
      </div>
      {/* Header */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <MarqueeHeading
          title="EVENTS & SHOWTIMES"
          subtitle="Scroll-Controlled Movie Reel Timeline"
        />
        <p className="mx-auto mt-5 max-w-2xl font-serif text-base text-cream/75">
          Explore our Technical and Non-Technical lineups.{" "}
          <span className="text-gold-bright">
            Note: Events shown below are clearly marked sample entries
          </span>{" "}
          until the official Abhisarga 2027 schedule, rules, and prize pools are confirmed.
        </p>

        {/* Cinematic Category Selector + View Mode */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="inline-flex rounded-sm border border-gold/45 bg-[#1b0b0e] p-1 shadow-xl">
            {(["technical", "non-technical"] as EventCategory[]).map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`relative px-6 py-2.5 text-xs font-bold tracking-[0.2em] uppercase transition ${
                    active ? "text-charcoal" : "text-champagne/80 hover:text-cream"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="event-tab-pill"
                      className="absolute inset-0 rounded-[2px] bg-gradient-to-r from-gold via-gold-bright to-gold"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {tab === "technical" ? "Technical Events" : "Non-Technical Events"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex rounded-sm border border-gold/30 bg-[#181211] p-1">
            <button
              type="button"
              onClick={() => setViewMode("reel")}
              className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-2 text-[10px] font-bold tracking-widest uppercase transition ${
                viewMode === "reel"
                  ? "bg-burgundy text-gold-bright"
                  : "text-cream/65 hover:text-cream"
              }`}
            >
              <Clapperboard className="h-3.5 w-3.5" /> Film Reel
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 rounded-[2px] px-3 py-2 text-[10px] font-bold tracking-widest uppercase transition ${
                viewMode === "list"
                  ? "bg-burgundy text-gold-bright"
                  : "text-cream/65 hover:text-cream"
              }`}
            >
              <List className="h-3.5 w-3.5" /> Compact
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area with Reel Transition */}
      <div className="mx-auto mt-14 max-w-5xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {viewMode === "reel" ? (
            <motion.div
              key={`reel-${category}`}
              ref={reelRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="relative mx-auto overflow-hidden rounded-sm border-x-4 border-gold/55 bg-[#120d0c] px-4 py-10 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:px-14"
            >
              {/* Left Vertical Sprockets */}
              <div className="pointer-events-none absolute bottom-0 left-1 top-0 hidden w-8 flex-col items-center sm:flex">
                <div className="sprocket-column">
                  {Array.from({ length: 42 }).map((_, i) => (
                    <span key={`l-${i}`} className="sprocket-hole opacity-75" />
                  ))}
                </div>
              </div>
              {/* Right Vertical Sprockets */}
              <div className="pointer-events-none absolute bottom-0 right-1 top-0 hidden w-8 flex-col items-center sm:flex">
                <div className="sprocket-column">
                  {Array.from({ length: 42 }).map((_, i) => (
                    <span key={`r-${i}`} className="sprocket-hole opacity-75" />
                  ))}
                </div>
              </div>

              {/* Film Frames */}
              <div className="space-y-12">
                {filteredEvents.map((event, idx) => (
                  <article
                    key={event.id}
                    className="film-frame-item overflow-hidden rounded-sm border-2 border-gold/45 bg-[#1a1112] shadow-2xl transition hover:border-gold-bright"
                  >
                    {/* Film frame header bar */}
                    <div className="flex items-center justify-between border-b border-gold/25 bg-[#241013] px-4 py-2 text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                      <span>
                        REEL {category === "technical" ? "T" : "NT"}-0{idx + 1}
                      </span>
                      <span className="rounded bg-gold/15 px-2 py-0.5 text-champagne">
                        {event.subCategory}
                      </span>
                      <span>35MM</span>
                    </div>

                    <div className="grid items-center gap-6 p-5 md:grid-cols-12 md:p-6">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/30 md:col-span-5">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover transition duration-700 hover:scale-105"
                        />
                        <span className="absolute left-2 top-2 rounded-sm bg-black/75 px-2 py-0.5 text-[9px] font-bold tracking-widest text-gold-bright uppercase">
                          Sample Preview
                        </span>
                      </div>
                      <div className="md:col-span-7">
                        <h3 className="font-serif text-2xl font-bold text-cream sm:text-3xl">
                          {event.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-cream/75">
                          {event.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-4 text-xs text-champagne/85">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-gold" />
                            {event.dayLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-gold" />
                            {event.venue}
                          </span>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <span className="ticket-btn cursor-not-allowed bg-gold/25 px-5 py-2.5 text-[11px] text-champagne">
                            <Ticket className="h-3.5 w-3.5" />
                            Registration Opening Soon
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`list-${category}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex gap-4 rounded-sm border border-gold/35 bg-[#1a1112] p-4 transition hover:border-gold-bright"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                      {event.subCategory}
                    </p>
                    <h3 className="mt-0.5 font-serif text-lg font-bold text-cream">
                      {event.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-cream/70">
                      {event.shortDescription}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1 text-[10px] text-champagne/80">
                      <LayoutGrid className="h-3 w-3 text-gold" />
                      {event.dayLabel}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cinema-dark pt-32 text-center font-serif text-xl text-champagne">
          Loading film reel…
        </div>
      }
    >
      <EventsContent />
    </Suspense>
  );
}
