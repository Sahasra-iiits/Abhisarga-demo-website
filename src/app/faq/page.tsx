"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock, LockOpen, Sparkles } from "lucide-react";
import { EnvelopeLetterModal } from "@/components/faq/EnvelopeLetterModal";

gsap.registerPlugin(ScrollTrigger);

interface MysteryQuestion {
  id: number;
  code: string;
  question: string;
  answer: string;
  restTilt: number;
  emergeX: number;
}

const MYSTERY_QUESTIONS: MysteryQuestion[] = [
  {
    id: 1,
    code: "ARCH-01",
    question: "WHAT IS ABHISARGA?",
    answer:
      "Abhisarga is the annual techno-cultural festival of the Indian Institute of Information Technology Sri City (IIIT Sri City) — an Institute of National Importance under an Act of Parliament. It brings together technology, culture, creativity, hackathons, performances, and entertainment under one roof.",
    restTilt: -3.2,
    emergeX: -36,
  },
  {
    id: 2,
    code: "ARCH-02",
    question: "WHEN AND WHERE IS IT HAPPENING?",
    answer:
      "Abhisarga 2027 is scheduled for March 11–13, 2027 at IIIT Sri City, Andhra Pradesh, India (about 50 km north of Chennai). As referenced in the brochure, the previous edition (Abhisarga '26) took place from March 26–28, 2026.",
    restTilt: 2.4,
    emergeX: 0,
  },
  {
    id: 3,
    code: "ARCH-03",
    question: "WHO CAN PARTICIPATE?",
    answer:
      "Abhisarga welcomes participants from colleges and institutes across India — Abhisarga '26 hosted students from 70+ institutes. Specific event-level eligibility criteria will be published alongside each official event rulebook.",
    restTilt: -1.8,
    emergeX: 38,
  },
  {
    id: 4,
    code: "ARCH-04",
    question: "HOW DO I REGISTER?",
    answer:
      "Official registration links will be activated directly on the Events page once the Abhisarga 2027 lineup and schedule are finalized. For inquiries, reach the team at abhisarga.sponsorship@iiits.in or via the Contact page.",
    restTilt: 2.9,
    emergeX: -28,
  },
  {
    id: 5,
    code: "ARCH-05",
    question: "IS THERE A REGISTRATION FEE?",
    answer:
      "Official registration fee details for Abhisarga 2027 events, passes, and workshops have not been published yet. Please refer to official announcements once registrations open — no fees are estimated here.",
    restTilt: -2.5,
    emergeX: 12,
  },
  {
    id: 6,
    code: "ARCH-06",
    question: "ARE THERE ACCOMMODATION AND FOOD FACILITIES?",
    answer:
      "Official accommodation policies, hostel availability, and food-pass details for outstation participants will be announced ahead of the fest dates. Check back on this archive closer to March 2027.",
    restTilt: 1.9,
    emergeX: 30,
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export default function FAQPage() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trunkRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const [boxOpen, setBoxOpen] = useState(false);
  const [lockShaking, setLockShaking] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [readIds, setReadIds] = useState<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const activeQ =
    activeId !== null
      ? MYSTERY_QUESTIONS.find((q) => q.id === activeId) ?? null
      : null;

  // GSAP ScrollTrigger Arrival Choreography
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (trunkRef.current) {
        gsap.fromTo(
          trunkRef.current,
          { opacity: 0.25, y: 44, scale: 0.92, rotateX: 8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 1.0,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current.querySelectorAll(".mb-word"),
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Heavy mechanical lock shake → unlock → lid swings open revealing cavity
  const toggleBox = () => {
    clearTimers();
    if (boxOpen) {
      setActiveId(null);
      setBoxOpen(false);
      return;
    }
    setLockShaking(true);
    schedule(() => {
      setLockShaking(false);
      setBoxOpen(true);
    }, 240);
  };

  // Open selected envelope inside the GSAP 3D tri-fold modal
  const openEnvelope = useCallback((id: number) => {
    setActiveId(id);
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const closeEnvelope = useCallback(() => {
    setActiveId(null);
  }, []);

  const goPrev = useCallback(() => {
    if (activeId === null) return;
    const nextId = activeId === 1 ? MYSTERY_QUESTIONS.length : activeId - 1;
    setActiveId(nextId);
    setReadIds((prev) => (prev.includes(nextId) ? prev : [...prev, nextId]));
  }, [activeId]);

  const goNext = useCallback(() => {
    if (activeId === null) return;
    const nextId = activeId === MYSTERY_QUESTIONS.length ? 1 : activeId + 1;
    setActiveId(nextId);
    setReadIds((prev) => (prev.includes(nextId) ? prev : [...prev, nextId]));
  }, [activeId]);

  const allRead = readIds.length === MYSTERY_QUESTIONS.length;

  return (
    <div
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#090706] pt-28 pb-24 text-cream"
    >
      {/* Warm sweeping overhead theatre spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 38% 14%, rgba(242,201,114,0.22) 0%, rgba(105,13,28,0.14) 38%, rgba(9,7,6,0.96) 76%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient floating golden dust particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            style={{
              left: `${(i * 19 + 8) % 92}%`,
              top: `${(i * 23 + 12) % 85}%`,
              width: (i % 2) + 2,
              height: (i % 2) + 2,
            }}
            animate={{ y: [-12, 12, -12], opacity: [0.14, 0.72, 0.14] }}
            transition={{ duration: 4.5 + (i % 3), repeat: Infinity, delay: i * 0.25 }}
            className="absolute rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]"
          />
        ))}
      </div>

      {/* Bottom diagonal vintage film-strip accent */}
      <div
        className="pointer-events-none absolute -bottom-6 -left-10 hidden h-12 w-[420px] rotate-6 items-center gap-4 border-y-2 border-gold/30 bg-[#17110f]/85 px-4 opacity-55 lg:flex"
        aria-hidden="true"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="h-6 w-6 shrink-0 rounded-[1px] border border-gold/25 bg-[#2a1d17]" />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* === MAIN HERO: 3D OPEN ANTIQUE WOODEN TRUNK + TITLE === */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT — Convincing 3D Hinged Wooden Trunk with real interior cavity */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-7">
            <motion.span
              animate={{ y: [-6, 6, -6], rotate: [-8, -2, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-[6%] top-[4%] font-serif text-5xl text-champagne/30 select-none sm:text-6xl"
              aria-hidden="true"
            >
              ?
            </motion.span>
            <motion.span
              animate={{ y: [6, -6, 6], rotate: [10, 4, 10] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute right-[8%] top-[8%] font-serif text-4xl text-gold/40 select-none sm:text-5xl"
              aria-hidden="true"
            >
              ?
            </motion.span>

            <div
              ref={trunkRef}
              style={{ perspective: 1200 }}
              className="relative mx-auto mt-14 w-full max-w-[440px] sm:mt-16"
            >
              <button
                type="button"
                onClick={toggleBox}
                aria-expanded={boxOpen}
                aria-label={
                  boxOpen ? "Close the Abhisarga mystery box" : "Open the Abhisarga mystery box"
                }
                className="group relative block w-full cursor-pointer focus:outline-none"
              >
                {/* Volumetric golden beam spilling out of the open mouth */}
                <motion.div
                  animate={
                    boxOpen
                      ? { opacity: 1, scaleY: 1, scaleX: 1.05 }
                      : { opacity: 0, scaleY: 0.15, scaleX: 0.7 }
                  }
                  transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                  style={{
                    transformOrigin: "center bottom",
                    clipPath: "polygon(14% 100%, 86% 100%, 100% 0%, 0% 0%)",
                    background:
                      "linear-gradient(to top, rgba(255,222,135,0.55) 0%, rgba(214,163,75,0.22) 48%, transparent 100%)",
                  }}
                  className="pointer-events-none absolute -top-44 left-1/2 z-10 h-56 w-[112%] -translate-x-1/2 blur-md"
                  aria-hidden="true"
                />

                {/* Soft ambient radial halo */}
                <motion.div
                  animate={
                    boxOpen
                      ? { opacity: 0.95, scale: 1.15, y: -12 }
                      : { opacity: 0.08, scale: 0.85, y: 12 }
                  }
                  transition={{ duration: 0.75, ease: SMOOTH_EASE }}
                  className="pointer-events-none absolute -top-28 left-1/2 z-0 h-56 w-[96%] -translate-x-1/2 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,232,162,0.85) 0%, rgba(214,163,75,0.34) 48%, transparent 74%)",
                  }}
                  aria-hidden="true"
                />

                {/* Rising embers from inside the cavity */}
                <AnimatePresence>
                  {boxOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute -top-24 left-1/2 z-20 h-32 w-72 -translate-x-1/2"
                      aria-hidden="true"
                    >
                      {[
                        { x: -110, drift: -18, h: 68, d: 2.3, delay: 0.1 },
                        { x: -64, drift: 14, h: 86, d: 2.7, delay: 0.35 },
                        { x: -28, drift: -10, h: 92, d: 2.1, delay: 0.05 },
                        { x: 18, drift: 16, h: 78, d: 2.5, delay: 0.5 },
                        { x: 56, drift: -12, h: 94, d: 2.8, delay: 0.2 },
                        { x: 98, drift: 18, h: 70, d: 2.4, delay: 0.42 },
                      ].map((e, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, y: 58, x: e.x }}
                          animate={{
                            opacity: [0, 0.95, 0],
                            y: [46, -e.h],
                            x: [e.x, e.x + e.drift],
                          }}
                          transition={{
                            duration: e.d,
                            repeat: Infinity,
                            delay: e.delay,
                            ease: "easeOut",
                          }}
                          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]"
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* === OPEN TRUNK STAGE === */}
                <div className="relative" style={{ transformStyle: "preserve-3d" }}>
                  {/* 1. SINGLE HINGED 3D LID (sits BEHIND the cavity & glowing FAQ!) */}
                  <div className="relative z-0" style={{ perspective: 1000 }}>
                    <motion.div
                      animate={
                        boxOpen
                          ? {
                              rotateX: 136,
                              y: 0,
                            }
                          : {
                              rotateX: 0,
                              y: 0,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 96,
                        damping: 16,
                        mass: 1.0,
                      }}
                      style={{
                        transformOrigin: "center bottom",
                        transformStyle: "preserve-3d",
                      }}
                      className="relative h-24 w-full sm:h-28"
                    >
                      {/* OUTER FACE OF LID (visible when CLOSED) */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          backgroundImage:
                            "linear-gradient(180deg, #744925 0%, #4e2d15 55%, #311a0b 100%), repeating-linear-gradient(90deg, rgba(0,0,0,0.09) 0px, rgba(0,0,0,0.09) 2px, transparent 2px, transparent 14px)",
                        }}
                        className="absolute inset-0 rounded-t-md border-2 border-[#a87938] shadow-[0_-6px_22px_rgba(0,0,0,0.7),inset_0_2px_0_rgba(255,224,158,0.22)]"
                      >
                        <span className="absolute left-0 top-0 h-5 w-5 border-b border-r border-[#3b2509] bg-gradient-to-br from-[#f2d084] to-[#9b6c22]" />
                        <span className="absolute right-0 top-0 h-5 w-5 border-b border-l border-[#3b2509] bg-gradient-to-bl from-[#f2d084] to-[#9b6c22]" />
                        {/* Leather straps */}
                        <span className="absolute inset-y-0 left-[20%] w-4 border-x border-[#261408] bg-[#2f180b]/80" />
                        <span className="absolute inset-y-0 right-[20%] w-4 border-x border-[#261408] bg-[#2f180b]/80" />
                        {/* Top carry handle */}
                        <span className="absolute left-1/2 top-3 h-3 w-24 -translate-x-1/2 rounded-full border-2 border-[#d6a34b]/75 bg-[#231208] shadow-inner" />
                        {/* Bottom brass trim */}
                        <span className="absolute bottom-0 left-0 right-0 h-2.5 bg-gradient-to-r from-[#8f621b] via-[#f0ca7d] to-[#8f621b]" />
                      </div>

                      {/* INNER FACE OF LID (visible when OPENED — deep crimson velvet + brass frame) */}
                      <div
                        style={{
                          transform: "rotateX(180deg)",
                          backfaceVisibility: "hidden",
                          background:
                            "radial-gradient(ellipse at 50% 85%, rgba(214,163,75,0.24) 0%, rgba(75,7,20,0.94) 50%, #24080c 100%)",
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-between rounded-t-md border-[5px] border-[#966624] p-3 shadow-[inset_0_0_28px_rgba(0,0,0,0.75)]"
                      >
                        <div className="flex h-full w-full items-start justify-center rounded-[2px] border border-dashed border-gold/45 bg-gradient-to-t from-[#3a0d15]/60 to-transparent pt-2">
                          <span className="font-mono text-[9px] tracking-[0.26em] text-gold/65 uppercase">
                            ★ ABHISARGA ARCHIVE ★
                          </span>
                        </div>
                        {/* Warm bounce light on inside rim of lid */}
                        <span className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#7d5218] via-[#ffe29e] to-[#7d5218] opacity-85" />
                      </div>
                    </motion.div>
                  </div>

                  {/* 2. HOLLOW INTERIOR CAVITY (expands cleanly between open lid and front rim!) */}
                  <motion.div
                    animate={
                      boxOpen
                        ? { height: 78, opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                    className="relative z-10 overflow-visible"
                  >
                    {/* Recessed dark-wood & golden-glow interior box mouth */}
                    <div
                      className="absolute inset-0 overflow-hidden border-x-4 border-[#8e6023]"
                      style={{
                        clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
                        background:
                          "radial-gradient(ellipse at 50% 96%, #ffe399 0%, #c98f32 28%, #471c0c 66%, #180904 100%)",
                      }}
                    >
                      {/* Inner angled left/right wood walls */}
                      <div
                        className="absolute inset-y-0 left-0 w-10"
                        style={{
                          background: "linear-gradient(90deg, rgba(24,10,4,0.92), transparent)",
                        }}
                      />
                      <div
                        className="absolute inset-y-0 right-0 w-10"
                        style={{
                          background: "linear-gradient(270deg, rgba(24,10,4,0.92), transparent)",
                        }}
                      />

                      {/* Peeking cream envelopes sitting inside the trunk! */}
                      <motion.div
                        animate={boxOpen ? { y: 10, opacity: 1 } : { y: 42, opacity: 0 }}
                        transition={{ duration: 0.48, delay: 0.16, ease: SMOOTH_EASE }}
                        className="absolute bottom-0 left-[12%] h-11 w-16 -rotate-12 rounded-t-[2px] border border-[#b48952] bg-[#ebd5ae] shadow-md"
                      >
                        <span className="absolute left-1/2 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#8e1726]" />
                      </motion.div>
                      <motion.div
                        animate={boxOpen ? { y: 8, opacity: 1 } : { y: 42, opacity: 0 }}
                        transition={{ duration: 0.48, delay: 0.22, ease: SMOOTH_EASE }}
                        className="absolute bottom-0 right-[13%] h-12 w-16 rotate-12 rounded-t-[2px] border border-[#b48952] bg-[#f4e3c3] shadow-md"
                      >
                        <span className="absolute left-1/2 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#8e1726]" />
                      </motion.div>
                    </div>

                    {/* Glowing "FAQ" standing boldly IN FRONT of open lid, lifted higher above hinges */}
                    <motion.div
                      animate={
                        boxOpen
                          ? { opacity: 1, y: -40, scale: 1 }
                          : { opacity: 0, y: 26, scale: 0.78 }
                      }
                      transition={{ duration: 0.58, delay: boxOpen ? 0.14 : 0, ease: SMOOTH_EASE }}
                      className="pointer-events-none absolute bottom-1 left-1/2 z-20 -translate-x-1/2 font-display text-6xl tracking-[0.14em] text-[#fff8dc] sm:text-7xl"
                      style={{
                        textShadow:
                          "0 0 24px rgba(255,222,135,1), 0 0 52px rgba(214,163,75,0.9), 0 4px 12px rgba(0,0,0,0.45)",
                      }}
                    >
                      FAQ
                    </motion.div>

                    {/* Antique brass hinges along the rear rim */}
                    <span className="absolute -top-1.5 left-[18%] z-30 h-3.5 w-9 rounded-[1px] border border-[#3d2508] bg-gradient-to-b from-[#f4d48c] to-[#8f601d] shadow" />
                    <span className="absolute -top-1.5 right-[18%] z-30 h-3.5 w-9 rounded-[1px] border border-[#3d2508] bg-gradient-to-b from-[#f4d48c] to-[#8f601d] shadow" />
                  </motion.div>

                  {/* 3. TRUNK FRONT BASE WALL (sits in front of the cavity!) */}
                  <motion.div
                    animate={boxOpen ? { rotateX: -2 } : { rotateX: 0 }}
                    transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                    style={{
                      transformOrigin: "center bottom",
                      backgroundImage:
                        "linear-gradient(180deg, #5c371c 0%, #3e220f 48%, #261408 100%), repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 18px)",
                    }}
                    className="relative z-30 flex h-48 flex-col items-center justify-center rounded-b-md border-x-2 border-b-2 border-[#a87938] px-6 shadow-[0_32px_70px_rgba(0,0,0,0.92),inset_0_12px_28px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.01] sm:h-52"
                  >
                    {/* Glowing top front rim highlight when golden light spills forward */}
                    <motion.div
                      animate={{ opacity: boxOpen ? 1 : 0.35 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#7e5318] via-[#ffe6a3] to-[#7e5318] shadow-[0_0_18px_rgba(255,222,135,0.65)]"
                    />
                    {/* Warm spill gradient down front wood face when open */}
                    <motion.div
                      animate={{ opacity: boxOpen ? 0.42 : 0 }}
                      transition={{ duration: 0.5 }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#f5cc73] to-transparent"
                      aria-hidden="true"
                    />

                    {/* Vertical leather straps */}
                    <span className="pointer-events-none absolute inset-y-0 left-[20%] w-4 border-x border-[#211107] bg-[#2c1609]/70" />
                    <span className="pointer-events-none absolute inset-y-0 right-[20%] w-4 border-x border-[#211107] bg-[#2c1609]/70" />

                    {/* Brass corners */}
                    <span className="absolute bottom-0 left-0 h-6 w-6 border-r border-t border-[#3b2509] bg-gradient-to-tr from-[#f2d084] to-[#9b6c22]" />
                    <span className="absolute bottom-0 right-0 h-6 w-6 border-l border-t border-[#3b2509] bg-gradient-to-tl from-[#f2d084] to-[#9b6c22]" />

                    {/* Brass lock with mechanical shake before unlocking */}
                    <motion.div
                      animate={
                        lockShaking
                          ? { rotate: [-14, 14, -10, 8, 0], x: [-2, 2, -2, 0] }
                          : boxOpen
                          ? { y: 4, rotate: -22, scale: 0.95 }
                          : { y: 0, rotate: 0, scale: 1 }
                      }
                      transition={{ duration: lockShaking ? 0.24 : 0.35 }}
                      className="absolute -top-3.5 left-1/2 z-40 flex h-10 w-9 -translate-x-1/2 items-center justify-center rounded-sm border border-[#4a300b] bg-gradient-to-b from-[#f7df9f] to-[#9a6b20] shadow-lg"
                    >
                      {boxOpen ? (
                        <LockOpen className="h-4 w-4 text-[#281509]" />
                      ) : (
                        <Lock className="h-4 w-4 text-[#281509]" />
                      )}
                    </motion.div>

                    {/* Engraved plate */}
                    <div className="relative z-10 mt-3 rounded-sm border border-[#d6a34b]/65 bg-[#231209]/90 px-6 py-2.5 shadow-inner">
                      <span className="font-display text-2xl tracking-wider text-[#f0d090] sm:text-3xl">
                        ABHISARGA ’27
                      </span>
                    </div>

                    <span className="relative z-10 mt-3 text-xl leading-none text-[#d6a34b]">★</span>
                    <span className="relative z-10 mt-1 font-mono text-[9px] font-bold tracking-[0.26em] text-[#d6a34b]/75 uppercase">
                      {boxOpen
                        ? "TRUNK UNLOCKED · SELECT A LETTER"
                        : "ARCHIVE NO. 027 · HANDLE WITH CURIOSITY"}
                    </span>
                  </motion.div>
                </div>
              </button>

              <div className="mx-auto mt-2 h-5 w-[88%] rounded-full bg-black/85 blur-xl" />
            </div>
          </div>

          {/* RIGHT — Title & Toggle */}
          <div ref={headingRef} className="text-center lg:col-span-5 lg:text-left">
            <p className="mb-word inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
              <Sparkles className="h-3.5 w-3.5 text-gold-bright" />
              Some Questions Deserve to Be Unlocked
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#f5e7cb] sm:text-6xl">
              <span className="mb-word inline-block">Unlock</span>{" "}
              <span className="mb-word inline-block">the</span>
              <span className="mb-word block italic text-gold-bright">Answers</span>
            </h1>
            <div className="mx-auto mt-4 h-[2px] w-28 bg-gradient-to-r from-[#8b1423] via-gold to-transparent lg:mx-0" />
            <p className="mb-word mt-5 font-serif text-base leading-relaxed text-cream/80 sm:text-lg">
              Lift the lid to unlock our most asked questions.
            </p>

            <div className="mb-word mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <button
                type="button"
                onClick={toggleBox}
                className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-8 py-3.5 text-xs text-charcoal shadow-[0_10px_28px_rgba(214,163,75,0.38)]"
              >
                {boxOpen ? "Close Box" : "Open Box"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="font-hand text-xl text-champagne/80">
                {boxOpen
                  ? `${readIds.length}/${MYSTERY_QUESTIONS.length} letters unsealed`
                  : "There’s more inside. Take a look."}
              </span>
            </div>
          </div>
        </div>

        {/* === SIGNATURE ANIMATION: 6 VINTAGE WAX-SEALED ENVELOPES EMERGING SEQUENTIALLY === */}
        <AnimatePresence>
          {boxOpen && (
            <motion.section
              key="faq-envelopes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 24, transition: { duration: 0.3 } }}
              transition={{ duration: 0.4 }}
              className="mt-16"
            >
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {MYSTERY_QUESTIONS.map((item, idx) => {
                  const isRead = readIds.includes(item.id);

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => openEnvelope(item.id)}
                      initial={{
                        opacity: 0,
                        y: -85,
                        x: item.emergeX,
                        scale: 0.68,
                        rotateX: -26,
                        rotateZ: item.restTilt * 2.1,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        x: 0,
                        scale: 1,
                        rotateX: 0,
                        rotateZ: item.restTilt,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 135,
                        damping: 16,
                        delay: idx * 0.1,
                      }}
                      whileHover={{
                        y: -12,
                        rotateZ: 0,
                        scale: 1.04,
                        transition: { type: "spring", stiffness: 320, damping: 20 },
                      }}
                      style={{
                        perspective: 900,
                        backgroundImage:
                          "radial-gradient(ellipse at 20% 20%, rgba(252,244,226,0.9) 0%, transparent 62%), repeating-linear-gradient(0deg, rgba(75,7,20,0.025) 0px, rgba(75,7,20,0.025) 1px, transparent 1px, transparent 5px)",
                      }}
                      className="group relative flex min-h-[192px] flex-col justify-between overflow-hidden rounded-[3px] border-2 border-[#b48952] bg-[#eedbb8] px-5 pt-14 pb-5 text-left text-charcoal shadow-[0_22px_48px_rgba(0,0,0,0.72)] transition-shadow hover:border-gold-bright hover:shadow-[0_28px_58px_rgba(0,0,0,0.82),0_0_26px_rgba(242,201,114,0.3)]"
                    >
                      {/* Realistic Triangular Envelope Top Flap */}
                      <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-16 border-b border-[#b48952]/55 shadow-sm"
                        style={{
                          clipPath: "polygon(0 0, 50% 96%, 100% 0)",
                          background: "linear-gradient(180deg, #e5cea4 0%, #d4b684 100%)",
                        }}
                      />

                      {/* Embossed Red Wax Seal at the flap tip */}
                      <div
                        className={`absolute left-1/2 top-[40px] z-20 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 font-mono text-[10px] font-black shadow-[0_4px_12px_rgba(0,0,0,0.45)] transition duration-300 group-hover:scale-110 ${
                          isRead
                            ? "border-gold/70 bg-[#5e101c] text-gold-bright opacity-80"
                            : "border-[#c9535c] bg-gradient-to-br from-[#a31b2b] via-[#7c111e] to-[#4f0913] text-[#f5e7cb]"
                        }`}
                      >
                        {String(item.id).padStart(2, "0")}
                      </div>

                      {/* Envelope Front Stamp */}
                      <div className="relative z-10 flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.22em] text-maroon/80 uppercase">
                        <span>{item.code}</span>
                        <span>{isRead ? "UNSEALED" : "SEALED"}</span>
                      </div>

                      <h3 className="relative z-10 mt-3 font-serif text-base font-extrabold leading-snug text-burgundy sm:text-lg">
                        {item.question}
                      </h3>

                      <span className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.2em] text-charcoal/70 uppercase transition group-hover:text-burgundy">
                        Break Seal &amp; Read <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Final Physical Vintage Stamp when all 6 letters are opened */}
              {allRead && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.45, rotate: -9 }}
                  animate={{ opacity: 1, scale: 1, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 250, damping: 18 }}
                  className="mt-14 text-center"
                >
                  <span className="inline-block rounded-sm border-2 border-dashed border-gold-bright/85 bg-burgundy/80 px-7 py-2.5 font-mono text-xs font-black tracking-[0.28em] text-gold-bright uppercase shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                    ★ ALL MYSTERIES UNLOCKED. ★
                  </span>
                </motion.div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* === GSAP 3D WAX SEAL BREAK → FLAP HINGE → TRI-FOLD PAPER MODAL === */}
      {activeQ && (
        <EnvelopeLetterModal
          question={activeQ}
          onClose={closeEnvelope}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  );
}
