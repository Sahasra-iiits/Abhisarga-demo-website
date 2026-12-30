"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Instagram,
  MapPin,
  Music2,
  Sparkles,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { PRO_SHOWS, type ProShow } from "@/data/proShows";

export function FeaturedEventsSection() {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(2);
  const [modalDay, setModalDay] = useState<1 | 2 | 3 | null>(null);
  const cardRefs = useRef<Record<number, HTMLElement | null>>({});

  const modalShow = modalDay ? PRO_SHOWS.find((s) => s.day === modalDay) ?? null : null;

  const selectDay = (day: 1 | 2 | 3) => {
    setActiveDay(day);
    const el = cardRefs.current[day];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  const prevShow = useCallback(() => {
    setModalDay((d) => (d === null ? null : d === 1 ? 3 : ((d - 1) as 1 | 2 | 3)));
  }, []);

  const nextShow = useCallback(() => {
    setModalDay((d) => (d === null ? null : d === 3 ? 1 : ((d + 1) as 1 | 2 | 3)));
  }, []);

  // Keyboard navigation for modal
  useEffect(() => {
    if (modalDay === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalDay(null);
      if (e.key === "ArrowLeft") prevShow();
      if (e.key === "ArrowRight") nextShow();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalDay, prevShow, nextShow]);

  return (
    <section
      id="pro-shows"
      className="bg-burgundy-textured relative overflow-hidden py-24 text-cream sm:py-28"
    >
      {/* Subtle Pro Shows Stage Atmosphere Backdrop blended into burgundy */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/cinematic/proshows/stage-backdrop.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-22 mix-blend-luminosity"
        />
        {/* Burgundy vignette layer from previous Benchmark section */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(75,7,20,0.12) 0%, rgba(40,4,10,0.62) 70%, rgba(24,2,6,0.9) 100%)",
          }}
        />
        {/* Warm theatre spotlight illuminating behind the heading */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 18%, rgba(242,201,114,0.22) 0%, transparent 52%)",
          }}
        />
      </div>

      {/* Controlled Overhead Theatre Follow-Spot tracking the active Headliner Day! */}
      <motion.div
        aria-hidden="true"
        animate={{
          rotate: activeDay === 1 ? 18 : activeDay === 3 ? -18 : 0,
          left: activeDay === 1 ? "18%" : activeDay === 3 ? "82%" : "50%",
        }}
        transition={{ type: "spring", stiffness: 58, damping: 18, mass: 1.2 }}
        style={{
          transformOrigin: "50% 0%",
          clipPath: "polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)",
          background:
            "linear-gradient(180deg, rgba(255,242,196,0.34) 0%, rgba(242,201,114,0.14) 48%, transparent 92%)",
        }}
        className="pointer-events-none absolute -top-6 z-[2] hidden h-[92%] w-[520px] -translate-x-1/2 blur-xl md:block"
      />
      {/* Secondary gentle ambient truss beam */}
      <div
        aria-hidden="true"
        style={{
          transformOrigin: "50% 0%",
          clipPath: "polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)",
          background:
            "linear-gradient(180deg, rgba(233,201,148,0.18) 0%, rgba(214,163,75,0.05) 60%, transparent 100%)",
        }}
        className="pointer-events-none absolute -top-8 left-1/2 z-[1] hidden h-[85%] w-[640px] -translate-x-1/2 animate-truss-beam blur-2xl md:block"
      />

      {/* Ornate antique-gold Art Deco corner brackets */}
      <div className="pointer-events-none absolute left-5 top-8 h-12 w-12 border-l-2 border-t-2 border-gold/45 sm:left-10 sm:top-10 sm:h-16 sm:w-16" aria-hidden="true" />
      <div className="pointer-events-none absolute right-5 top-8 h-12 w-12 border-r-2 border-t-2 border-gold/45 sm:right-10 sm:top-10 sm:h-16 sm:w-16" aria-hidden="true" />

      {/* Subtle architectural curtain side-beams */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-gold/40 via-gold/10 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-gold/40 via-gold/10 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.32em] text-gold uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold-bright" />
            Now Playing · Abhisarga 2027
          </p>

          <h2 className="mt-3 font-display text-5xl tracking-wide gold-text-gradient drop-shadow-[0_6px_26px_rgba(0,0,0,0.75)] sm:text-6xl md:text-7xl">
            PRO SHOWS
          </h2>

          <p className="mt-4 text-xs font-bold tracking-[0.26em] text-champagne uppercase sm:text-sm">
            Three Days. Three Headliners. One Unforgettable Experience.
          </p>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-base text-cream/75">
            Click any headliner poster to view full artist details, schedule, and official social media handles.
          </p>
        </motion.div>

        {/* Vintage Film-Ticket Day Selector */}
        <div className="mt-10 flex justify-center">
          <div
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-sm border border-gold/40 bg-[#1a0d0f]/90 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
            role="tablist"
            aria-label="Select Pro Show day"
          >
            {PRO_SHOWS.map((show) => {
              const active = activeDay === show.day;
              return (
                <button
                  key={show.day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectDay(show.day)}
                  className={`relative shrink-0 px-4 py-2 text-[10px] font-bold tracking-[0.2em] uppercase transition sm:px-6 sm:text-[11px] ${
                    active ? "text-charcoal" : "text-champagne/80 hover:text-cream"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pro-show-active-day"
                      className="absolute inset-0 rounded-[2px] bg-gradient-to-r from-gold via-gold-bright to-gold shadow-[0_0_18px_rgba(242,201,114,0.45)]"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {show.dayLabel} — {show.dateShort}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Three Cinematic Headliner Posters */}
        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2 md:grid md:grid-cols-3 md:items-end md:gap-7 md:overflow-visible md:pb-0 lg:gap-8">
          {PRO_SHOWS.map((show, idx) => (
            <ProShowPoster
              key={show.day}
              show={show}
              index={idx}
              isActive={activeDay === show.day}
              onActivate={() => setActiveDay(show.day)}
              onOpenDetails={() => {
                setActiveDay(show.day);
                setModalDay(show.day);
              }}
              cardRef={(el) => {
                cardRefs.current[show.day] = el;
              }}
            />
          ))}
        </div>

        <p className="mt-8 text-center font-hand text-xl text-champagne/70">
          Tap any poster to open the full backstage pass &amp; socials!
        </p>
      </div>

      {/* Smooth warm gradient transition into Featured Photos */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-16"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,10,10,0) 0%, rgba(63,6,18,0.85) 100%)",
        }}
      />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/65 to-transparent" />

      {/* === BACKSTAGE PASS DETAIL MODAL === */}
      <AnimatePresence>
        {modalShow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalDay(null)}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${modalShow.dayLabel} ${modalShow.artistName} details`}
          >
            {/* Prev Day */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevShow();
              }}
              aria-label="Previous Pro Show"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-[#1a0d0f]/90 text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal md:mr-4 md:inline-flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={modalShow.day}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border-2 border-gold/65 bg-gradient-to-b from-[#1f0b10] via-[#15090b] to-[#0f0809] text-cream shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setModalDay(null)}
                aria-label="Close Pro Show details"
                className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-black/75 text-gold-bright transition hover:scale-105 hover:bg-gold hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid md:grid-cols-12">
                {/* Left Full Artist Photo */}
                <div className="relative min-h-[260px] overflow-hidden md:col-span-5 md:min-h-[420px]">
                  <Image
                    src={modalShow.image}
                    alt={`${modalShow.dayLabel} — ${modalShow.artistName}`}
                    fill
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(20,6,9,0.88) 100%)",
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-sm bg-gold px-2.5 py-1 text-[10px] font-black tracking-[0.22em] text-charcoal uppercase">
                      {modalShow.dayLabel} · {modalShow.dateShort}
                    </span>
                    <p className="mt-2 font-hand text-2xl text-gold-bright">
                      {modalShow.accentLabel}
                    </p>
                  </div>
                </div>

                {/* Right Artist Info, Bio & Social Media Handles */}
                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                      <Music2 className="h-3.5 w-3.5" />
                      {modalShow.category}
                    </span>

                    <h3 className="mt-2 font-serif text-3xl font-extrabold leading-tight text-cream sm:text-4xl">
                      {modalShow.artistName}
                    </h3>

                    {modalShow.bandName && (
                      <p className="mt-1 text-xs font-bold tracking-[0.2em] text-champagne uppercase">
                        {modalShow.bandName}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-cream/85">
                      {modalShow.description}
                    </p>

                    {/* Schedule & Venue */}
                    <div className="mt-5 grid grid-cols-1 gap-2.5 border-y border-gold/20 py-4 text-xs text-champagne sm:grid-cols-2">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-gold" />
                        {modalShow.date}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        {modalShow.showTime}
                      </span>
                      <span className="inline-flex items-center gap-2 sm:col-span-2">
                        <MapPin className="h-3.5 w-3.5 text-gold" />
                        {modalShow.venue}
                      </span>
                    </div>

                    {/* Show Highlights */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {modalShow.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-sm border border-gold/30 bg-burgundy/40 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-champagne uppercase"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Media Handles */}
                  <div className="mt-6 pt-4">
                    <p className="mb-2.5 text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                      Official Socials
                    </p>
                    {modalShow.socials && Object.keys(modalShow.socials).length > 0 ? (
                      <div className="flex flex-wrap gap-2.5">
                        {modalShow.socials.instagram && (
                          <a
                            href={modalShow.socials.instagram.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-burgundy/60 px-4 py-1.5 text-xs font-semibold text-champagne transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
                          >
                            <Instagram className="h-3.5 w-3.5" />
                            <span>{modalShow.socials.instagram.handle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {modalShow.socials.youtube && (
                          <a
                            href={modalShow.socials.youtube.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-burgundy/60 px-4 py-1.5 text-xs font-semibold text-champagne transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
                          >
                            <Youtube className="h-3.5 w-3.5" />
                            <span>{modalShow.socials.youtube.handle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {modalShow.socials.x && (
                          <a
                            href={modalShow.socials.x.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-burgundy/60 px-4 py-1.5 text-xs font-semibold text-champagne transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
                          >
                            <Twitter className="h-3.5 w-3.5" />
                            <span>{modalShow.socials.x.handle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="rounded-sm border border-dashed border-gold/30 bg-black/35 px-3.5 py-2.5 text-xs text-champagne/75">
                        Verified Instagram, YouTube &amp; social handles will appear here upon official artist reveal.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Next Day */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextShow();
              }}
              aria-label="Next Pro Show"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-[#1a0d0f]/90 text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal md:ml-4 md:inline-flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProShowPoster({
  show,
  index,
  isActive,
  onActivate,
  onOpenDetails,
  cardRef,
}: {
  show: ProShow;
  index: number;
  isActive: boolean;
  onActivate: () => void;
  onOpenDetails: () => void;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hovered: true,
    });
  };

  const isCenter = show.day === 2;

  return (
    <motion.article
      ref={cardRef}
      data-cinema-lens
      role="button"
      tabIndex={0}
      onMouseEnter={onActivate}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, hovered: false }))}
      onClick={onOpenDetails}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenDetails();
        }
      }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.72, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: isCenter ? -22 : -10, scale: 1.02, transition: { type: "spring", stiffness: 260, damping: 22 } }}
      className={`group relative w-[84vw] max-w-[380px] shrink-0 cursor-pointer snap-center overflow-hidden rounded-sm border-2 bg-[#140a0b] text-left transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-gold-bright md:w-auto md:max-w-none ${
        isActive
          ? "border-gold-bright opacity-100 shadow-[0_32px_78px_rgba(0,0,0,0.84),0_0_38px_rgba(214,163,75,0.34)]"
          : "border-gold/30 opacity-80 shadow-[0_18px_45px_rgba(0,0,0,0.62)] hover:border-gold/80 hover:opacity-100"
      } ${isCenter ? "md:-translate-y-4" : ""}`}
    >
      {/* Top 35mm film-edge strip */}
      <div className="flex items-center justify-between border-b border-gold/25 bg-[#1b090c] px-4 py-2 text-[10px] font-bold tracking-[0.24em] uppercase">
        <span className="text-gold-bright">{show.dayLabel}</span>
        <span className="text-cream/65">{show.date}</span>
      </div>

      {/* Full-Bleed Artist Photography */}
      <div
        className={`relative w-full overflow-hidden ${
          isCenter ? "aspect-[3/4.2]" : "aspect-[3/4]"
        }`}
      >
        <Image
          src={show.image}
          alt={`${show.dayLabel} — ${show.artistName}`}
          fill
          sizes="(max-width: 768px) 84vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Cursor-following golden stage spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(242,201,114,0.26), transparent 70%)`,
          }}
        />

        {/* Rich cinematic scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,8,9,0.28) 0%, rgba(16,8,9,0.12) 34%, rgba(20,6,9,0.78) 72%, rgba(12,5,6,0.97) 100%)",
          }}
        />

        {/* Top badges */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-gold/55 bg-burgundy/85 px-2.5 py-1 text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase backdrop-blur-sm">
            <Music2 className="h-3 w-3" />
            {show.category}
          </span>
          <span className="rounded-sm bg-black/70 px-2.5 py-1 text-[9px] font-semibold tracking-[0.18em] text-champagne uppercase backdrop-blur-sm">
            {show.isPlaceholder ? "TBA" : show.accentLabel}
          </span>
        </div>

        {/* Bottom Editorial Artist Info */}
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
          <p className="font-hand text-xl leading-none text-gold-bright sm:text-2xl">
            {show.accentLabel}
          </p>

          <h3 className="mt-1.5 font-serif text-3xl font-extrabold leading-[1.06] tracking-tight text-cream sm:text-[34px]">
            {show.artistName}
          </h3>

          {show.bandName && (
            <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-champagne/90 uppercase">
              {show.bandName}
            </p>
          )}

          <p className="mt-3 text-xs leading-relaxed text-cream/75">
            {show.tagline}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-gold-bright uppercase transition group-hover:gap-2.5">
            <span>View Details &amp; Socials</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>

      {/* Golden bottom accent line */}
      <div
        className={`h-1 w-full bg-gradient-to-r from-burgundy via-gold-bright to-burgundy transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-35 group-hover:opacity-90"
        }`}
      />
    </motion.article>
  );
}
