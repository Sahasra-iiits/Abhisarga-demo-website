"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Film, Heart, Sparkles, Ticket, X } from "lucide-react";
import { FEATURED_PHOTOS } from "@/data/abhisarga";
import type { PhotoWallItem } from "@/types";

const PHOTO_FILTERS = ["All", "Performances", "Cultural Dance", "Pro Shows", "Campus Life"];

function WoodClip() {
  return (
    <div
      className="absolute -top-3.5 left-1/2 z-20 h-7 w-2.5 -translate-x-1/2 rounded-[2px] border border-[#6e4920] bg-gradient-to-b from-[#d8a768] via-[#b88242] to-[#8a5d29] shadow-[0_3px_6px_rgba(0,0,0,0.55)]"
      aria-hidden="true"
    />
  );
}

function BinderClip() {
  return (
    <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2" aria-hidden="true">
      <div className="mx-auto h-3 w-4 rounded-t-full border-2 border-[#b5b5b5]" />
      <div className="h-3 w-6 rounded-sm bg-gradient-to-b from-[#2f2f2f] to-[#111] shadow-md" />
    </div>
  );
}

export function FeaturedPhotosWall() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [studioLight, setStudioLight] = useState({ x: 50, y: 40 });

  const selected = selectedIdx !== null ? FEATURED_PHOTOS[selectedIdx] : null;

  const goPrev = useCallback(() => {
    setSelectedIdx((i) =>
      i === null ? null : (i - 1 + FEATURED_PHOTOS.length) % FEATURED_PHOTOS.length
    );
  }, []);

  const goNext = useCallback(() => {
    setSelectedIdx((i) =>
      i === null ? null : (i + 1) % FEATURED_PHOTOS.length
    );
  }, []);

  // Keyboard navigation inside the vintage contact-sheet lightbox
  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx, goPrev, goNext]);

  const handleWallMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setStudioLight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const fairyTop = Array.from({ length: 16 });
  const fairyBottom = Array.from({ length: 14 });

  const isHighlighted = (item: PhotoWallItem) =>
    activeFilter === "All" || item.category === activeFilter;

  return (
    <section
      id="featured-photos"
      className="relative overflow-hidden bg-[#3f0612] pb-20 text-cream"
    >
      {/* Refined Burgundy-to-Gold Header Band */}
      <div className="relative z-20 border-b border-gold/35 bg-gradient-to-b from-[#3f0612] via-[#540a1a] to-[#3f0612] pt-14 pb-7 text-center">
        <p className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-champagne/80 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-gold-bright" />
          Gallery · Director’s Darkroom Wall
        </p>
        <h2
          className="font-serif text-4xl font-extrabold italic tracking-wide sm:text-5xl"
          style={{
            color: "#F2C972",
            textShadow: "0 2px 0 #703b0a, 0 0 18px rgba(242, 201, 114, 0.55)",
          }}
        >
          Featured Photos
        </h2>
        <p className="mt-1 font-hand text-xl text-champagne/85">
          Real moments from Abhisarga ’26 • Hover for depth, click to inspect frame
        </p>

        {/* Interactive Spotlight Filter — dims non-matching prints while illuminating matches */}
        <div className="mt-5 flex flex-wrap justify-center gap-2 px-4">
          {PHOTO_FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full border px-4 py-1 text-[10px] font-bold tracking-[0.18em] uppercase transition ${
                  active
                    ? "border-gold-bright bg-gold text-charcoal shadow-[0_0_16px_rgba(242,201,114,0.45)]"
                    : "border-gold/35 bg-[#2a040b]/70 text-champagne/80 hover:border-gold hover:text-cream"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Deep Burgundy Photo Studio Wall with subtle cursor-reactive warm studio lamp */}
      <div
        onMouseMove={handleWallMove}
        className="relative mx-auto max-w-[1380px] px-3 pt-10 sm:px-8 sm:pt-14"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(105,13,28,0.6) 0%, rgba(52,5,14,0.92) 70%, rgba(28,3,8,0.98) 100%)",
        }}
      >
        {/* === THE ANTIQUE GOLDEN WIRE PHOTO GRID === */}
        <div className="relative mx-auto rounded-2xl border-[6px] border-[#d6b276] bg-[#36050e]/70 p-5 shadow-[0_28px_70px_rgba(0,0,0,0.72),inset_0_0_50px_rgba(0,0,0,0.65)] photo-wire-grid sm:p-10">
          {/* Interactive warm overhead studio lamp light */}
          <div
            className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
            style={{
              background: `radial-gradient(460px circle at ${studioLight.x}% ${studioLight.y}%, rgba(242,201,114,0.14), transparent 68%)`,
            }}
            aria-hidden="true"
          />

          {/* Glowing Fairy Lights draped along top wire */}
          <div className="pointer-events-none absolute -top-2 left-3 right-3 z-20 flex items-center justify-between">
            {fairyTop.map((_, i) => (
              <span
                key={`ft-${i}`}
                style={{
                  animationDelay: `${(i % 5) * 0.45}s`,
                  transform: `translateY(${i % 2 === 0 ? 0 : 7}px)`,
                }}
                className="animate-twinkle h-2.5 w-2.5 rounded-full bg-[#fff3c2] shadow-[0_0_10px_4px_rgba(242,193,94,0.95),0_0_22px_rgba(255,175,65,0.75)]"
              />
            ))}
          </div>

          {/* Glowing Fairy Lights draped along bottom wire */}
          <div className="pointer-events-none absolute -bottom-2 left-6 right-6 z-20 flex items-center justify-between">
            {fairyBottom.map((_, i) => (
              <span
                key={`fb-${i}`}
                style={{
                  animationDelay: `${(i % 4) * 0.55}s`,
                  transform: `translateY(${i % 2 === 0 ? -4 : 3}px)`,
                }}
                className="animate-twinkle h-2.5 w-2.5 rounded-full bg-[#fff3c2] shadow-[0_0_10px_4px_rgba(242,193,94,0.9),0_0_20px_rgba(255,175,65,0.7)]"
              />
            ))}
          </div>

          {/* Decorative Studio Props */}
          <div className="pointer-events-none absolute -left-4 top-10 z-20 hidden flex-col items-center rounded-lg border border-gold/50 bg-[#1a1615]/95 p-2.5 shadow-2xl md:flex">
            <Camera className="h-8 w-8 text-champagne" />
            <span className="mt-1 rounded bg-[#e1aa2c] px-1.5 py-0.5 text-[8px] font-black tracking-wider text-charcoal">
              SUPER 8
            </span>
          </div>

          <div className="pointer-events-none absolute -right-4 top-10 z-20 hidden -rotate-12 items-center gap-1.5 rounded-lg border border-gold/50 bg-[#1a1615]/95 p-2.5 shadow-2xl md:flex">
            <Film className="h-7 w-7 text-gold-bright" />
          </div>

          <div className="pointer-events-none absolute -bottom-5 -right-2 z-10 hidden h-8 w-44 -rotate-6 rounded border border-gold/60 bg-[#191211]/95 sprocket-strip-h-dark shadow-xl md:block" />

          {/* === SCRAPBOOK COLLAGE LAYOUT === */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {/* Column 1 */}
            <div className="flex flex-col items-center gap-8 lg:col-span-3">
              <PolaroidCard
                item={FEATURED_PHOTOS[0]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[0])}
                onSelect={() => setSelectedIdx(0)}
              />

              <motion.div
                whileHover={{ scale: 1.06, rotate: 0 }}
                style={{ ["--base-tilt" as string]: "-6deg" }}
                className="animate-sway relative w-40 rounded-[2px] border border-[#c9a35f] bg-[#f2d699] px-4 py-5 text-center shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
              >
                <div className="absolute -top-2.5 left-1/2 h-4 w-10 -translate-x-1/2 bg-[#e8cf97]/80 shadow-sm" />
                <p className="font-hand text-3xl font-bold leading-none text-burgundy">
                  Director’s Cut
                </p>
                <div className="mx-auto mt-2 h-0.5 w-16 bg-burgundy/60" />
              </motion.div>

              <PolaroidCard
                item={FEATURED_PHOTOS[6]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[6])}
                onSelect={() => setSelectedIdx(6)}
              />
            </div>

            {/* Column 2 */}
            <div className="flex flex-col items-center gap-8 lg:col-span-3">
              <motion.div
                whileHover={{ scale: 1.06, rotate: 0 }}
                style={{ ["--base-tilt" as string]: "2deg" }}
                className="animate-sway relative w-40 border border-[#d6b782] bg-[#f2dfba] px-4 py-6 text-center shadow-[0_14px_24px_rgba(0,0,0,0.42)]"
              >
                <WoodClip />
                <p className="font-hand text-2xl font-bold leading-tight text-charcoal">
                  Life in
                  <br />
                  Frames
                </p>
              </motion.div>

              <PolaroidCard
                item={FEATURED_PHOTOS[1]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[1])}
                onSelect={() => setSelectedIdx(1)}
              />

              <motion.div
                whileHover={{ scale: 1.06, rotate: 0 }}
                style={{ ["--base-tilt" as string]: "-4deg" }}
                className="animate-sway relative w-44 rounded-[2px] border border-[#d4b072] bg-[#f5dfaf] px-4 py-4 shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
              >
                <WoodClip />
                <ul className="space-y-1 font-hand text-xl font-semibold text-charcoal">
                  <li>☑ Code</li>
                  <li>☑ Dance</li>
                  <li>☑ Lights</li>
                  <li>☑ Abhisarga ’27</li>
                </ul>
              </motion.div>
            </div>

            {/* Column 3 (Centerpiece) */}
            <div className="flex flex-col items-center gap-7 lg:col-span-3">
              <PolaroidCard
                item={FEATURED_PHOTOS[2]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[2])}
                onSelect={() => setSelectedIdx(2)}
              />

              <div className="flex items-center justify-center gap-2">
                <div className="-rotate-12 rounded-sm border border-burgundy/60 bg-gold px-3 py-1.5 text-[9px] font-black tracking-widest text-burgundy shadow-md">
                  <span className="inline-flex items-center gap-1">
                    <Ticket className="h-3 w-3" /> ADMIT ONE
                  </span>
                </div>
                <div className="rotate-6 rounded-sm border border-gold/60 bg-burgundy px-3 py-1.5 text-[9px] font-bold tracking-widest text-gold-bright shadow-md">
                  2027 PASS
                </div>
              </div>

              <PolaroidCard
                item={FEATURED_PHOTOS[4]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[4])}
                onSelect={() => setSelectedIdx(4)}
              />
            </div>

            {/* Column 4 */}
            <div className="flex flex-col items-center gap-7 lg:col-span-3">
              <motion.div
                whileHover={{ rotate: -2, scale: 1.04 }}
                className="relative w-44 rotate-3 overflow-hidden rounded border-2 border-gold/60 bg-[#1a1716] shadow-2xl"
              >
                <div
                  className="h-3.5 w-full"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(-45deg, #F5EBD7 0px, #F5EBD7 8px, #191817 8px, #191817 16px)",
                  }}
                />
                <div className="grid grid-cols-3 gap-1 p-2 text-[8px] font-bold tracking-wider text-cream/85 uppercase">
                  <div className="border-r border-cream/25 pr-1">
                    <span className="block text-gold">Scene</span>03
                  </div>
                  <div className="border-r border-cream/25 pr-1">
                    <span className="block text-gold">Take</span>27
                  </div>
                  <div>
                    <span className="block text-gold">Roll</span>IIIT
                  </div>
                </div>
              </motion.div>

              <PolaroidCard
                item={FEATURED_PHOTOS[3]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[3])}
                onSelect={() => setSelectedIdx(3)}
              />

              <PolaroidCard
                item={FEATURED_PHOTOS[5]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[5])}
                onSelect={() => setSelectedIdx(5)}
              />

              <PolaroidCard
                item={FEATURED_PHOTOS[7]}
                dimmed={!isHighlighted(FEATURED_PHOTOS[7])}
                onSelect={() => setSelectedIdx(7)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Vintage Darkroom Lightbox with Next / Prev & Keyboard Navigation */}
      <AnimatePresence>
        {selected && selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-label={selected.alt}
          >
            {/* Prev Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-[#1c1012]/90 text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:mr-5 sm:inline-flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={selected.id}
              initial={{ scale: 0.9, y: 14, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: -10, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-sm border-4 border-gold/65 bg-cream p-3 pb-6 text-charcoal shadow-[0_30px_90px_rgba(0,0,0,0.88)] sm:p-4 sm:pb-7"
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold bg-burgundy text-cream shadow-lg transition hover:scale-110"
                aria-label="Close photo viewer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] font-bold tracking-[0.2em] text-burgundy/75 uppercase">
                <span>
                  FRAME {String(selectedIdx + 1).padStart(2, "0")} /{" "}
                  {String(FEATURED_PHOTOS.length).padStart(2, "0")}
                </span>
                <span>{selected.category}</span>
              </div>

              <div className="relative aspect-[16/11] w-full overflow-hidden bg-charcoal">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="font-hand text-3xl font-bold text-burgundy">
                    {selected.caption}
                  </p>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-charcoal/60 uppercase">
                    Abhisarga ’26 Archive • Use ← → keys to browse
                  </p>
                </div>
                <Heart className="h-5 w-5 text-burgundy/70" />
              </div>
            </motion.div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-[#1c1012]/90 text-gold-bright transition hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:ml-5 sm:inline-flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PolaroidCard({
  item,
  dimmed,
  onSelect,
}: {
  item: PhotoWallItem;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const aspectClass =
    item.aspect === "tall"
      ? "aspect-[3/5]"
      : item.aspect === "portrait"
      ? "aspect-[4/5]"
      : item.aspect === "landscape"
      ? "aspect-[4/3]"
      : "aspect-square";

  return (
    <motion.button
      type="button"
      data-cinema-lens
      onClick={onSelect}
      style={{ ["--base-tilt" as string]: `${item.tilt}deg` }}
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.1, rotate: 0, zIndex: 30, y: -10, rotateX: 3 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`animate-sway group relative w-full max-w-[230px] cursor-pointer rounded-[2px] bg-[#f5e9d3] p-2.5 pb-6 text-left shadow-[0_22px_46px_rgba(0,0,0,0.66)] ring-1 ring-gold/25 transition-[box-shadow,opacity,filter] duration-300 hover:shadow-[0_0_42px_rgba(242,201,114,0.72),0_32px_64px_rgba(0,0,0,0.82)] ${
        dimmed ? "opacity-30 grayscale-[0.7]" : "opacity-100 grayscale-0"
      }`}
    >
      {item.clipType === "binder" ? <BinderClip /> : <WoodClip />}
      <div className={`relative w-full overflow-hidden bg-charcoal ${aspectClass}`}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          className="photo-develop object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
      </div>
      <div className="mt-2.5 flex items-center justify-between px-0.5">
        <p className="font-hand text-xl font-semibold leading-none text-charcoal">
          {item.caption}
        </p>
        <Heart className="h-3.5 w-3.5 text-burgundy/65 opacity-0 transition group-hover:opacity-100" />
      </div>
    </motion.button>
  );
}
