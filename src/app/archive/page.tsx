"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Disc3, Film, Mic, Trophy } from "lucide-react";
import { ARCHIVE_EDITIONS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";
import { FeaturedPhotosWall } from "@/components/home/FeaturedPhotosWall";

const MEDIA_CATS = [
  "All",
  "Performances",
  "Hackathons",
  "Technical events",
  "Non-technical events",
  "Guest talks",
  "Campus life",
  "Behind the scenes",
];

export default function ArchivePage() {
  const [selectedYear, setSelectedYear] = useState("2026");
  const [cat, setCat] = useState("All");
  const [timeShift, setTimeShift] = useState<{ from: string; to: string } | null>(null);
  const [reelSpinCount, setReelSpinCount] = useState(0);

  const handleYearSwitch = (targetYear: string) => {
    if (targetYear === selectedYear || timeShift) return;
    setTimeShift({ from: selectedYear, to: targetYear });
    setReelSpinCount((c) => c + 1);
    window.setTimeout(() => {
      setSelectedYear(targetYear);
      setCat("All");
    }, 300);
    window.setTimeout(() => {
      setTimeShift(null);
    }, 760);
  };

  const edition =
    ARCHIVE_EDITIONS.find((e) => e.year === selectedYear) ?? ARCHIVE_EDITIONS[0];
  const isOlderEdition = selectedYear !== "2026";
  const media =
    cat === "All"
      ? edition.media
      : edition.media.filter((m) => m.category === cat);

  return (
    <div
      className={`relative min-h-screen overflow-hidden pt-28 pb-24 text-cream transition-colors duration-700 ${
        isOlderEdition ? "bg-[#1a1109]" : "bg-cinema-dark"
      }`}
    >
      {/* Dynamic Edition World-Shift Filter & Sepia Vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[2] transition-opacity duration-700"
        style={{
          opacity: isOlderEdition ? 0.85 : 0,
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(168,112,44,0.18) 0%, rgba(74,40,12,0.34) 68%, rgba(20,10,4,0.75) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Floating Archival Cinema Objects in outer depth planes */}
      <div
        className="pointer-events-none fixed left-6 top-[40%] z-[1] hidden -rotate-12 rounded-sm border border-gold/30 bg-[#1c110d]/80 px-3 py-2 font-mono text-[8px] font-bold tracking-[0.24em] text-gold/65 shadow-xl lg:block"
        aria-hidden="true"
      >
        CANISTER {selectedYear} • 35MM
      </div>
      <div
        className="pointer-events-none fixed right-6 top-[56%] z-[1] hidden rotate-12 rounded-sm border border-dashed border-gold/30 bg-[#4b0714]/55 px-3 py-2 font-mono text-[8px] font-bold tracking-[0.22em] text-champagne/70 shadow-xl lg:block"
        aria-hidden="true"
      >
        {isOlderEdition ? "KODACHROME ARCHIVE" : "PREMIERE PRINT"}
      </div>
      {/* Subtle fiery amber-gold cinema reel backdrop for the archive vault */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[420px] overflow-hidden" aria-hidden="true">
        <Image
          src="/assets/cinema-reel-bg.jpg"
          alt=""
          fill
          className={`object-cover object-center mix-blend-screen transition-all duration-700 ${
            isOlderEdition ? "opacity-34 sepia-[0.7]" : "opacity-22"
          }`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isOlderEdition
              ? "from-[#1a1109]/55 via-[#1a1109]/72 to-[#1a1109]"
              : "from-[#140f0d]/55 via-[#140f0d]/70 to-[#140f0d]"
          }`}
        />
      </div>
      {/* === TIME-MACHINE FILM REEL SHUTTER TRANSITION === */}
      <AnimatePresence>
        {timeShift && (
          <motion.div
            key="archive-time-machine"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.74, times: [0, 0.22, 0.72, 1] }}
            className="pointer-events-none fixed inset-0 z-[195] flex flex-col items-center justify-center bg-[#0d0807]/95 backdrop-blur-sm"
            aria-hidden="true"
          >
            <motion.div
              animate={{ rotate: 720 }}
              transition={{ duration: 0.72, ease: [0.65, 0, 0.35, 1] }}
              className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-bright/70 bg-burgundy/40 shadow-[0_0_50px_rgba(242,201,114,0.45)]"
            >
              <Disc3 className="h-14 w-14 text-gold-bright" />
            </motion.div>
            <p className="font-mono text-[10px] font-bold tracking-[0.34em] text-champagne uppercase">
              Rewinding Film Vault • {timeShift.from} → {timeShift.to}
            </p>
            <motion.p
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: [0.85, 1.08, 1], opacity: 1 }}
              className="mt-2 font-display text-5xl tracking-widest gold-text-gradient sm:text-6xl"
            >
              REEL ’{timeShift.to.slice(-2)}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <MarqueeHeading
            title="THE FILM ARCHIVE"
            subtitle="Time-Machine Editions Vault"
          />
        </div>

        {/* Mechanical Film-Reel Edition Switcher */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <motion.span
            animate={{ rotate: reelSpinCount * 360 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-gold/55 bg-[#1b0b0e] text-gold-bright sm:inline-flex"
            aria-hidden="true"
          >
            <Disc3 className="h-5 w-5" />
          </motion.span>
          <div className="inline-flex rounded-sm border border-gold/45 bg-[#1b0b0e] p-1 shadow-xl">
            {ARCHIVE_EDITIONS.map((ed) => (
              <button
                key={ed.year}
                type="button"
                onClick={() => handleYearSwitch(ed.year)}
                className={`relative px-6 py-2.5 text-xs font-bold tracking-[0.22em] uppercase transition ${
                  selectedYear === ed.year
                    ? "bg-gold text-charcoal shadow-[0_0_16px_rgba(242,201,114,0.45)]"
                    : "text-champagne hover:text-cream"
                }`}
              >
                {ed.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Edition Summary Banner */}
        <div className="rounded-sm border-2 border-gold/40 bg-burgundy-textured p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.25em] text-gold-bright uppercase">
                <Film className="h-3.5 w-3.5" /> {edition.dates}
              </p>
              <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
                {edition.title}
              </h2>
              <p className="mt-3 font-serif text-sm leading-relaxed text-cream/80 sm:text-base">
                {edition.summary}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0">
              {edition.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-sm border border-gold/35 bg-charcoal/50 px-4 py-3 text-center"
                >
                  <div className="font-display text-lg text-gold-bright">{s.value}</div>
                  <div className="text-[9px] tracking-widest text-cream/70 uppercase">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Guest Talks & Hackathons (for Abhisarga '26) */}
        {edition.guestTalks && (
          <section className="mt-14">
            <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-gold-bright">
              <Mic className="h-5 w-5" /> Distinguished Guest Talks (’26)
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {edition.guestTalks.map((g) => (
                <div
                  key={g.name}
                  className="rounded-sm border border-gold/30 bg-[#1a1112] p-4"
                >
                  <p className="font-serif text-base font-bold text-cream">{g.name}</p>
                  <p className="mt-1 text-xs text-champagne/75">{g.role}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {edition.hackathons && (
          <section className="mt-12">
            <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-gold-bright">
              <Trophy className="h-5 w-5" /> Flagship Hackathons (’26)
            </h3>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {edition.hackathons.map((h) => (
                <div
                  key={h.name}
                  className="rounded-sm border border-gold/35 bg-[#1b1213] p-5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-xl font-bold text-cream">{h.name}</h4>
                    <span className="font-display text-sm text-gold-bright">{h.prize}</span>
                  </div>
                  <p className="mt-1 text-[10px] font-bold tracking-widest text-teal-phoenix uppercase">
                    {h.participants}
                  </p>
                  <p className="mt-2 text-xs text-cream/75">{h.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Media Category Filter */}
        <div className="mt-14 flex flex-wrap gap-2">
          {MEDIA_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full border px-3.5 py-1 text-[10px] font-bold tracking-wider uppercase transition ${
                cat === c
                  ? "border-gold-bright bg-gold text-charcoal"
                  : "border-gold/30 text-champagne hover:border-gold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Film Vault Masonry Grid with Photograph-Development Reveal */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {media.length === 0 ? (
            <p className="col-span-full py-12 text-center font-serif text-cream/60">
              No archived reels in this category yet.
            </p>
          ) : (
            media.map((m, idx) => (
              <motion.figure
                key={`${selectedYear}-${m.id}`}
                layout
                data-cinema-lens
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.52, delay: (idx % 6) * 0.06 }}
                className="group overflow-hidden rounded-sm border-2 border-gold/35 bg-[#140d0c] p-2.5 shadow-[0_18px_38px_rgba(0,0,0,0.55)] transition hover:border-gold-bright hover:shadow-[0_26px_54px_rgba(0,0,0,0.75)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={m.src}
                    alt={m.caption}
                    fill
                    className="photo-develop object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2 top-2 rounded-[2px] bg-black/75 px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-widest text-gold-bright/90">
                    {String(idx + 1).padStart(2, "0")}A
                  </span>
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between px-1">
                  <span className="font-hand text-xl text-champagne">{m.caption}</span>
                  <span className="text-[9px] font-bold tracking-widest text-gold uppercase">
                    {m.category}
                  </span>
                </figcaption>
              </motion.figure>
            ))
          )}
        </div>
      </div>

      {/* Interactive Vintage Director's Darkroom Photo Wall */}
      <div className="mt-20">
        <FeaturedPhotosWall />
      </div>
    </div>
  );
}
