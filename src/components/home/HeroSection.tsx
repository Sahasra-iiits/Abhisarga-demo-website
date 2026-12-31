"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { MagneticTicket } from "@/components/motion/CinemaMotion";
import { usePrefersReducedMotion } from "@/hooks/useCinemaMotion";

gsap.registerPlugin(ScrollTrigger);

// Leaner dust count (12 instead of 20) keeps golden atmosphere while cutting GPU overdraw
const DUST_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 8) % 92}%`,
  top: `${(i * 23 + 11) % 86}%`,
  size: (i % 3) + 2,
  delay: (i % 5) * 0.7,
  duration: 5.5 + (i % 4) * 1.4,
  depth: (i % 3) + 1,
}));

const PHOENIX_FRAME_COUNT = 9;
const PHOENIX_FRAMES = Array.from(
  { length: PHOENIX_FRAME_COUNT },
  (_, i) => `/assets/phoenix-frames/frame-${i}.png`
);

const TITLE_LETTERS = ["A", "B", "H", "I", "S", "A", "R", "G", "A"];

// Controlled golden explosion fragments originating from Phoenix peak arc
const EXPLOSION_SHARDS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.14;
  const dist = 120 + (i % 5) * 62;
  const kind: "feather" | "film" | "spark" =
    i % 4 === 0 ? "film" : i % 3 === 0 ? "feather" : "spark";
  return {
    id: i,
    kind,
    burstX: Math.cos(angle) * dist,
    burstY: Math.sin(angle) * dist * 0.72,
    // After bursting outward, fragments curve downward and converge into the spotlight beam
    convergeX: ((i % 9) - 4) * 26,
    convergeY: 260 + (i % 4) * 48,
    rot: (i % 2 === 0 ? 1 : -1) * (90 + (i % 5) * 45),
    scale: kind === "film" ? 1.15 : kind === "feather" ? 1.25 : 0.9,
  };
});

/**
 * HERO — HOLY SHIT #1:
 * 1. Multi-depth 3D theatre camera dolly push (auditorium, velvet proscenium, balcony silhouette, spotlights, dust)
 * 2. Z-Depth Typography Explosion: each letter of A-B-H-I-S-A-R-G-A splits cleanly into depth around the camera
 * 3. Phoenix Flight → Controlled Golden Explosion → Curving Spotlight Cone that opens AboutPreview's curtains
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgDollyRef = useRef<HTMLDivElement | null>(null);
  const fgSilhouetteRef = useRef<HTMLDivElement | null>(null);
  const titleMetaRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const perchedRef = useRef<HTMLSpanElement | null>(null);
  const flyingPhoenixRef = useRef<HTMLDivElement | null>(null);
  const phoenixImgRef = useRef<HTMLImageElement | null>(null);
  const frameIdxRef = useRef<number>(2);
  const trailRibbonRef = useRef<HTMLDivElement | null>(null);
  const burstFlashRef = useRef<HTMLDivElement | null>(null);
  const shardRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const secondRevealRef = useRef<HTMLDivElement | null>(null);
  const secondReelRef = useRef<HTMLImageElement | null>(null);
  const frameCounterRef = useRef<HTMLSpanElement | null>(null);
  const cueDotRef = useRef<HTMLDivElement | null>(null);
  const lastFrameNumRef = useRef<number>(1);
  const beamLeftRef = useRef<HTMLDivElement | null>(null);
  const beamRightRef = useRef<HTMLDivElement | null>(null);
  const dustRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const [introBoost, setIntroBoost] = useState(false);
  const reduced = usePrefersReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 110, damping: 22, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 22, mass: 0.5 });

  // GPU-only spotlight position (zero React re-renders on mouse move!)
  const spotX = useTransform(springX, [-0.5, 0.5], [0, 100]);
  const spotY = useTransform(springY, [-0.5, 0.5], [0, 100]);
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${spotX}% ${spotY}%, rgba(242,201,114,0.24), transparent 65%)`;

  const bgX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const bgY = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const bgRotateY = useTransform(springX, [-0.5, 0.5], [-2.8, 2.8]);
  const bgRotateX = useTransform(springY, [-0.5, 0.5], [2.2, -2.2]);

  const fgX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const fgY = useTransform(springY, [-0.5, 0.5], [-7, 7]);

  useEffect(() => {
    const onIntroComplete = () => {
      setIntroBoost(true);
      window.setTimeout(() => setIntroBoost(false), 1200);
    };
    window.addEventListener("abhisarga:intro-complete", onIntroComplete);
    return () => window.removeEventListener("abhisarga:intro-complete", onIntroComplete);
  }, []);

  // Defer desktop Phoenix frame preloading so initial hero paint stays instant
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    const t = window.setTimeout(() => {
      PHOENIX_FRAMES.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
    }, 650);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=125%",
            pin: true,
            anticipatePin: 1,
            scrub: 0.55,
            onUpdate: (self) => {
              // Mutate img src directly on the DOM ref — ZERO React re-renders during scroll!
              const nextIdx =
                self.progress > 0.04
                  ? Math.floor(self.progress * PHOENIX_FRAME_COUNT * 4.0) %
                    PHOENIX_FRAME_COUNT
                  : 2;
              if (nextIdx !== frameIdxRef.current && phoenixImgRef.current) {
                frameIdxRef.current = nextIdx;
                phoenixImgRef.current.src = PHOENIX_FRAMES[nextIdx];
              }
              // Non-linear 35mm frame counter: slow Frames 01→15 (0.00–0.75), brisk Frames 15→20 (0.75–1.00)
              const p = self.progress;
              const frameNum =
                p <= 0.75
                  ? Math.min(15, Math.max(1, 1 + Math.round((p / 0.75) * 14)))
                  : Math.min(20, Math.max(15, 15 + Math.round(((p - 0.75) / 0.25) * 5)));
              if (frameNum !== lastFrameNumRef.current && frameCounterRef.current) {
                lastFrameNumRef.current = frameNum;
                frameCounterRef.current.textContent = String(frameNum).padStart(2, "0");
              }
            },
          },
        });

        // Camera dolly push forward through the theatre
        tl.to(bgDollyRef.current, { scale: 1.28, yPercent: 7, ease: "none" }, 0)
          .to(
            fgSilhouetteRef.current,
            { scale: 1.62, yPercent: 20, opacity: 0, ease: "power1.in" },
            0
          )
          .to(beamLeftRef.current, { rotate: 18, opacity: 0.92, scaleY: 1.15, ease: "none" }, 0)
          .to(beamRightRef.current, { rotate: -18, opacity: 0.92, scaleY: 1.15, ease: "none" }, 0);

        // TYPOGRAPHY Z-DEPTH EXPLOSION: individual letters fly past or recede behind the camera
        letterRefs.current.forEach((el, i) => {
          if (!el) return;
          const centerOffset = i - 4; // -4..+4
          const flyOut = Math.abs(centerOffset) >= 2;
          tl.to(
            el,
            {
              x: centerOffset * (flyOut ? 92 : 34),
              y: -38 - Math.abs(centerOffset) * 28,
              scale: flyOut ? 1.55 : 0.72,
              rotate: centerOffset * 9,
              opacity: 0,
              ease: "power2.in",
              duration: 0.34,
            },
            0.04 + Math.abs(centerOffset) * 0.014
          );
        });

        tl.to(
          titleMetaRef.current,
          { y: -42, opacity: 0, scale: 0.92, ease: "power2.in", duration: 0.24 },
          0.06
        )
          .to(
            perchedRef.current,
            { opacity: 0, scale: 0.85, y: -22, ease: "power1.out", duration: 0.08 },
            0.08
          )
          // Flying Phoenix launches from the "A" and sweeps up toward center peak
          .fromTo(
            flyingPhoenixRef.current,
            { xPercent: -48, yPercent: 4, scale: 0.54, rotate: -14, opacity: 0 },
            {
              opacity: 1,
              xPercent: -2,
              yPercent: -6,
              scale: 1.02,
              rotate: -2,
              ease: "power2.out",
              duration: 0.24,
            },
            0.1
          )
          // Peak hold & energy build (transform & opacity only — zero expensive scroll blur/drop-shadow!)
          .to(
            flyingPhoenixRef.current,
            {
              xPercent: 8,
              yPercent: 2,
              scale: 1.18,
              rotate: 4,
              ease: "power2.in",
              duration: 0.2,
            },
            0.34
          )
          // Golden trail follows takeoff
          .fromTo(
            trailRibbonRef.current,
            { scaleX: 0, opacity: 0, rotate: -4 },
            { scaleX: 1, opacity: 0.95, rotate: 0, ease: "power2.out", duration: 0.3 },
            0.14
          )
          .to(trailRibbonRef.current, { opacity: 0, scaleY: 2.8, duration: 0.22 }, 0.48)
          // === CONTROLLED PHOENIX EXPLOSION (0.72 → 0.80, fast payoff after Frame 15) ===
          .to(
            flyingPhoenixRef.current,
            {
              scale: 1.48,
              opacity: 0,
              ease: "power3.out",
              duration: 0.1,
            },
            0.72
          )
          .fromTo(
            burstFlashRef.current,
            { opacity: 0, scale: 0.3 },
            { opacity: 1, scale: 1.65, ease: "power3.out", duration: 0.07 },
            0.72
          )
          .to(
            burstFlashRef.current,
            { opacity: 0, scale: 2.6, ease: "power2.out", duration: 0.16 },
            0.79
          );

        // === SECOND REVEAL: rises smoothly through slow phase (0.38 → 0.72) ===
        tl.fromTo(
          secondRevealRef.current,
          { opacity: 0, scale: 0.84, y: 26 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: "power3.out",
            duration: 0.34,
          },
          0.38
        ).fromTo(
          secondReelRef.current,
          { rotate: -18, scale: 0.86, opacity: 0 },
          { rotate: 42, scale: 1.05, opacity: 0.24, ease: "none", duration: 0.62 },
          0.38
        );

        // Fast shard burst & fade-out across Frames 15 → 24 (0.72 → 0.96)
        shardRefs.current.forEach((el, i) => {
          if (!el) return;
          const s = EXPLOSION_SHARDS[i];
          tl.fromTo(
            el,
            { x: 0, y: 0, scale: 0.18, opacity: 0, rotate: 0 },
            {
              x: s.burstX,
              y: s.burstY,
              scale: s.scale,
              opacity: 1,
              rotate: s.rot,
              ease: "power3.out",
              duration: 0.12,
            },
            0.72
          ).to(
            el,
            {
              x: s.burstX * 1.25,
              y: s.burstY * 1.25,
              scale: s.scale * 0.5,
              opacity: 0,
              rotate: s.rot * 1.35,
              ease: "power2.in",
              duration: 0.13,
            },
            0.84
          );
        });

        // Quick cinema changeover cue-dot right as Frame 24 completes
        tl.fromTo(
          cueDotRef.current,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1.15, ease: "power2.out", duration: 0.06 },
          0.9
        ).to(
          cueDotRef.current,
          { opacity: 0.25, scale: 0.9, ease: "power1.inOut", duration: 0.04 },
          0.96
        );

        dustRefs.current.forEach((node, i) => {
          if (!node) return;
          const depth = DUST_PARTICLES[i]?.depth ?? 1;
          tl.to(
            node,
            {
              y: -depth * 74,
              scale: 1 + depth * 0.28,
              opacity: depth === 3 ? 0.92 : 0.55,
              ease: "none",
            },
            0
          );
        });
      });

      // Mobile controlled camera push
      mm.add("(max-width: 767px)", () => {
        gsap.to(bgDollyRef.current, {
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
        gsap.to(titleMetaRef.current, {
          y: -44,
          opacity: 0.15,
          ease: "power1.in",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reduced]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1300 }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#120608] pt-14"
    >
      {/* Seamless brightness settle right after interactive Torch Loader dismisses */}
      <motion.div
        initial={false}
        animate={{ opacity: introBoost ? 0.52 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-[120] bg-[radial-gradient(circle_at_50%_40%,#fff2c2_0%,rgba(242,193,94,0.45)_38%,transparent_72%)]"
        aria-hidden="true"
      />

      {/* DEPTH 1: Auditorium Backdrop + Scroll Camera Dolly */}
      <div
        ref={bgDollyRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          style={{
            x: bgX,
            y: bgY,
            rotateX: bgRotateX,
            rotateY: bgRotateY,
            scale: 1.04,
          }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/cinematic/hero/hero-auditorium.jpg"
            alt="Luxurious vintage Indian cinema premiere auditorium backdrop"
            fill
            priority
            className="object-cover object-top opacity-78 brightness-[1.16] contrast-[1.1] saturate-[1.1]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(20,4,8,0.08) 0%, rgba(20,4,8,0.32) 64%, rgba(11,5,6,0.74) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 18%, rgba(242,201,114,0.22) 0%, transparent 55%)",
            }}
          />
        </motion.div>
      </div>

      {/* Interactive golden cursor spotlight (GPU motion value — 0 re-renders!) */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />

      {/* Sweeping volumetric theatre spotlights */}
      <div
        ref={beamLeftRef}
        className="pointer-events-none absolute -top-28 left-[10%] h-[140%] w-72 origin-top bg-gradient-to-b from-gold-bright/26 via-gold/8 to-transparent blur-2xl"
        style={{ transform: "rotate(-12deg)" }}
        aria-hidden="true"
      />
      <div
        ref={beamRightRef}
        className="pointer-events-none absolute -top-28 right-[10%] h-[140%] w-72 origin-top bg-gradient-to-b from-champagne/22 via-gold/7 to-transparent blur-2xl"
        style={{ transform: "rotate(12deg)" }}
        aria-hidden="true"
      />

      {/* Multi-plane golden dust motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {DUST_PARTICLES.map((p, idx) => (
          <span
            key={p.id}
            ref={(el) => {
              dustRefs.current[idx] = el;
            }}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            className="absolute will-change-transform"
          >
            <motion.span
              animate={{ y: [-14, 14, -14], opacity: [0.18, 0.78, 0.18] }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
              className="block h-full w-full rounded-full bg-gold-bright shadow-[0_0_9px_#F2C972]"
            />
          </span>
        ))}
      </div>

      {/* Foreground soft side-drape feathering (no hard bottom black band!) */}
      <div
        ref={fgSilhouetteRef}
        className="pointer-events-none absolute inset-0 z-[8] will-change-transform"
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 left-0 w-16 sm:w-28 md:w-36"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,3,5,0.92) 0%, rgba(42,5,12,0.48) 52%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-16 sm:w-28 md:w-36"
          style={{
            background:
              "linear-gradient(270deg, rgba(10,3,5,0.92) 0%, rgba(42,5,12,0.48) 52%, transparent 100%)",
          }}
        />
      </div>

      {/* === GOLDEN FLIGHT TRAIL RIBBON === */}
      <div
        ref={trailRibbonRef}
        style={{
          opacity: 0,
          transformOrigin: "left center",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(242,201,114,0.34) 24%, rgba(255,232,162,0.85) 62%, rgba(255,248,220,0.95) 85%, transparent 100%)",
        }}
        className="pointer-events-none absolute left-[18%] top-[44%] z-[18] hidden h-10 w-[44%] rounded-full blur-lg md:block"
        aria-hidden="true"
      />

      {/* === PHOENIX PEAK TRANSFORMATION STAGE (CENTERED INSIDE PINNED HERO) === */}
      <div
        className="pointer-events-none absolute left-1/2 top-[46%] z-30 hidden -translate-x-1/2 -translate-y-1/2 md:block"
        aria-hidden="true"
      >
        {/* Flying 9-frame ticket-carrying Phoenix */}
        <div
          ref={flyingPhoenixRef}
          style={{ opacity: 0 }}
          className="relative h-[270px] w-[320px] will-change-transform lg:h-[310px] lg:w-[360px]"
        >
          <div
            className="absolute inset-6 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,222,135,0.6) 0%, rgba(214,132,42,0.22) 55%, transparent 78%)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={phoenixImgRef}
            src={PHOENIX_FRAMES[2]}
            alt=""
            className="relative z-10 h-full w-full select-none object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
            draggable={false}
          />
        </div>

        {/* Peak Explosion Flash */}
        <div
          ref={burstFlashRef}
          style={{
            opacity: 0,
            background:
              "radial-gradient(circle, #fffef5 0%, rgba(255,226,142,0.85) 35%, rgba(214,132,42,0.3) 62%, transparent 80%)",
          }}
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl"
        />

        {/* 24 Meaningful Golden Fragments: film shards, feathers & sparks bursting outward */}
        <div className="absolute left-1/2 top-1/2">
          {EXPLOSION_SHARDS.map((s, i) => (
            <span
              key={s.id}
              ref={(el) => {
                shardRefs.current[i] = el;
              }}
              style={{ opacity: 0 }}
              className={
                s.kind === "film"
                  ? "absolute -left-3 -top-2 h-4 w-6 rounded-[1px] border border-[#fff2c2] bg-gradient-to-br from-[#5e2a10] via-[#b97724] to-[#261108] shadow-[0_0_16px_rgba(255,214,110,0.9)] will-change-transform"
                  : s.kind === "feather"
                  ? "absolute -left-2 -top-4 h-7 w-2.5 rounded-full bg-gradient-to-b from-[#fff3c2] via-[#f2b850] to-[#9b2c1a] shadow-[0_0_14px_rgba(255,204,102,0.9)] will-change-transform"
                  : "absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-[#fff6d6] shadow-[0_0_16px_4px_rgba(242,201,114,0.95)] will-change-transform"
              }
            />
          ))}
        </div>
      </div>

      {/* === SECOND REVEAL: Premiere Crest emerging directly behind the soaring Phoenix === */}
      <div
        ref={secondRevealRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-[15] hidden flex-col items-center justify-center px-6 text-center will-change-transform md:flex"
        aria-hidden="true"
      >
        {/* Subtle rotating antique gold film reel watermark */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={secondReelRef}
          src="/assets/realistic-reel.jpg"
          alt=""
          style={{ opacity: 0 }}
          className="pointer-events-none absolute h-[340px] w-[340px] rounded-full object-cover mix-blend-screen will-change-transform lg:h-[420px] lg:w-[420px]"
          draggable={false}
        />

        {/* Soft warm halo behind text for crisp auditorium readability */}
        <div
          className="pointer-events-none absolute h-64 w-[560px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(18,5,8,0.72) 0%, rgba(75,7,20,0.34) 48%, transparent 76%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center">
          <p className="font-mono text-[11px] font-bold tracking-[0.38em] text-gold-bright uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            ✦ IIIT Sri City Presents ✦
          </p>
          <p className="mt-3 font-display text-4xl tracking-[0.06em] text-[#f6e4bf] drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)] lg:text-6xl">
            RETRO &amp; INDIAN CINEMA
          </p>
          <div className="mt-4 flex items-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-bright/80" />
            <span className="font-hand text-2xl text-gold-bright lg:text-3xl">
              Three Days. Endless Stories.
            </span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-bright/80" />
          </div>
          <div className="mt-5 inline-flex items-center gap-3 rounded-sm border border-gold/60 bg-burgundy/80 px-5 py-1.5 font-mono text-[11px] font-bold tracking-[0.26em] text-champagne uppercase shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
            <span>MARCH 11–13, 2027</span>
            <span className="text-gold-bright">•</span>
            <span>ABHISARGA ’27</span>
          </div>
        </div>
      </div>

      {/* Live 35mm Reel Frame Counter (top-left viewfinder, clear of bottom controls) */}
      <div
        className="pointer-events-none absolute left-6 top-24 z-40 hidden items-center gap-2 rounded-sm border border-gold/45 bg-black/55 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.22em] text-champagne uppercase backdrop-blur-sm md:flex"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold-bright shadow-[0_0_6px_#F2C972]" />
        <span>FRAME</span>
        <span ref={frameCounterRef} className="text-gold-bright">
          01
        </span>
        <span className="text-gold/60">/ 20</span>
      </div>

      {/* Classic Cinema Reel-Changeover Cue-Dot (top-right before unpinning) */}
      <div
        ref={cueDotRef}
        style={{ opacity: 0 }}
        className="pointer-events-none absolute right-10 top-24 z-40 hidden h-6 w-6 rounded-full border-2 border-[#fff3cb] bg-gold-bright shadow-[0_0_24px_8px_rgba(242,201,114,0.85)] md:block"
        aria-hidden="true"
      />

      {/* CENTER FOCAL TITLE & ACTIONS */}
      <div className="relative z-10 my-auto">
        <motion.div
          style={{ x: fgX, y: fgY }}
          className="mx-auto flex max-w-5xl flex-col items-center justify-center px-6 text-center"
        >
          <div
            className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(18,4,8,0.46) 0%, transparent 72%)",
            }}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14 }}
          >
            <p className="mb-3 font-hand text-2xl text-gold sm:mb-4 sm:text-3xl md:mb-5">
              Now Showing • Annual Techno-Cultural Fest
            </p>
            <div className="flex items-center justify-center">
              <h1 className="flex items-center font-display text-5xl leading-[0.98] tracking-wide drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)] sm:text-7xl md:text-8xl">
                {TITLE_LETTERS.map((ch, idx) => (
                  <span
                    key={`${ch}-${idx}`}
                    ref={(el) => {
                      letterRefs.current[idx] = el;
                    }}
                    className="relative inline-block will-change-transform"
                  >
                    <span className="gold-text-gradient">{ch}</span>
                    {idx === 0 && (
                      <span
                        ref={perchedRef}
                        className="pointer-events-none absolute left-[47%] top-[0.02em] z-20 -translate-x-[61%] -translate-y-[59%]"
                        style={{ width: "2.35em", height: "2.08em" }}
                      >
                        <motion.img
                          src="/assets/phoenix-perched.png"
                          alt="Abhisarga 2027 Phoenix perched on A"
                          animate={reduced ? undefined : { y: [0, -3, 0], rotate: [0, 1.4, 0] }}
                          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                          className="h-full w-full max-w-none select-none object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.85)]"
                          draggable={false}
                        />
                      </span>
                    )}
                  </span>
                ))}
              </h1>
            </div>
          </motion.div>

          <div ref={titleMetaRef} className="will-change-transform">
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              <span className="h-px w-10 bg-gold/60 sm:w-16" />
              <span className="font-decorative text-lg font-bold tracking-[0.28em] text-champagne sm:text-2xl">
                {SITE_CONFIG.year}
              </span>
              <span className="h-px w-10 bg-gold/60 sm:w-16" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mx-auto mt-5 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-sm border-2 border-gold/70 bg-burgundy/85 px-6 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm"
            >
              <span className="text-xs font-bold tracking-[0.28em] text-gold-bright uppercase sm:text-sm">
                {SITE_CONFIG.tagline}
              </span>
              <span className="hidden text-gold/60 sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-cream uppercase sm:text-sm">
                <Calendar className="h-3.5 w-3.5 text-gold" />
                {SITE_CONFIG.dates}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <MagneticTicket>
                <Link
                  href="/events"
                  className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-9 py-3.5 text-xs text-charcoal shadow-[0_12px_32px_rgba(214,163,75,0.42)]"
                >
                  <Ticket className="h-4 w-4" />
                  Register Now
                </Link>
              </MagneticTicket>
              <Link
                href="/sponsors"
                className="inline-flex items-center justify-center rounded-sm border border-gold/60 bg-charcoal/55 px-8 py-3.5 text-xs font-bold tracking-[0.2em] text-champagne uppercase backdrop-blur-sm transition hover:border-gold-bright hover:text-cream"
              >
                Sponsor the Fest
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.66 }}
              className="mt-6 flex items-center justify-center gap-2 text-[11px] tracking-[0.22em] text-champagne/75 uppercase"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>{SITE_CONFIG.location}</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
