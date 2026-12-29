"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FILM_FRAMES = [
  { src: "/images/abhisarga26/singer-live.jpg", label: "MUSIC" },
  { src: "/images/abhisarga26/shiva-dance-ensemble.jpg", label: "DANCE" },
  { src: "/images/abhisarga26/band-raag.jpg", label: "PRO SHOWS" },
  { src: "/images/abhisarga26/violinist-red.jpg", label: "CULTURE" },
  { src: "/images/abhisarga26/crowd-celebration.jpg", label: "CELEBRATION" },
  { src: "/images/iiit-sricity-campus.jpg", label: "IIIT SRI CITY" },
];

const FILM_FRAMES_BOTTOM = [
  { src: "/images/abhisarga26/mainstage-night.jpg", label: "STAGE LIGHTS" },
  { src: "/images/abhisarga26/bassist-stage.jpg", label: "LIVE BANDS" },
  { src: "/images/abhisarga26/classical-dancer-mid.jpg", label: "TRADITION" },
  { src: "/images/abhisarga26/pink-dance-crew.jpg", label: "CHOREOGRAPHY" },
  { src: "/images/abhisarga26/violinist-solo.jpg", label: "MELODY" },
  { src: "/images/abhisarga26/classical-dancer-top.jpg", label: "EXPRESSION" },
];

/**
 * CONCEPT: THE GOLDEN TICKET — A VINTAGE INDIAN CINEMA PREMIERE
 * - Parting burgundy velvet curtains on scroll (GSAP ScrollTrigger)
 * - Oversized 3-panel vintage admission ticket (cream body + detachable crimson stub)
 * - Scroll-scrubbed physical perforation tear detaching the right stub
 * - Smooth 3D pointer tilt on desktop + subtle rotating film reel & horizontal film strip
 */
export function AboutPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const curtainLeftRef = useRef<HTMLDivElement | null>(null);
  const curtainRightRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const ticketWrapRef = useRef<HTMLDivElement | null>(null);
  const stubRef = useRef<HTMLDivElement | null>(null);
  const filmStripRef = useRef<HTMLDivElement | null>(null);
  const filmStripReverseRef = useRef<HTMLDivElement | null>(null);

  const [stubDetached, setStubDetached] = useState(false);

  // Subtle 3D tilt following cursor inside the ticket area
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sx = useSpring(rawX, { stiffness: 160, damping: 24 });
  const sy = useSpring(rawY, { stiffness: 160, damping: 24 });
  const tiltY = useTransform(sx, [-0.5, 0.5], [-4.5, 4.5]);
  const tiltX = useTransform(sy, [-0.5, 0.5], [3.5, -3.5]);

  const onTicketMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onTicketLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop / tablet scroll-scrubbed choreography
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 35%",
            scrub: 0.9,
          },
        });

        // A: Velvet curtains part from center toward both sides
        tl.fromTo(
          curtainLeftRef.current,
          { xPercent: 0 },
          { xPercent: -72, ease: "power2.inOut" },
          0
        )
          .fromTo(
            curtainRightRef.current,
            { xPercent: 0 },
            { xPercent: 72, ease: "power2.inOut" },
            0
          )
          // Spotlight illuminates the center
          .fromTo(
            spotlightRef.current,
            { opacity: 0.2, scale: 0.85 },
            { opacity: 1, scale: 1.05, ease: "power2.out" },
            0
          )
          // B: Ticket approaches cleanly into view
          .fromTo(
            ticketWrapRef.current,
            { scale: 0.86, y: 24, rotateY: -8 },
            { scale: 1, y: 0, rotateY: 0, ease: "power2.out" },
            0.05
          )
          // C: Crimson detachable stub separates along the perforation seam
          .fromTo(
            stubRef.current,
            { x: 0, y: 0, rotate: 0 },
            { x: 28, y: -10, rotate: 7.5, ease: "power2.inOut" },
            0.55
          );

        // E: Horizontal film strips glide across in OPPOSITE directions with scroll
        if (filmStripRef.current) {
          gsap.fromTo(
            filmStripRef.current,
            { xPercent: 8 },
            {
              xPercent: -22,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
        if (filmStripReverseRef.current) {
          gsap.fromTo(
            filmStripReverseRef.current,
            { xPercent: -22 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
      });

      // Lighter mobile scroll entrance (zero heavy pinning)
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ticketWrapRef.current,
          { opacity: 0.65, y: 26, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-story"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0c0807] py-20 text-cream sm:py-24"
    >
      {/* Warm projector spotlight illuminating behind the Golden Ticket */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(214,163,75,0.22) 0%, rgba(105,13,28,0.18) 38%, rgba(12,8,7,0.96) 76%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient left-side brushed-gold cinema reel peeking behind curtain */}
      <div
        className="pointer-events-none absolute -left-16 top-16 hidden h-64 w-64 overflow-hidden rounded-full opacity-35 drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] lg:block"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/realistic-reel.jpg"
          alt=""
          className="h-full w-full scale-[1.09] animate-spin-slow object-cover"
          draggable={false}
        />
      </div>

      {/* Parting Left Burgundy Velvet Curtain */}
      <div
        ref={curtainLeftRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[36%] md:block"
        style={{
          background:
            "repeating-linear-gradient(90deg, #3c050e 0px, #5c0c19 26px, #290309 50px, #4b0714 78px)",
          boxShadow: "inset -36px 0 60px rgba(0,0,0,0.72), 18px 0 42px rgba(0,0,0,0.75)",
          opacity: 0.72,
        }}
        aria-hidden="true"
      />

      {/* Parting Right Burgundy Velvet Curtain */}
      <div
        ref={curtainRightRef}
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[36%] md:block"
        style={{
          background:
            "repeating-linear-gradient(90deg, #4b0714 0px, #290309 28px, #5c0c19 54px, #3c050e 82px)",
          boxShadow: "inset 36px 0 60px rgba(0,0,0,0.72), -18px 0 42px rgba(0,0,0,0.75)",
          opacity: 0.72,
        }}
        aria-hidden="true"
      />

      {/* Top Editorial Micro-Header */}
      <div className="relative z-20 mx-auto mb-8 flex max-w-6xl items-center justify-between px-6 text-[10px] font-bold tracking-[0.28em] text-champagne/80 uppercase">
        <span>✦ ABHISARGA ’27</span>
        <span className="hidden sm:inline">CULTURE • CREATIVITY • COMMUNITY</span>
      </div>

      {/* === THE OVERSIZED GOLDEN TICKET === */}
      <div
        className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        style={{ perspective: 1200 }}
      >
        <div
          ref={ticketWrapRef}
          onMouseMove={onTicketMove}
          onMouseLeave={onTicketLeave}
          className="relative mx-auto"
        >
          <motion.div
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
            className="flex flex-col items-stretch drop-shadow-[0_32px_68px_rgba(0,0,0,0.82)] md:flex-row"
          >
            {/* LEFT + MIDDLE — Antique Cream Parchment Main Ticket */}
            <div
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-t-sm border-2 border-[#b99156]/60 bg-[#ead7b2] p-7 text-charcoal md:flex-row md:items-center md:gap-8 md:rounded-l-sm md:rounded-tr-none md:p-10 lg:p-12"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at 20% 20%, rgba(250,242,224,0.85) 0%, transparent 58%), radial-gradient(ellipse at 82% 78%, rgba(190,148,86,0.28) 0%, transparent 55%), repeating-linear-gradient(0deg, rgba(75,7,20,0.025) 0px, rgba(75,7,20,0.025) 1px, transparent 1px, transparent 4px)",
              }}
            >
              {/* Scalloped left ticket edge notches */}
              <span className="pointer-events-none absolute -left-3 top-[22%] h-6 w-6 rounded-full bg-[#0c0807]" />
              <span className="pointer-events-none absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#0c0807]" />
              <span className="pointer-events-none absolute -left-3 bottom-[22%] h-6 w-6 rounded-full bg-[#0c0807]" />

              {/* Left Panel — Oversized ABHISARGA Title */}
              <div className="relative md:w-[46%] md:border-r md:border-dashed md:border-burgundy/40 md:pr-8">
                <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.24em] text-charcoal/70 uppercase">
                  <span>01 / 03</span>
                  <span className="font-mono text-maroon">PREMIERE EDITION</span>
                </div>

                <h2 className="mt-4 font-serif text-5xl font-extrabold leading-[0.95] tracking-tight text-charcoal sm:text-6xl">
                  About
                  <span className="block text-[#7c111e]">Abhisarga</span>
                </h2>

                <div className="mt-5 flex items-center gap-3">
                  <span className="text-[10px] font-extrabold tracking-[0.24em] text-charcoal/85 uppercase">
                    More Than a Fest
                  </span>
                  <span className="h-px flex-1 bg-charcoal/35" />
                </div>

                {/* Subtle red admission stamp (rotates gently on hover!) */}
                <motion.div
                  whileHover={{ rotate: -10, scale: 1.06 }}
                  className="mt-5 inline-flex -rotate-3 cursor-default items-center gap-2 rounded-sm border-2 border-dashed border-[#7c111e]/75 px-3 py-1 font-mono text-[9px] font-black tracking-[0.2em] text-[#7c111e] uppercase"
                >
                  <span>IIIT SRI CITY</span>
                  <span>•</span>
                  <span>EST. 2016</span>
                </motion.div>
              </div>

              {/* Middle Panel — Vintage Printed Story */}
              <div className="mt-7 md:mt-0 md:w-[54%] md:pl-2">
                <p className="text-[11px] font-extrabold tracking-[0.24em] text-[#7c111e] uppercase">
                  Your Invitation to Something Extraordinary
                </p>

                <p className="mt-3 font-serif text-sm leading-relaxed text-[#241612] sm:text-[15px]">
                  Abhisarga is the annual cultural festival of IIIT Sri City, a
                  celebration of creativity, expression and the vibrant spirit of our
                  campus.
                </p>

                <p className="mt-3 font-serif text-sm leading-relaxed text-[#241612] sm:text-[15px]">
                  From electrifying performances to artistic expressions and exciting
                  competitions, Abhisarga brings together different talents, passions
                  and people under one roof. It is where memories are created,
                  friendships grow and every individual gets a stage to shine.
                </p>

                <Link
                  href="#pro-shows"
                  className="group mt-6 inline-flex items-center gap-3 text-[11px] font-extrabold tracking-[0.22em] text-charcoal uppercase transition hover:text-[#7c111e]"
                >
                  <span>Explore More</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-cream transition duration-300 group-hover:translate-x-1 group-hover:bg-[#7c111e]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>

            {/* RIGHT PANEL — Detachable Deep Crimson Ticket Stub (scroll-torn + click-toggle!) */}
            <div
              ref={stubRef}
              onClick={() => setStubDetached((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setStubDetached((v) => !v);
                }
              }}
              aria-label="Detachable Abhisarga '27 ticket stub — click to tear/reattach"
              style={{
                transform: stubDetached ? "translate(24px, -10px) rotate(7deg)" : undefined,
              }}
              className="group relative flex cursor-pointer flex-col items-center justify-between overflow-hidden rounded-b-sm border-t-2 border-dashed border-[#ead7b2]/70 bg-gradient-to-b from-[#8b1423] via-[#6e0f1c] to-[#4f0913] px-6 py-7 text-center text-[#f3e1bd] shadow-[inset_0_0_30px_rgba(0,0,0,0.35)] transition-transform duration-500 md:w-[220px] md:shrink-0 md:rounded-r-sm md:rounded-bl-none md:border-l-2 md:border-t-0 lg:w-[240px]"
            >
              {/* Scalloped right edge notches */}
              <span className="pointer-events-none absolute -right-3 top-[24%] hidden h-6 w-6 rounded-full bg-[#0c0807] md:block" />
              <span className="pointer-events-none absolute -right-3 bottom-[24%] hidden h-6 w-6 rounded-full bg-[#0c0807] md:block" />

              {/* Ornamental 8-point starburst emblem */}
              <div className="text-3xl leading-none text-gold-bright transition-transform duration-500 group-hover:rotate-45">
                ✦
              </div>

              <div className="my-4">
                <p className="font-mono text-[9px] font-bold tracking-[0.26em] text-champagne/80 uppercase">
                  Admit One
                </p>
                <p className="mt-1 font-display text-lg tracking-wider text-cream">
                  ABHISARGA
                </p>
                <p className="font-serif text-4xl font-extrabold italic leading-none text-gold-bright">
                  ’27
                </p>
              </div>

              {/* Authentic vintage barcode stripes */}
              <div className="flex h-10 w-full items-stretch justify-center gap-[3px] opacity-85" aria-hidden="true">
                {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2, 1, 4, 1, 2, 3, 1].map((w, i) => (
                  <span
                    key={i}
                    style={{ width: w }}
                    className="h-full bg-[#f3e1bd]/90"
                  />
                ))}
              </div>
              <span className="mt-2 font-mono text-[8px] tracking-[0.22em] text-champagne/65 uppercase">
                Click stub to tear
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <p className="mt-7 text-center font-mono text-[10px] font-semibold tracking-[0.28em] text-champagne/60 uppercase">
          Scroll to Enter the Theatre ↓
        </p>
      </div>

      {/* === DUAL OPPOSITE-DIRECTION SCROLL-DRIVEN CINEMATIC FILM STRIPS === */}
      <div className="relative z-20 mt-10 space-y-3">
        {/* Top strip — scrolls LEFT on scroll */}
        <div className="overflow-hidden border-y-2 border-gold/30 bg-[#140e0d] py-3">
          <div ref={filmStripRef} className="flex w-max items-center gap-4 px-6">
            {[...FILM_FRAMES, ...FILM_FRAMES].map((frame, i) => (
              <div
                key={`${frame.label}-${i}`}
                className="group relative h-28 w-44 shrink-0 overflow-hidden rounded-[2px] border border-gold/35 bg-charcoal sm:h-32 sm:w-52"
              >
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  sizes="220px"
                  className="object-cover sepia-[0.2] transition duration-500 group-hover:scale-105 group-hover:sepia-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2.5 font-mono text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase">
                  {frame.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom strip — scrolls RIGHT (opposite direction) on scroll */}
        <div className="overflow-hidden border-y-2 border-gold/30 bg-[#140e0d] py-3">
          <div ref={filmStripReverseRef} className="flex w-max items-center gap-4 px-6">
            {[...FILM_FRAMES_BOTTOM, ...FILM_FRAMES_BOTTOM].map((frame, i) => (
              <div
                key={`rev-${frame.label}-${i}`}
                className="group relative h-28 w-44 shrink-0 overflow-hidden rounded-[2px] border border-gold/35 bg-charcoal sm:h-32 sm:w-52"
              >
                <Image
                  src={frame.src}
                  alt={frame.label}
                  fill
                  sizes="220px"
                  className="object-cover sepia-[0.2] transition duration-500 group-hover:scale-105 group-hover:sepia-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2.5 font-mono text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase">
                  {frame.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
