"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Mic,
  Pause,
  Play,
  Trophy,
  X,
} from "lucide-react";
import { ARCHIVE_EDITIONS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";
import { FeaturedPhotosWall } from "@/components/home/FeaturedPhotosWall";
import { usePrefersReducedMotion } from "@/hooks/useCinemaMotion";

/**
 * THE FILM ARCHIVE — Criterion Collection Screening Room & Edition Vault
 * - Smooth `layoutId` Edition Switcher ('26 / '25)
 * - Interactive Widescreen Screening Room with live auto-play reel toggle & thumbnail strip
 * - Magazine-style Edition Manifesto & hairline KPI bar
 * - Vintage Playbill cards for Distinguished Guest Talks
 * - Scalloped Ticket-Stub cards for Flagship Hackathons
 * - Asymmetric editorial Moments Gallery with hover-caption reveal & crisp Lightbox
 */
export default function ArchivePage() {
  const reduced = usePrefersReducedMotion();
  const [selectedYear, setSelectedYear] = useState("2026");
  const [reelIdx, setReelIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [cat, setCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const edition =
    ARCHIVE_EDITIONS.find((e) => e.year === selectedYear) ?? ARCHIVE_EDITIONS[0];

  const reelItems = edition.media;
  const activeReel = reelItems[reelIdx % Math.max(1, reelItems.length)] ?? reelItems[0];

  // Auto-advance the Screening Room reel gently (paused on reduced motion or lightbox open)
  useEffect(() => {
    if (!autoPlay || reduced || lightboxIdx !== null || reelItems.length <= 1) return;
    const id = window.setInterval(() => {
      setReelIdx((i) => (i + 1) % reelItems.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [autoPlay, reduced, lightboxIdx, reelItems.length]);

  const availableCats = useMemo(() => {
    const unique = Array.from(new Set(edition.media.map((m) => m.category)));
    return ["All", ...unique];
  }, [edition.media]);

  const media = useMemo(
    () =>
      cat === "All"
        ? edition.media
        : edition.media.filter((m) => m.category === cat),
    [edition.media, cat]
  );

  const activePhoto = lightboxIdx !== null ? media[lightboxIdx] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const goPrevLightbox = useCallback(() => {
    if (media.length === 0) return;
    setLightboxIdx((i) => (i === null ? null : (i - 1 + media.length) % media.length));
  }, [media.length]);
  const goNextLightbox = useCallback(() => {
    if (media.length === 0) return;
    setLightboxIdx((i) => (i === null ? null : (i + 1) % media.length));
  }, [media.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrevLightbox();
      if (e.key === "ArrowRight") goNextLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, closeLightbox, goPrevLightbox, goNextLightbox]);

  const switchEdition = (year: string) => {
    if (year === selectedYear) return;
    setLightboxIdx(null);
    setCat("All");
    setReelIdx(0);
    setSelectedYear(year);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-16 text-cream">
      {/* Unified velvet curtain top backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[520px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-26"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/50 via-[#140f0d]/74 to-[#140f0d]" />
      </div>

      {/* Warm cinema projector key light */}
      <div
        className="pointer-events-none absolute left-1/2 top-14 z-0 h-[480px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(242,201,114,0.16) 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* === 1. HEADER & EDITION SWITCHER === */}
        <header className="text-center">
          <div className="flex justify-center">
            <MarqueeHeading
              title="THE FILM ARCHIVE"
              subtitle="Screening Room & Retrospective Vault"
            />
          </div>

          <p className="mx-auto mt-4 max-w-xl font-serif text-sm leading-relaxed text-cream/75 sm:text-base">
            Step inside the screening room to revisit the stages, talks, hackathons,
            and crowd moments that shaped previous editions of Abhisarga.
          </p>

          <div className="mt-8 flex justify-center">
            <div
              role="tablist"
              aria-label="Select archive edition"
              className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-black/45 p-1.5 backdrop-blur-sm"
            >
              {ARCHIVE_EDITIONS.map((ed) => {
                const active = selectedYear === ed.year;
                return (
                  <button
                    key={ed.year}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchEdition(ed.year)}
                    className={`relative cursor-pointer rounded-full px-6 py-2 font-mono text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                      active ? "text-charcoal" : "text-champagne/80 hover:text-cream"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="archive-active-edition"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-gold via-gold-bright to-gold shadow-[0_0_18px_rgba(242,201,114,0.35)]"
                      />
                    )}
                    <span className="relative z-10">{ed.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={edition.year}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12"
          >
            {/* === 2. INTERACTIVE WIDESCREEN SCREENING ROOM === */}
            {activeReel && (
              <section
                aria-label={`${edition.title} screening room`}
                className="overflow-hidden rounded-sm border border-gold/40 bg-[#120b0a] shadow-[0_32px_84px_rgba(0,0,0,0.68)]"
              >
                {/* Top matte projector status bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 bg-[#1a0c0f] px-5 py-3">
                  <div className="flex items-center gap-2.5 font-mono text-[10px] font-bold tracking-[0.24em] text-gold-bright uppercase">
                    <span className="h-2 w-2 rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]" />
                    <span>Now Screening · {edition.title}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-champagne/80 uppercase">
                    <span>
                      FRM {String((reelIdx % reelItems.length) + 1).padStart(2, "0")}A /{" "}
                      {String(reelItems.length).padStart(2, "0")}A
                    </span>
                    {reelItems.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setAutoPlay((v) => !v)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-gold/35 bg-black/35 px-3 py-1 text-[9px] font-bold tracking-[0.18em] text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
                        aria-label={autoPlay ? "Pause reel slideshow" : "Play reel slideshow"}
                      >
                        {autoPlay ? (
                          <>
                            <Pause className="h-2.5 w-2.5" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-2.5 w-2.5" /> Play
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Widescreen Projection Viewport */}
                <div className="relative aspect-[16/8.2] w-full overflow-hidden bg-black sm:aspect-[21/9]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReel.id}
                      initial={{ opacity: 0, scale: reduced ? 1 : 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeReel.src}
                        alt={activeReel.caption}
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 1152px"
                        className={`object-cover object-center ${
                          !reduced && autoPlay ? "transition-transform duration-[4500ms] ease-out scale-105" : ""
                        }`}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Soft bottom vignette for caption legibility */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(12,6,7,0.18) 0%, transparent 45%, rgba(12,6,7,0.88) 100%)",
                    }}
                  />

                  {/* Subtle corner viewfinder framing marks */}
                  <span className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-gold/60" aria-hidden="true" />
                  <span className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-gold/60" aria-hidden="true" />

                  {/* Prev / Next projection controls */}
                  {reelItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setReelIdx((i) => (i - 1 + reelItems.length) % reelItems.length)
                        }
                        aria-label="Previous reel frame"
                        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-black/55 text-gold-bright backdrop-blur-sm transition hover:scale-105 hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:left-5"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setReelIdx((i) => (i + 1) % reelItems.length)}
                        aria-label="Next reel frame"
                        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold/45 bg-black/55 text-gold-bright backdrop-blur-sm transition hover:scale-105 hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:right-5"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  {/* Active Frame Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-6">
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold-bright uppercase">
                        {activeReel.category}
                      </p>
                      <h2 className="mt-1 font-serif text-xl font-bold text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-3xl">
                        {activeReel.caption}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const idxInMedia = media.findIndex((m) => m.id === activeReel.id);
                        if (idxInMedia >= 0) {
                          setLightboxIdx(idxInMedia);
                        } else {
                          setCat("All");
                          setLightboxIdx(reelIdx % reelItems.length);
                        }
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/55 bg-black/55 px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-cream uppercase backdrop-blur-sm transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
                    >
                      <Maximize2 className="h-3 w-3" />
                      Inspect
                    </button>
                  </div>
                </div>

                {/* Interactive Thumbnail Filmstrip Selector */}
                <div className="border-t border-gold/20 bg-[#0d0808] p-3 sm:p-4">
                  <div className="flex gap-2.5 overflow-x-auto pb-1">
                    {reelItems.map((item, idx) => {
                      const active = idx === reelIdx % reelItems.length;
                      return (
                        <button
                          key={`thumb-${item.id}`}
                          type="button"
                          onClick={() => {
                            setReelIdx(idx);
                            setAutoPlay(false);
                          }}
                          className={`group relative h-16 w-28 shrink-0 cursor-pointer overflow-hidden rounded-[2px] border-2 transition sm:h-[72px] sm:w-32 ${
                            active
                              ? "border-gold-bright shadow-[0_0_16px_rgba(242,201,114,0.4)]"
                              : "border-transparent opacity-55 hover:border-gold/50 hover:opacity-100"
                          }`}
                          aria-label={`Screen ${item.caption}`}
                        >
                          <Image
                            src={item.src}
                            alt={item.caption}
                            fill
                            sizes="130px"
                            className="object-cover"
                          />
                          <span className="absolute bottom-1 right-1 rounded-[2px] bg-black/70 px-1 py-0.5 font-mono text-[8px] font-bold text-gold-bright">
                            0{idx + 1}A
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* === 3. EDITORIAL EDITION MANIFESTO & STATS === */}
            <section className="mt-16 grid gap-8 rounded-sm border border-gold/30 bg-burgundy-textured p-7 shadow-[0_22px_54px_rgba(0,0,0,0.48)] sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.26em] text-gold-bright uppercase">
                  <Film className="h-3.5 w-3.5" />
                  {edition.dates}
                </p>
                <h2 className="mt-2 font-display text-3xl tracking-wide text-cream sm:text-4xl">
                  {edition.title}
                </h2>
                <p className="mt-4 font-serif text-sm leading-relaxed text-cream/85 sm:text-base">
                  {edition.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-gold/25 bg-gold/20 lg:col-span-5">
                {edition.stats.map((s) => (
                  <div key={s.label} className="bg-[#180a0d] px-4 py-5 text-center">
                    <div className="font-display text-xl tracking-wide text-gold-bright sm:text-2xl">
                      {s.value}
                    </div>
                    <div className="mt-1 font-mono text-[9px] font-semibold tracking-[0.2em] text-cream/65 uppercase">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* === 4. DISTINGUISHED GUEST TALKS — VINTAGE PLAYBILL CARDS === */}
            {edition.guestTalks && (
              <section className="mt-20">
                <div className="mb-8 flex items-end justify-between gap-4 border-b border-gold/20 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
                      On Stage · Keynote Series
                    </p>
                    <h3 className="mt-1 flex items-center gap-2.5 font-serif text-2xl font-bold text-cream sm:text-3xl">
                      <Mic className="h-5 w-5 text-gold" />
                      Distinguished Guest Talks
                    </h3>
                  </div>
                  <span className="hidden font-mono text-[10px] font-bold tracking-[0.24em] text-gold/70 uppercase sm:inline">
                    Edition ’{edition.year.slice(-2)}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {edition.guestTalks.map((g, idx) => (
                    <article
                      key={g.name}
                      className="group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-sm border border-gold/25 bg-gradient-to-b from-[#201013] to-[#130b0c] p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_18px_38px_rgba(0,0,0,0.55)]"
                    >
                      {/* Oversized subtle playbill watermark numeral */}
                      <span
                        className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl text-gold/[0.06] transition duration-300 group-hover:text-gold/[0.14]"
                        aria-hidden="true"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {/* Moving light sweep on hover */}
                      <div
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-bright/12 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                        aria-hidden="true"
                      />

                      <span className="relative z-10 font-mono text-[9px] font-bold tracking-[0.24em] text-gold uppercase">
                        Speaker {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="relative z-10 mt-6">
                        <p className="font-serif text-base font-bold leading-snug text-cream transition group-hover:text-gold-bright">
                          {g.name}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-champagne/75">
                          {g.role}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* === 5. FLAGSHIP HACKATHONS — SCALLOPED TICKET STUB CARDS === */}
            {edition.hackathons && (
              <section className="mt-20">
                <div className="mb-8 flex items-end justify-between gap-4 border-b border-gold/20 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
                      Innovation Arenas
                    </p>
                    <h3 className="mt-1 flex items-center gap-2.5 font-serif text-2xl font-bold text-cream sm:text-3xl">
                      <Trophy className="h-5 w-5 text-gold" />
                      Flagship Hackathons
                    </h3>
                  </div>
                  <span className="hidden font-mono text-[10px] font-bold tracking-[0.24em] text-gold/70 uppercase sm:inline">
                    {edition.hackathons.length} Flagships
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {edition.hackathons.map((h) => (
                    <article
                      key={h.name}
                      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-gold/35 bg-gradient-to-br from-[#270c13] via-[#190b0e] to-[#12090a] shadow-[0_20px_48px_rgba(0,0,0,0.48)] transition duration-300 hover:-translate-y-1 hover:border-gold-bright"
                    >
                      {/* Scalloped side ticket notches */}
                      <span className="pointer-events-none absolute -left-2.5 top-[58%] h-5 w-5 rounded-full bg-[#140f0d]" aria-hidden="true" />
                      <span className="pointer-events-none absolute -right-2.5 top-[58%] h-5 w-5 rounded-full bg-[#140f0d]" aria-hidden="true" />

                      <div className="p-6">
                        <p className="font-mono text-[9px] font-bold tracking-[0.24em] text-gold uppercase">
                          {h.participants}
                        </p>
                        <h4 className="mt-2 font-serif text-2xl font-bold text-cream transition group-hover:text-gold-bright">
                          {h.name}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-cream/75">
                          {h.description}
                        </p>
                      </div>

                      {/* Perforated Prize Stub Footer */}
                      <div className="flex items-center justify-between border-t border-dashed border-gold/35 bg-black/30 px-6 py-4">
                        <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-champagne/75 uppercase">
                          Prize Pool
                        </span>
                        <span className="font-display text-lg text-gold-bright">
                          {h.prize}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* === 6. ASYMMETRIC EDITORIAL CONTACT-SHEET GALLERY === */}
            <section className="mt-20">
              <div className="mb-8 flex flex-col justify-between gap-4 border-b border-gold/20 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
                    Contact Sheet
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-cream sm:text-3xl">
                    Moments Gallery
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {availableCats.map((c) => {
                    const active = cat === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setLightboxIdx(null);
                          setCat(c);
                        }}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.16em] uppercase transition ${
                          active
                            ? "border-gold-bright bg-gold text-charcoal"
                            : "border-gold/30 bg-black/30 text-champagne/80 hover:border-gold hover:text-cream"
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-12">
                {media.map((m, idx) => {
                  const isWide = media.length > 2 && (idx % 4 === 0 || idx % 4 === 3);
                  const span =
                    media.length === 1
                      ? "md:col-span-12"
                      : media.length === 2
                      ? "md:col-span-6"
                      : isWide
                      ? "md:col-span-7"
                      : "md:col-span-5";
                  return (
                    <motion.button
                      key={`${selectedYear}-${m.id}`}
                      type="button"
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.42, delay: (idx % 4) * 0.05 }}
                      onClick={() => setLightboxIdx(idx)}
                      className={`${span} group relative h-[280px] cursor-pointer overflow-hidden rounded-sm border border-gold/30 bg-black text-left shadow-[0_20px_48px_rgba(0,0,0,0.55)] transition duration-300 hover:border-gold-bright sm:h-[310px]`}
                    >
                      <Image
                        src={m.src}
                        alt={m.caption}
                        fill
                        sizes="(max-width: 768px) 100vw, 60vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(12,6,7,0.22) 0%, transparent 40%, rgba(12,6,7,0.9) 100%)",
                        }}
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-[2px] bg-black/65 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-gold-bright backdrop-blur-sm">
                        FRM {String(idx + 1).padStart(2, "0")}A
                      </span>
                      <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-black/55 text-gold-bright opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <p className="font-mono text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase">
                          {m.category}
                        </p>
                        <p className="mt-1 font-serif text-xl font-bold leading-snug text-cream transition group-hover:text-gold-bright">
                          {m.caption}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Perforated 35mm transition strip into the Darkroom Polaroid Wall */}
      <div className="mt-24 flex h-7 items-center gap-6 overflow-hidden border-y border-gold/30 bg-[#0d0a09] px-3" aria-hidden="true">
        {Array.from({ length: 48 }).map((_, i) => (
          <span
            key={i}
            className="h-3.5 w-6 shrink-0 rounded-[2px] bg-[#d6a34b]/65"
          />
        ))}
      </div>

      <FeaturedPhotosWall />

      {/* Crisp Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            {media.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrevLightbox();
                }}
                aria-label="Previous archive photo"
                className="mr-4 hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-[#1a0d0f]/90 text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-sm border border-gold/55 bg-[#160d0e] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-black/75 text-gold-bright transition hover:bg-gold hover:text-charcoal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p className="font-serif text-lg font-bold text-cream">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                    {edition.title} · {activePhoto.category}
                  </p>
                </div>
                <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-champagne/70">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(media.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>

            {media.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNextLightbox();
                }}
                aria-label="Next archive photo"
                className="ml-4 hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-[#1a0d0f]/90 text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
