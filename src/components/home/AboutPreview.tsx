"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/**
 * Plays a tiny subtle wooden clap sound via Web Audio API ONLY on explicit user click.
 * Never autoplays and fails silently if AudioContext is unavailable.
 */
function playSoftClap() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.16));
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1150;
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.value = 0.12;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    setTimeout(() => ctx.close(), 180);
  } catch {
    // Silent fallback
  }
}

export function AboutPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="about-story"
      ref={sectionRef}
      className="relative flex min-h-[600px] w-full flex-col justify-end overflow-hidden pt-16 pb-6 text-charcoal sm:h-[calc(100vh-4rem)] sm:pb-8"
      style={{
        backgroundColor: "#d3b98b",
        backgroundImage:
          "radial-gradient(ellipse at 50% 42%, rgba(244,230,200,0.68) 0%, rgba(211,185,139,0.88) 54%, rgba(163,128,78,0.92) 100%), repeating-linear-gradient(0deg, rgba(75,7,20,0.025) 0px, rgba(75,7,20,0.025) 1px, transparent 1px, transparent 4px)",
      }}
    >
      {/* Subtle full-bleed vintage architectural ink wash of the REAL IIIT Sri City campus */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="relative h-full w-full">
          <Image
            src="/images/iiit-sricity-campus.jpg"
            alt="Vintage architectural illustration of IIIT Sri City campus"
            fill
            className="object-cover object-[50%_40%] opacity-[0.44] grayscale contrast-[1.35] brightness-[1.06] sepia-[0.58] mix-blend-multiply"
          />
          {/* Sepia/burgundy editorial print vignette so the building melts directly into the aged parchment */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(196,164,114,0.62) 0%, rgba(211,185,139,0.18) 38%, rgba(211,185,139,0.22) 66%, rgba(130,86,44,0.52) 100%)",
            }}
          />
        </div>
      </div>

      {/* Soft moving overhead warm spotlight */}
      <div
        className="pointer-events-none absolute -top-24 left-[20%] h-[130%] w-80 origin-top animate-spotlight bg-gradient-to-b from-[#fff3ce]/30 via-[#e8c67f]/10 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Editorial Corner Labels */}
      <div className="pointer-events-none absolute left-5 top-6 z-10 flex items-center gap-3 text-[10px] font-bold tracking-[0.28em] text-burgundy/80 uppercase sm:left-10 sm:top-8">
        <span>REEL 01</span>
        <span className="h-px w-8 bg-burgundy/40" />
        <span className="hidden sm:inline">OPENING CREDITS</span>
      </div>
      <div className="pointer-events-none absolute right-5 top-6 z-10 text-[10px] font-bold tracking-[0.28em] text-burgundy/75 uppercase sm:right-10 sm:top-8">
        THE STORY BEGINS
      </div>

      {/* Thin top & bottom decorative film-strip rules */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-burgundy/35" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-burgundy/45 to-transparent" />

      {/* === FLOATING EDITORIAL INTRO CARD (anchored all the way right & bottom) === */}
      <div className="relative z-20 flex w-full justify-end px-4 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26, rotate: 1.4 }}
          whileInView={{ opacity: 1, y: 0, rotate: 1.1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xl rounded-[3px] border-2 border-burgundy/75 bg-[#f4e9d3]/96 p-6 shadow-[0_26px_60px_rgba(42,14,18,0.34),0_6px_14px_rgba(42,14,18,0.2)] sm:p-8"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(75,7,20,0.022) 0px, rgba(75,7,20,0.022) 1px, transparent 1px, transparent 5px)",
          }}
        >
          {/* Decorative aged tape strip on top center */}
          <div
            className="pointer-events-none absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-1 border border-[#b9955d]/50 bg-[#e6cc98]/85 shadow-sm"
            aria-hidden="true"
          />

          {/* Top Row: EST. 2016 stamp + Official IIIT Sri City Logo */}
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-gold/80 bg-white p-1 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logos/iiit-sricity.png"
                  alt="IIIT Sri City official logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-maroon uppercase">
                IIIT Sri City
              </span>
            </div>

            <span className="inline-block rotate-3 rounded-sm border-2 border-dashed border-burgundy/70 px-3 py-1 font-mono text-[10px] font-black tracking-[0.2em] text-burgundy uppercase">
              EST. 2016
            </span>
          </div>

          <h2 className="font-display text-3xl leading-tight tracking-wide text-burgundy sm:text-4xl">
            ABOUT ABHISARGA
          </h2>
          <div className="mt-3 h-[2px] w-20 bg-gradient-to-r from-burgundy via-gold to-transparent" />

          <p className="mt-5 font-serif text-base leading-relaxed text-[#331a14] sm:text-[17px]">
            Every great story begins somewhere. Since 2016, Abhisarga has been bringing
            together creators, performers, innovators and dreamers under one roof. A
            celebration where every talent gets its moment, every idea gets its stage
            and every edition creates a new story.
          </p>

          <p className="mt-4 font-hand text-2xl font-bold text-maroon">
            And this year, the next chapter begins.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-burgundy/20 pt-5">
            <Link
              href="/about"
              className="ticket-btn bg-burgundy px-6 py-3 text-[11px] text-cream shadow-[0_8px_20px_rgba(75,7,20,0.28)] hover:bg-maroon"
            >
              Read Full Story
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-burgundy/70 uppercase">
              Drag the props · Click Clapper &amp; Ticket
            </span>
          </div>
        </motion.div>
      </div>

      {/* === DRAGGABLE VINTAGE CINEMA PROPS SCATTERED AROUND THE SET === */}
      {/* 1. Interactive Clapperboard (drag + click to clap!) */}
      <DraggableClapperboard constraintsRef={sectionRef} />

      {/* 2. Interactive 3D Flip Cinema Ticket (drag + click to flip!) */}
      <DraggableFlipTicket constraintsRef={sectionRef} />

      {/* 3. Draggable Vintage Film Reel (desktop/tablet) */}
      <motion.div
        drag
        dragConstraints={sectionRef}
        dragElastic={0.14}
        whileDrag={{ scale: 1.08, rotate: 18, zIndex: 40 }}
        whileHover={{ scale: 1.06, rotate: 8 }}
        className="absolute right-[6%] top-[14%] z-30 hidden h-28 w-28 cursor-grab overflow-hidden rounded-full border-2 border-gold/80 shadow-[0_16px_34px_rgba(32,10,12,0.45)] active:cursor-grabbing md:block"
        title="Drag me!"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/realistic-reel.jpg"
          alt="Draggable vintage 35mm cinema film reel"
          className="h-full w-full scale-[1.09] select-none object-cover animate-spin-slow"
          draggable={false}
        />
      </motion.div>

      {/* 4. Realistic Vintage Film Camera SVG (metallic gradients + glass lens) */}
      <motion.div
        drag
        dragConstraints={sectionRef}
        dragElastic={0.14}
        whileDrag={{ scale: 1.08, rotate: -6, zIndex: 40 }}
        whileHover={{ scale: 1.05, rotate: 3 }}
        className="absolute bottom-[8%] right-[4%] z-30 hidden cursor-grab drop-shadow-[0_18px_28px_rgba(24,8,10,0.55)] active:cursor-grabbing lg:block"
        title="Drag me!"
      >
        <svg width="136" height="106" viewBox="0 0 160 124" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="abCamBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4a3932" />
              <stop offset="45%" stopColor="#211714" />
              <stop offset="100%" stopColor="#0f0a09" />
            </linearGradient>
            <linearGradient id="abCamBrass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5e4be" />
              <stop offset="50%" stopColor="#c89540" />
              <stop offset="100%" stopColor="#6e4b15" />
            </linearGradient>
            <radialGradient id="abLensGlass" cx="38%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#fff4d1" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#358f8b" stopOpacity="0.7" />
              <stop offset="78%" stopColor="#140c0e" />
              <stop offset="100%" stopColor="#050303" />
            </radialGradient>
          </defs>
          {/* Spoked top reels */}
          <circle cx="52" cy="29" r="22" fill="url(#abCamBody)" stroke="url(#abCamBrass)" strokeWidth="3.2" />
          {[0, 72, 144, 216, 288].map((d) => (
            <circle key={d} cx={52 + 10.5 * Math.cos((d * Math.PI) / 180)} cy={29 + 10.5 * Math.sin((d * Math.PI) / 180)} r="3.4" fill="#120b09" stroke="#c89540" strokeOpacity="0.6" strokeWidth="0.8" />
          ))}
          <circle cx="52" cy="29" r="4.2" fill="url(#abCamBrass)" />

          <circle cx="96" cy="32" r="18" fill="url(#abCamBody)" stroke="url(#abCamBrass)" strokeWidth="2.8" />
          {[0, 72, 144, 216, 288].map((d) => (
            <circle key={d} cx={96 + 8.5 * Math.cos((d * Math.PI) / 180)} cy={32 + 8.5 * Math.sin((d * Math.PI) / 180)} r="2.8" fill="#120b09" stroke="#c89540" strokeOpacity="0.6" strokeWidth="0.8" />
          ))}
          <circle cx="96" cy="32" r="3.5" fill="url(#abCamBrass)" />

          {/* Machined camera body */}
          <rect x="28" y="50" width="84" height="50" rx="8" fill="url(#abCamBody)" stroke="url(#abCamBrass)" strokeWidth="2.8" />
          <rect x="35" y="57" width="70" height="36" rx="4" stroke="#d6a34b" strokeOpacity="0.32" strokeWidth="1" />
          {/* Rear eyepiece */}
          <rect x="16" y="62" width="12" height="16" rx="2.5" fill="#1b1210" stroke="url(#abCamBrass)" strokeWidth="1.8" />
          {/* Flared matte box & multi-coated glass lens */}
          <path d="M112 60 L138 51 L138 97 L112 88 Z" fill="url(#abCamBody)" stroke="url(#abCamBrass)" strokeWidth="2.4" />
          <ellipse cx="138" cy="74" rx="6.5" ry="20" fill="url(#abLensGlass)" stroke="url(#abCamBrass)" strokeWidth="2" />
          <ellipse cx="136" cy="67" rx="2.2" ry="5" fill="#fff8de" fillOpacity="0.6" />
          {/* Recording tally & rivets */}
          <circle cx="102" cy="60" r="3" fill="#b8252e" stroke="#f2c972" strokeWidth="0.6" />
          <circle cx="38" cy="61" r="1.4" fill="#d6a34b" />
          <circle cx="38" cy="89" r="1.4" fill="#d6a34b" />
          <line x1="48" y1="100" x2="36" y2="118" stroke="url(#abCamBrass)" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="94" y1="100" x2="106" y2="118" stroke="url(#abCamBrass)" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* 5. Realistic Retro Broadcast Studio Microphone SVG */}
      <motion.div
        drag
        dragConstraints={sectionRef}
        dragElastic={0.14}
        whileDrag={{ scale: 1.08, rotate: 8, zIndex: 40 }}
        whileHover={{ scale: 1.06, rotate: -4 }}
        className="absolute bottom-[8%] left-[4%] z-30 hidden cursor-grab drop-shadow-[0_16px_26px_rgba(24,8,10,0.5)] active:cursor-grabbing lg:block"
        title="Drag me!"
      >
        <svg width="72" height="108" viewBox="0 0 80 120" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="abMicShell" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6e4b16" />
              <stop offset="32%" stopColor="#f5e2b5" />
              <stop offset="65%" stopColor="#c5903a" />
              <stop offset="100%" stopColor="#4f330a" />
            </linearGradient>
            <linearGradient id="abMicGrille" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#140d0b" />
              <stop offset="45%" stopColor="#3c2b24" />
              <stop offset="100%" stopColor="#0f0908" />
            </linearGradient>
          </defs>
          {/* Capsule grille */}
          <rect x="24" y="10" width="32" height="50" rx="16" fill="url(#abMicGrille)" stroke="url(#abMicShell)" strokeWidth="3" />
          {[20, 26, 32, 38, 44, 50].map((y) => (
            <line key={y} x1="27" y1={y} x2="53" y2={y} stroke="#e8c273" strokeOpacity="0.65" strokeWidth="1.6" />
          ))}
          <line x1="40" y1="13" x2="40" y2="57" stroke="url(#abMicShell)" strokeWidth="2.2" />
          {/* U-yoke cradle with pivot screws */}
          <path d="M17 44 C17 71, 63 71, 63 44" stroke="url(#abMicShell)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="17" cy="44" r="3.5" fill="url(#abMicShell)" stroke="#3e2607" strokeWidth="1" />
          <circle cx="63" cy="44" r="3.5" fill="url(#abMicShell)" stroke="#3e2607" strokeWidth="1" />
          {/* Stem & weighted cast-iron base */}
          <rect x="36.5" y="68" width="7" height="32" fill="url(#abMicShell)" stroke="#3e2607" strokeWidth="1" />
          <ellipse cx="40" cy="103" rx="22" ry="7" fill="url(#abMicGrille)" stroke="url(#abMicShell)" strokeWidth="2.6" />
          <ellipse cx="40" cy="101.5" rx="14" ry="3.2" fill="#e8c273" fillOpacity="0.22" />
        </svg>
      </motion.div>

      {/* 6. Realistic Glossy 35mm Amber Celluloid Film Strip */}
      <motion.div
        drag
        dragConstraints={sectionRef}
        dragElastic={0.14}
        whileDrag={{ scale: 1.06, rotate: -10, zIndex: 40 }}
        whileHover={{ scale: 1.04, rotate: -6 }}
        className="absolute right-[22%] top-[9%] z-20 hidden w-48 -rotate-12 cursor-grab flex-col gap-1 rounded-[2px] border-2 border-[#18100d] bg-gradient-to-b from-[#1e120d] via-[#3a2013] to-[#1a0f0a] px-2 py-1.5 shadow-[0_14px_26px_rgba(24,8,10,0.52)] active:cursor-grabbing md:flex"
        title="Drag me!"
      >
        <div className="flex items-center justify-between">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={`t-${i}`} className="h-1.5 w-3 rounded-[1px] bg-[#e9d5af]/90 shadow-inner" />
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1.5 py-0.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={`f-${i}`} className="h-6 rounded-[1px] border border-gold/45 bg-gradient-to-br from-[#6b391a] via-[#412011] to-[#1f0f09]" />
          ))}
        </div>
        <div className="flex items-center justify-between">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={`b-${i}`} className="h-1.5 w-3 rounded-[1px] bg-[#e9d5af]/90 shadow-inner" />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Interactive Draggable Movie Clapperboard
 * - Drag freely inside the About section
 * - Click toggles the hinged top arm open/shut + subtle flash & wood-clap audio
 */
function DraggableClapperboard({
  constraintsRef,
}: {
  constraintsRef: React.RefObject<HTMLElement | null>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [flash, setFlash] = useState(false);
  const [take, setTake] = useState(1);
  const draggedRef = useRef(false);

  const handleToggle = () => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (!nextOpen) {
      // Closing clap!
      setTake((t) => t + 1);
      setFlash(true);
      playSoftClap();
      setTimeout(() => setFlash(false), 240);
    }
  };

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.14}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          draggedRef.current = false;
        }, 80);
      }}
      whileDrag={{ scale: 1.07, rotate: -6, zIndex: 45 }}
      whileHover={{ scale: 1.05, rotate: -3 }}
      className="relative mx-auto mt-8 z-30 w-44 cursor-grab active:cursor-grabbing sm:absolute sm:left-[8%] sm:top-[22%] sm:mt-0 sm:w-48"
    >
      <button
        type="button"
        onClick={handleToggle}
        className="relative block w-full pt-4 text-left focus:outline-none"
        aria-label={`Interactive clapperboard SCENE 01 TAKE ${take} — click to clap, drag to move`}
      >
        {/* Subtle golden flash on clap shut */}
        <motion.span
          animate={flash ? { opacity: [0, 0.85, 0], scale: [0.9, 1.35, 1.5] } : { opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="pointer-events-none absolute -inset-3 rounded-lg bg-gold-bright/45 blur-md"
        />

        {/* Hinged top striped arm */}
        <motion.div
          style={{
            transformOrigin: "left bottom",
            backgroundImage:
              "repeating-linear-gradient(-45deg, #f5ebd7 0px, #f5ebd7 10px, #191817 10px, #191817 20px)",
          }}
          animate={{ rotate: isOpen ? -28 : 0 }}
          transition={{ type: "spring", stiffness: 360, damping: 18 }}
          className="absolute left-0 right-0 top-0 z-10 h-4 rounded-t-[3px] border border-gold/80 shadow-md"
        />
        <span className="absolute left-1.5 top-3 z-20 h-2.5 w-2.5 rounded-full border border-gold bg-[#3a312c]" />

        {/* Slate body */}
        <div className="overflow-hidden rounded-b-[4px] border-2 border-gold/75 bg-[#1b1412] shadow-[0_18px_36px_rgba(32,10,12,0.5)]">
          <div className="flex items-center justify-between border-b border-gold/30 px-3 py-1.5 font-mono text-[9px] font-bold tracking-wider text-gold-bright uppercase">
            <span>SCENE 01</span>
            <span>TAKE {String(take).padStart(2, "0")}</span>
          </div>
          <div className="px-3 py-2 text-center font-serif text-xs font-bold tracking-wide text-cream">
            ABHISARGA ’27
            <span className="mt-0.5 block font-sans text-[8px] font-semibold tracking-[0.2em] text-champagne/75 uppercase">
              {isOpen ? "Click to Clap!" : "Click to Open"}
            </span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

/**
 * Interactive Draggable & Flippable Vintage Admission Ticket
 * - Drag freely inside the About section
 * - Click flips smoothly in 3D between FRONT and BACK fun fact
 */
function DraggableFlipTicket({
  constraintsRef,
}: {
  constraintsRef: React.RefObject<HTMLElement | null>;
}) {
  const [flipped, setFlipped] = useState(false);
  const draggedRef = useRef(false);

  const handleFlip = () => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    setFlipped((f) => !f);
  };

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.14}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          draggedRef.current = false;
        }, 80);
      }}
      whileDrag={{ scale: 1.07, rotate: 5, zIndex: 45 }}
      whileHover={{ scale: 1.04 }}
      style={{ perspective: 900 }}
      className="relative mx-auto mt-6 z-30 h-[126px] w-[268px] cursor-grab active:cursor-grabbing sm:absolute sm:bottom-[14%] sm:left-[12%] sm:mt-0"
    >
      <button
        type="button"
        onClick={handleFlip}
        aria-label="Interactive vintage cinema ticket — click to flip, drag to move"
        className="relative h-full w-full focus:outline-none"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          {/* FRONT */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-sm border-2 border-dashed border-burgundy/80 bg-[#f5e7c9] px-5 py-3 text-center text-burgundy shadow-[0_18px_36px_rgba(32,10,12,0.45)]"
          >
            <span className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#cba976]" />
            <span className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#cba976]" />
            <span className="font-mono text-[9px] font-bold tracking-[0.26em] text-maroon uppercase">
              ★ ADMIT ONE ★
            </span>
            <span className="mt-1.5 font-display text-2xl tracking-wide text-burgundy">
              ABHISARGA 2027
            </span>
            <span className="mt-2 text-[8px] font-bold tracking-[0.2em] text-charcoal/55 uppercase">
              Click to Flip ↻
            </span>
          </div>

          {/* BACK */}
          <div
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-sm border-2 border-dashed border-gold-bright/85 bg-[#4b0714] px-5 py-3 text-center text-cream shadow-[0_18px_36px_rgba(32,10,12,0.5)]"
          >
            <span className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#cba976]" />
            <span className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#cba976]" />
            <span className="font-mono text-[9px] font-bold tracking-[0.26em] text-gold-bright uppercase">
              DID YOU KNOW?
            </span>
            <p className="mt-1.5 font-serif text-[11px] leading-snug text-cream/95">
              Abhisarga began in 2016 as the annual techno-cultural celebration of
              IIIT Sri City.
            </p>
            <span className="mt-1.5 text-[8px] font-bold tracking-[0.2em] text-champagne/70 uppercase">
              Click to Flip Back ↻
            </span>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
}
