"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, GripHorizontal, Scissors } from "lucide-react";
import {
  usePrefersReducedMotion,
  useSmoothScrollVelocity,
} from "@/hooks/useCinemaMotion";

gsap.registerPlugin(ScrollTrigger);

const FILM_FRAMES = [
  { src: "/images/abhisarga26/singer-live.jpg", label: "MUSIC", code: "01A" },
  { src: "/images/abhisarga26/shiva-dance-ensemble.jpg", label: "DANCE", code: "02A" },
  { src: "/images/abhisarga26/band-raag.jpg", label: "PRO SHOWS", code: "03A" },
  { src: "/images/abhisarga26/violinist-red.jpg", label: "CULTURE", code: "04A" },
  { src: "/images/abhisarga26/crowd-celebration.jpg", label: "CELEBRATION", code: "05A" },
  { src: "/images/iiit-sricity-campus.jpg", label: "IIIT SRI CITY", code: "06A" },
];

const FILM_FRAMES_BOTTOM = [
  { src: "/images/abhisarga26/mainstage-night.jpg", label: "STAGE LIGHTS", code: "07A" },
  { src: "/images/abhisarga26/bassist-stage.jpg", label: "LIVE BANDS", code: "08A" },
  { src: "/images/abhisarga26/classical-dancer-mid.jpg", label: "TRADITION", code: "09A" },
  { src: "/images/abhisarga26/pink-dance-crew.jpg", label: "CHOREOGRAPHY", code: "10A" },
  { src: "/images/abhisarga26/violinist-solo.jpg", label: "MELODY", code: "11A" },
  { src: "/images/abhisarga26/classical-dancer-top.jpg", label: "EXPRESSION", code: "12A" },
];

/**
 * THE GOLDEN TICKET — PHYSICAL EMBOSSED CINEMA ADMISSION TICKET
 * - Parting burgundy velvet curtains emerging directly from the Hero Phoenix spotlight
 * - Tactile grab-and-drag physics: ticket bends, casts a detached shifting shadow,
 *   catches moving specular foil sheen, and springs smoothly back to rest on release
 * - Physical perforation seam tear: stub bends in 3D, separates shadow, wobbles & settles
 * - Dual scroll-velocity-reactive 35mm film strips with live rebate frame numbers
 */
export function AboutPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const curtainLeftRef = useRef<HTMLDivElement | null>(null);
  const curtainRightRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const ticketWrapRef = useRef<HTMLDivElement | null>(null);
  const stubRef = useRef<HTMLDivElement | null>(null);
  const perfSeamRef = useRef<HTMLDivElement | null>(null);
  const filmStripRef = useRef<HTMLDivElement | null>(null);
  const filmStripReverseRef = useRef<HTMLDivElement | null>(null);

  const [stubDetached, setStubDetached] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [foilPos, setFoilPos] = useState({ x: 50, y: 50, hovered: false });
  const dragOriginRef = useRef<{ x: number; y: number } | null>(null);
  const reduced = usePrefersReducedMotion();

  // Shared scroll velocity for energetic film-strip inertia
  const { smoothVelocity } = useSmoothScrollVelocity();
  const stripSkew = useTransform(smoothVelocity, [-2400, 0, 2400], [-3.2, 0, 3.2]);
  const stripGlowOpacity = useTransform(
    smoothVelocity,
    [-2200, 0, 2200],
    [0.85, 0.16, 0.85]
  );

  // Combined hover tilt + physical grab-drag spring state
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const sx = useSpring(rawX, { stiffness: 170, damping: 24 });
  const sy = useSpring(rawY, { stiffness: 170, damping: 24 });
  const sDragX = useSpring(dragX, { stiffness: 210, damping: 18, mass: 0.7 });
  const sDragY = useSpring(dragY, { stiffness: 210, damping: 18, mass: 0.7 });

  const tiltY = useTransform([sx, sDragX], ([px, dx]) => (px as number) * 11 + (dx as number) * 0.14);
  const tiltX = useTransform([sy, sDragY], ([py, dy]) => -(py as number) * 9 - (dy as number) * 0.12);
  const shadowX = useTransform([sx, sDragX], ([px, dx]) => -(px as number) * 28 + (dx as number) * 0.55);
  const shadowY = useTransform([sy, sDragY], ([py, dy]) => 28 - (py as number) * 16 + (dy as number) * 0.55);
  const ticketShadow = useMotionTemplate`${shadowX}px ${shadowY}px 62px rgba(0, 0, 0, 0.86)`;

  const onTicketMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
    setFoilPos({ x: nx * 100, y: ny * 100, hovered: true });

    if (dragOriginRef.current) {
      // Gentle physical drag resistance so the ticket feels weighty in hand
      const dx = (e.clientX - dragOriginRef.current.x) * 0.42;
      const dy = (e.clientY - dragOriginRef.current.y) * 0.36;
      dragX.set(Math.max(-96, Math.min(96, dx)));
      dragY.set(Math.max(-52, Math.min(52, dy)));
    }
  };

  const onTicketPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow normal button/link clicks inside the ticket without hijacking
    if ((e.target as HTMLElement).closest("a, button, [role='button']")) return;
    dragOriginRef.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const releaseDrag = () => {
    dragOriginRef.current = null;
    setDragging(false);
    dragX.set(0);
    dragY.set(0);
  };

  const onTicketLeave = () => {
    if (!dragOriginRef.current) {
      rawX.set(0);
      rawY.set(0);
      setFoilPos((p) => ({ ...p, hovered: false }));
    }
  };

  // GSAP ScrollTrigger — Curtains part + ticket approaches + stub begins tearing + dual film velocity
  useEffect(() => {
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 35%",
            scrub: 0.85,
          },
        });

        // A: Velvet curtains part wide as the Phoenix spotlight illuminates the center
        tl.fromTo(
          curtainLeftRef.current,
          { xPercent: 0 },
          { xPercent: -78, ease: "power2.inOut" },
          0
        )
          .fromTo(
            curtainRightRef.current,
            { xPercent: 0 },
            { xPercent: 78, ease: "power2.inOut" },
            0
          )
          .fromTo(
            spotlightRef.current,
            { opacity: 0.25, scale: 0.82 },
            { opacity: 1, scale: 1.08, ease: "power2.out" },
            0
          )
          // B: Physical ticket drifts cleanly toward the viewer
          .fromTo(
            ticketWrapRef.current,
            { scale: 0.84, y: 34, rotateY: -9, rotateX: 5 },
            { scale: 1, y: 0, rotateY: 0, rotateX: 0, ease: "power2.out" },
            0.05
          )
          // C: Perforation seam widens & begins to deform
          .fromTo(
            perfSeamRef.current,
            { scaleY: 0.94, opacity: 0.45 },
            { scaleY: 1.06, opacity: 1, ease: "power1.inOut" },
            0.42
          )
          // D: Crimson stub physically bends, detaches, and separates shadow
          .fromTo(
            stubRef.current,
            { x: 0, y: 0, rotate: 0, rotateY: 0 },
            { x: 34, y: -14, rotate: 8.5, rotateY: -12, ease: "power2.inOut" },
            0.52
          );

        // E: Horizontal dual 35mm strips glide in OPPOSITE directions with subtle scroll speed scrub
        if (filmStripRef.current) {
          gsap.fromTo(
            filmStripRef.current,
            { xPercent: 10 },
            {
              xPercent: -28,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            }
          );
        }
        if (filmStripReverseRef.current) {
          gsap.fromTo(
            filmStripReverseRef.current,
            { xPercent: -28 },
            {
              xPercent: 10,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            }
          );
        }
      });

      // Lightweight mobile entrance
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ticketWrapRef.current,
          { opacity: 0.7, y: 28, scale: 0.95 },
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
  }, [reduced]);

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
            "radial-gradient(ellipse at 50% 42%, rgba(242,201,114,0.28) 0%, rgba(105,13,28,0.2) 38%, rgba(12,8,7,0.96) 76%)",
        }}
        aria-hidden="true"
      />

      {/* Ambient brushed-gold cinema reels peeking behind both velvet curtains */}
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
      <div
        className="pointer-events-none absolute -right-20 top-24 hidden h-56 w-56 overflow-hidden rounded-full opacity-25 drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] lg:block"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/realistic-reel.jpg"
          alt=""
          className="h-full w-full scale-[1.09] animate-spin-slow object-cover"
          style={{ animationDirection: "reverse" }}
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
          opacity: 0.78,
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
          opacity: 0.78,
        }}
        aria-hidden="true"
      />

      {/* Top Editorial Micro-Header */}
      <div className="relative z-20 mx-auto mb-8 flex max-w-6xl items-center justify-between px-6 text-[10px] font-bold tracking-[0.28em] text-champagne/80 uppercase">
        <span>✦ SCENE 02 · ABHISARGA ’27</span>
        <span className="hidden items-center gap-2 sm:inline-flex">
          <GripHorizontal className="h-3.5 w-3.5 text-gold" />
          {stubDetached ? "PORTAL OPEN • PROJECTOR ENGAGED" : "PREMIERE ADMISSION PASS"}
        </span>
      </div>

      {/* === THE OVERSIZED PHYSICAL GOLDEN TICKET === */}
      <div
        className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
        style={{ perspective: 1350 }}
      >
        {/* === WORLD-RIPPING PORTAL LIGHT RIFT (opens directly behind the torn perforation!) === */}
        <motion.div
          animate={
            stubDetached
              ? { opacity: 1, scaleX: 1, scaleY: 1 }
              : { opacity: 0, scaleX: 0.08, scaleY: 0.6 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -inset-y-12 right-[170px] z-0 hidden w-44 items-center justify-center md:flex lg:right-[192px]"
          aria-hidden="true"
        >
          {/* Blazing vertical slit of projector light tearing open the website backdrop */}
          <div
            className="h-full w-full blur-xl"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,210,115,0.45) 35%, rgba(255,248,220,0.95) 50%, rgba(255,210,115,0.45) 65%, transparent 100%)",
            }}
          />
          {/* Hidden 35mm reel peeking through the ripped doorway */}
          <motion.img
            src="/assets/realistic-reel.jpg"
            alt=""
            animate={{ rotate: stubDetached ? 360 : 0 }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
            className="absolute h-28 w-28 rounded-full border-2 border-gold-bright/80 object-cover opacity-85 shadow-[0_0_40px_rgba(255,222,135,0.9)]"
            draggable={false}
          />
        </motion.div>
        <div
          ref={ticketWrapRef}
          data-cinema-drag
          onPointerMove={onTicketMove}
          onPointerDown={onTicketPointerDown}
          onPointerUp={releaseDrag}
          onPointerCancel={releaseDrag}
          onPointerLeave={onTicketLeave}
          className={`relative mx-auto select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* Detached dynamic paper contact shadow reacting to hold/drag */}
          <motion.div
            style={{
              x: sDragX,
              y: sDragY,
              boxShadow: ticketShadow,
            }}
            className="pointer-events-none absolute inset-x-4 bottom-2 top-6 -z-10 rounded-sm bg-black/55"
            aria-hidden="true"
          />

          <motion.div
            style={{
              x: sDragX,
              y: sDragY,
              rotateX: tiltX,
              rotateY: tiltY,
              scale: dragging ? 1.025 : 1,
              transformStyle: "preserve-3d",
            }}
            className="flex flex-col items-stretch md:flex-row"
          >
            {/* LEFT + MIDDLE — Antique Cream Embossed Main Ticket Stock */}
            <div
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-t-sm border-2 border-[#b99156]/65 bg-[#ead7b2] p-7 text-charcoal shadow-[inset_0_0_0_1px_rgba(255,250,234,0.6),inset_0_2px_18px_rgba(75,7,20,0.08)] md:flex-row md:items-center md:gap-8 md:rounded-l-sm md:rounded-tr-none md:p-10 lg:p-12"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at 20% 20%, rgba(250,242,224,0.88) 0%, transparent 58%), radial-gradient(ellipse at 82% 78%, rgba(190,148,86,0.3) 0%, transparent 55%), repeating-linear-gradient(0deg, rgba(75,7,20,0.025) 0px, rgba(75,7,20,0.025) 1px, transparent 1px, transparent 4px)",
              }}
            >
              {/* Moving specular gold-foil light sheen across the embossed paper stock */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: foilPos.hovered || dragging ? 1 : 0.25,
                  background: `radial-gradient(420px circle at ${foilPos.x}% ${foilPos.y}%, rgba(255,252,235,0.42), rgba(214,163,75,0.12) 45%, transparent 72%)`,
                }}
                aria-hidden="true"
              />

              {/* Subtle embossed thickness edge highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#8e6426]/40 via-[#c9a15a]/70 to-[#8e6426]/40"
                aria-hidden="true"
              />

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

                {/* Red embossed admission stamp */}
                <motion.div
                  whileHover={{ rotate: -10, scale: 1.07 }}
                  className="mt-5 inline-flex -rotate-3 cursor-default items-center gap-2 rounded-sm border-2 border-dashed border-[#7c111e]/75 px-3 py-1 font-mono text-[9px] font-black tracking-[0.2em] text-[#7c111e] uppercase shadow-inner"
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

            {/* PHYSICAL PERFORATION TEAR SEAM (shows punched holes & stretching teeth when pulling) */}
            <div
              ref={perfSeamRef}
              className="ticket-perforation-v relative hidden w-2.5 shrink-0 bg-[#e6d0a8] transition-all duration-300 md:block"
              style={{
                opacity: stubDetached ? 0.9 : 0.65,
                transform: stubDetached ? "scaleX(1.35)" : "scaleX(1)",
              }}
              aria-hidden="true"
            />

            {/* RIGHT PANEL — Detachable Deep Crimson Ticket Stub (outer GSAP scroll-tear, inner spring click-tear) */}
            <div ref={stubRef} className="md:w-[220px] md:shrink-0 lg:w-[240px]" style={{ transformStyle: "preserve-3d" }}>
              <motion.div
                onClick={() => setStubDetached((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setStubDetached((v) => !v);
                  }
                }}
                aria-label="Detachable Abhisarga '27 ticket stub — click to tear or reattach"
                animate={
                  stubDetached
                    ? {
                        x: 34,
                        y: -14,
                        rotate: 8.5,
                        rotateY: -12,
                        boxShadow: "18px 26px 42px rgba(0,0,0,0.78), inset 0 0 30px rgba(0,0,0,0.35)",
                      }
                    : {
                        x: 0,
                        y: 0,
                        rotate: 0,
                        rotateY: 0,
                        boxShadow: "0px 0px 0px rgba(0,0,0,0), inset 0 0 30px rgba(0,0,0,0.35)",
                      }
                }
                transition={{ type: "spring", stiffness: 210, damping: 14, mass: 0.9 }}
                whileHover={stubDetached ? { rotate: 10, x: 38 } : { x: 8, rotate: 2.2 }}
                className="group relative flex h-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-b-sm border-t-2 border-dashed border-[#ead7b2]/70 bg-gradient-to-b from-[#8b1423] via-[#6e0f1c] to-[#4f0913] px-6 py-7 text-center text-[#f3e1bd] md:rounded-r-sm md:rounded-bl-none md:border-l-2 md:border-t-0"
              >
              {/* Subtle moving sheen on crimson stub */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(125deg, transparent 22%, rgba(255,232,165,0.22) 48%, transparent 72%)",
                }}
                aria-hidden="true"
              />

              {/* Scalloped right edge notches */}
              <span className="pointer-events-none absolute -right-3 top-[24%] hidden h-6 w-6 rounded-full bg-[#0c0807] md:block" />
              <span className="pointer-events-none absolute -right-3 bottom-[24%] hidden h-6 w-6 rounded-full bg-[#0c0807] md:block" />

              {/* Ornamental 8-point starburst emblem */}
              <div className="text-3xl leading-none text-gold-bright transition-transform duration-500 group-hover:rotate-45">
                ✦
              </div>

              <div className="my-4">
                <p className="font-mono text-[9px] font-bold tracking-[0.26em] text-champagne/80 uppercase">
                  {stubDetached ? "STUB TORN · ADMITTED" : "Admit One"}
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
              <span className="mt-2 inline-flex items-center gap-1 font-mono text-[8px] tracking-[0.22em] text-champagne/75 uppercase">
                <Scissors className="h-2.5 w-2.5 text-gold-bright" />
                {stubDetached ? "REATTACH STUB" : "TEAR STUB"}
              </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Subtle world state shift: tearing the ticket brightens the ambient reel speed */}
        <motion.div
          animate={{ opacity: stubDetached ? 1 : 0 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none mx-auto mt-5 flex max-w-md items-center justify-center gap-3 font-mono text-[9px] font-bold tracking-[0.28em] text-gold-bright uppercase"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
          <span>✦ ADMITTED · REEL UNLOCKED ✦</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>
      </div>

      {/* === DUAL OPPOSITE-DIRECTION SCROLL-VELOCITY 35MM FILM STRIPS === */}
      <div className="relative z-20 mt-10 space-y-3">
        {/* Top strip — accelerates & subtly tilts with scroll velocity */}
        <div className="relative overflow-hidden border-y-2 border-gold/35 bg-[#140e0d] py-3">
          <motion.div
            style={{ opacity: stripGlowOpacity }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-gold/18 to-transparent"
            aria-hidden="true"
          />
          <motion.div style={{ skewX: stripSkew }}>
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
                    className="object-cover sepia-[0.22] transition duration-500 group-hover:scale-105 group-hover:sepia-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute right-2 top-1.5 font-mono text-[8px] font-bold tracking-widest text-gold-bright/70">
                    {frame.code}
                  </span>
                  <span className="absolute bottom-2 left-2.5 font-mono text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase">
                    {frame.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom strip — opposite direction, velocity-reactive */}
        <div className="relative overflow-hidden border-y-2 border-gold/35 bg-[#140e0d] py-3">
          <motion.div
            style={{ opacity: stripGlowOpacity }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-gold/16 to-transparent"
            aria-hidden="true"
          />
          <motion.div style={{ skewX: stripSkew }}>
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
                    className="object-cover sepia-[0.22] transition duration-500 group-hover:scale-105 group-hover:sepia-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute right-2 top-1.5 font-mono text-[8px] font-bold tracking-widest text-gold-bright/70">
                    {frame.code}
                  </span>
                  <span className="absolute bottom-2 left-2.5 font-mono text-[9px] font-bold tracking-[0.22em] text-gold-bright uppercase">
                    {frame.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
