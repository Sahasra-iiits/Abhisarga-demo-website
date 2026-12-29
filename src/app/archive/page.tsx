"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Film, Mic, Trophy } from "lucide-react";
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

  const edition =
    ARCHIVE_EDITIONS.find((e) => e.year === selectedYear) ?? ARCHIVE_EDITIONS[0];
  const media =
    cat === "All"
      ? edition.media
      : edition.media.filter((m) => m.category === cat);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle fiery amber-gold cinema reel backdrop for the archive vault */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[420px] overflow-hidden" aria-hidden="true">
        <Image
          src="/assets/cinema-reel-bg.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-22 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/70 to-[#140f0d]" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <MarqueeHeading
            title="THE FILM ARCHIVE"
            subtitle="Previous Editions Vault"
          />
        </div>

        {/* Edition Switcher */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-sm border border-gold/45 bg-[#1b0b0e] p-1">
            {ARCHIVE_EDITIONS.map((ed) => (
              <button
                key={ed.year}
                type="button"
                onClick={() => {
                  setSelectedYear(ed.year);
                  setCat("All");
                }}
                className={`px-6 py-2.5 text-xs font-bold tracking-[0.22em] uppercase transition ${
                  selectedYear === ed.year
                    ? "bg-gold text-charcoal"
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

        {/* Film Vault Masonry Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {media.length === 0 ? (
            <p className="col-span-full py-12 text-center font-serif text-cream/60">
              No archived reels in this category yet.
            </p>
          ) : (
            media.map((m) => (
              <motion.figure
                key={m.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="overflow-hidden rounded-sm border-2 border-gold/35 bg-[#140d0c] p-2.5"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={m.src}
                    alt={m.caption}
                    fill
                    className="object-cover sepia-[0.12] transition duration-500 hover:scale-105 hover:sepia-0"
                  />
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
