"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Music2, Sparkles } from "lucide-react";
import { PRO_SHOWS, type ProShow } from "@/data/proShows";

export function FeaturedEventsSection() {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(2);
  const cardRefs = useRef<Record<number, HTMLElement | null>>({});

  const selectDay = (day: 1 | 2 | 3) => {
    setActiveDay(day);
    const el = cardRefs.current[day];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  return (
    <section
      id="pro-shows"
      className="relative overflow-hidden bg-[#0c0a0a] py-24 text-cream sm:py-28"
    >
      {/* Custom Nano Banana Pro Shows Stage Atmosphere Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/cinematic/proshows/stage-backdrop.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,10,10,0.92) 0%, rgba(12,10,10,0.45) 45%, rgba(12,10,10,0.88) 100%)",
          }}
        />
      </div>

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
            From electrifying live performances to unforgettable nights, discover the
            artists taking over Abhisarga 2027.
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

        {/* Three Cinematic Headliner Posters (Asymmetric Desktop + Snap-Scroll Mobile) */}
        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2 md:grid md:grid-cols-3 md:items-end md:gap-7 md:overflow-visible md:pb-0 lg:gap-8">
          {PRO_SHOWS.map((show, idx) => (
            <ProShowPoster
              key={show.day}
              show={show}
              index={idx}
              isActive={activeDay === show.day}
              onActivate={() => setActiveDay(show.day)}
              cardRef={(el) => {
                cardRefs.current[show.day] = el;
              }}
            />
          ))}
        </div>

        {/* Honest placeholder disclaimer */}
        <p className="mt-8 text-center font-hand text-xl text-champagne/70">
          Official headliner reveals, bands &amp; Instagram handles dropping soon — stay tuned!
        </p>
      </div>

      {/* Smooth warm gradient transition into the burgundy Featured Photos wall */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-16"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,10,10,0) 0%, rgba(63,6,18,0.85) 100%)",
        }}
      />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/65 to-transparent" />
    </section>
  );
}

function ProShowPoster({
  show,
  index,
  isActive,
  onActivate,
  cardRef,
}: {
  show: ProShow;
  index: number;
  isActive: boolean;
  onActivate: () => void;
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

  // Asymmetric editorial height emphasis on Day 02 centerpiece
  const isCenter = show.day === 2;

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={onActivate}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, hovered: false }))}
      onClick={onActivate}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.72, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-[84vw] max-w-[380px] shrink-0 snap-center overflow-hidden rounded-sm border-2 bg-[#140a0b] transition-all duration-500 md:w-auto md:max-w-none ${
        isActive
          ? "border-gold-bright shadow-[0_26px_65px_rgba(0,0,0,0.78),0_0_32px_rgba(214,163,75,0.28)]"
          : "border-gold/35 shadow-[0_18px_45px_rgba(0,0,0,0.62)] hover:border-gold/80"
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

        {/* Rich cinematic scrim for ultra-crisp poster typography */}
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

          {/* Instagram Link — rendered ONLY when real handle & URL are supplied */}
          {show.instagramHandle && show.instagramUrl && (
            <a
              href={show.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-burgundy/65 px-3.5 py-1.5 text-xs font-semibold text-champagne backdrop-blur-sm transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{show.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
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
