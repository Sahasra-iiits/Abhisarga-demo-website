"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { PhoenixMark } from "./PhoenixMark";

type IntroScene = "darkness" | "reveal" | "continue";

const STORAGE_KEY = "abhisarga_intro_seen";
const HINT_TEXT = "Your Cursor is the torch. Find the camera and click it to start";

/**
 * 3-Scene Interactive Cinematic Opening Experience
 *
 * Scene 1 — DARKNESS: GPU-smoothed vintage brass torch cursor illuminates a pitch-black screen.
 *                     Instruction types smoothly at the center, then glides seamlessly to bottom-right.
 *                     Move the torch to find the vintage 35mm cinema camera on the LEFT and click it.
 * Scene 2 — FLASH:    GSAP fires a lens flash, projects a volumetric light beam LEFT → RIGHT,
 *                     and reveals ABHISARGA 2027 + dates + venue on the RIGHT while keeping the camera fixed.
 * Scene 3 — CONTINUE: Simple Continue button fades in underneath the revealed title to enter the homepage.
 */
export function PhoenixLoader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [hasSeen, setHasSeen] = useState(false);
  const [scene, setScene] = useState<IntroScene>("darkness");
  const [hoveredCam, setHoveredCam] = useState(false);

  // Smooth typewriter state
  const [typedCount, setTypedCount] = useState(0);
  const [hintDocked, setHintDocked] = useState(false);

  // GPU-accelerated motion values for 60/120fps torch tracking (zero re-renders per mouse move!)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 320, damping: 32, mass: 0.35 });
  const smoothY = useSpring(rawY, { stiffness: 320, damping: 32, mass: 0.35 });

  // Natural hand-held velocity tilt: sweeping left/right subtly banks the torch
  const velX = useVelocity(smoothX);
  const rawTilt = useTransform(velX, [-1200, 1200], [16, -16]);
  const torchTilt = useSpring(rawTilt, { stiffness: 180, damping: 24 });

  // Dynamic GPU radial torch mask centered slightly ahead of the brass lens bezel
  const torchMask = useMotionTemplate`radial-gradient(circle 220px at ${smoothX}px ${smoothY}px, rgba(255,232,168,0.18) 0%, rgba(242,196,98,0.08) 32%, rgba(5,3,3,0.42) 56%, rgba(5,3,3,0.97) 88%)`;

  const flashRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const continueRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Initialize torch near center-right so the camera on the left awaits discovery
  const resetTorchPosition = useCallback(() => {
    if (typeof window === "undefined") return;
    const x = window.innerWidth * 0.68;
    const y = window.innerHeight * 0.48;
    rawX.set(x);
    rawY.set(y);
  }, [rawX, rawY]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHasSeen(seen);

    if (isHome && !seen && !reduced) {
      resetTorchPosition();
      setOpen(true);
      setScene("darkness");
    }
    setChecked(true);
  }, [isHome, resetTorchPosition]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  // Natural-cadence smooth typewriter at center → graceful glide to bottom-right
  useEffect(() => {
    if (!open || scene !== "darkness") return;
    setTypedCount(0);
    setHintDocked(false);

    let cancelled = false;
    let idx = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const typeNext = () => {
      if (cancelled) return;
      idx += 1;
      setTypedCount(idx);

      if (idx < HINT_TEXT.length) {
        const ch = HINT_TEXT[idx - 1];
        // Slight natural breathing pause after punctuation & spaces
        const delay = ch === "." ? 260 : ch === " " ? 38 : 28;
        timeoutId = setTimeout(typeNext, delay);
      } else {
        // Hold briefly at center so visitor reads it effortlessly, then glide to bottom-right
        timeoutId = setTimeout(() => {
          if (!cancelled) setHintDocked(true);
        }, 720);
      }
    };

    // Short initial beat so darkness registers before typing starts
    timeoutId = setTimeout(typeNext, 260);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [open, scene]);

  const dismiss = useCallback(() => {
    tlRef.current?.kill();
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, "1");
      window.dispatchEvent(new CustomEvent("abhisarga:intro-complete"));
    }
    setOpen(false);
    setHasSeen(true);
  }, []);

  const replay = useCallback(() => {
    tlRef.current?.kill();
    resetTorchPosition();
    setScene("darkness");
    setHoveredCam(false);
    setTypedCount(0);
    setHintDocked(false);
    setOpen(true);
  }, [resetTorchPosition]);

  // Smooth zero-render mouse & touch tracking
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scene !== "darkness") return;
    rawX.set(e.clientX);
    rawY.set(e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (scene !== "darkness" || e.touches.length === 0) return;
    rawX.set(e.touches[0].clientX);
    rawY.set(e.touches[0].clientY);
  };

  // Click camera → Scene 2 (GSAP flash → volumetric beam LEFT → RIGHT → reveal title) → Scene 3
  const activateCamera = () => {
    if (scene !== "darkness") return;
    setScene("reveal");
    setHoveredCam(false);

    requestAnimationFrame(() => {
      tlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => setScene("continue"),
      });

      if (flashRef.current) {
        tl.fromTo(
          flashRef.current,
          { opacity: 0, scale: 0.45 },
          { opacity: 1, scale: 1.55, duration: 0.16, ease: "power3.out" }
        ).to(flashRef.current, { opacity: 0.2, scale: 2.3, duration: 0.52, ease: "power2.out" });
      }

      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.9, ease: "power3.inOut" },
          "-=0.4"
        );
      }

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, x: 26, clipPath: "inset(0% 100% 0% 0%)" },
          {
            opacity: 1,
            x: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.9,
            ease: "power2.out",
          },
          "-=0.48"
        );
      }

      if (continueRef.current) {
        tl.fromTo(
          continueRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "+=0.1"
        );
      }

      tlRef.current = tl;
    });
  };

  return (
    <>
      {/* Instant solid dark cover on first paint of homepage to prevent any flash before session check */}
      {isHome && !checked && (
        <div className="fixed inset-0 z-[219] bg-[#050303]" aria-hidden="true" />
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            key="torch-intro"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.08,
              filter: "brightness(1.45)",
              transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
            }}
            onPointerMove={handlePointerMove}
            onTouchMove={handleTouchMove}
            className={`fixed inset-0 z-[220] overflow-hidden bg-[#050303] select-none ${
              scene === "darkness" ? "cursor-none" : "cursor-default"
            }`}
            role="dialog"
            aria-label="Abhisarga 2027 interactive opening experience"
          >
            {/* Subtle 35mm aperture frame header markings during reveal */}
            {scene !== "darkness" && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 0.72, y: 0 }}
                transition={{ duration: 0.55 }}
                className="pointer-events-none fixed inset-x-0 top-6 z-40 flex items-center justify-between px-8 font-mono text-[10px] font-bold tracking-[0.28em] text-champagne/80 uppercase"
                aria-hidden="true"
              >
                <span>● 35MM REEL 01</span>
                <span className="hidden sm:inline">PROJECTOR GATE ACTIVE</span>
                <span className="text-gold-bright">FRM 01A</span>
              </motion.div>
            )}

            {/* Floating golden dust motes revealed inside the projector beam */}
            {scene !== "darkness" && (
              <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
                {Array.from({ length: 16 }).map((_, i) => (
                  <motion.span
                    key={i}
                    style={{
                      left: `${18 + ((i * 19) % 72)}%`,
                      top: `${22 + ((i * 17) % 58)}%`,
                      width: (i % 3) + 1.5,
                      height: (i % 3) + 1.5,
                    }}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: [0, 0.78, 0.25], x: [0, 22, 42], y: [-6, 8, -4] }}
                    transition={{ duration: 4 + (i % 3), repeat: Infinity, delay: i * 0.14 }}
                    className="absolute rounded-full bg-gold-bright shadow-[0_0_10px_#F2C972]"
                  />
                ))}
              </div>
            )}
            {/* Stage layout: Camera fixed LEFT, Beam LEFT→RIGHT, Title RIGHT */}
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6 md:flex-row md:items-center md:justify-between md:px-14 lg:px-24">
              {/* LEFT — Vintage 35mm Cinema Camera facing RIGHT */}
              <div className="relative z-20 flex shrink-0 items-center justify-center md:w-[34%]">
                <button
                  type="button"
                  onClick={activateCamera}
                  onMouseEnter={() => setHoveredCam(true)}
                  onMouseLeave={() => setHoveredCam(false)}
                  disabled={scene !== "darkness"}
                  aria-label="Click the vintage cinema camera to start"
                  className={`group relative rounded-full p-2 transition-transform duration-500 ease-out focus:outline-none ${
                    scene === "darkness" ? "cursor-none hover:scale-[1.05]" : "cursor-default"
                  }`}
                >
                  {/* Warm golden aura on hover / reveal */}
                  <div
                    className={`pointer-events-none absolute -inset-5 rounded-full blur-2xl transition-opacity duration-500 ${
                      hoveredCam || scene !== "darkness" ? "opacity-90" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242,201,114,0.52) 0%, rgba(214,163,75,0.14) 58%, transparent 78%)",
                    }}
                  />

                  {/* Detailed Vintage Cinema Camera pointing RIGHT */}
                  <svg
                    viewBox="0 0 320 240"
                    className="relative z-10 w-[210px] drop-shadow-[0_18px_40px_rgba(0,0,0,0.9)] sm:w-[250px] lg:w-[295px]"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="tCamBody" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3c322e" />
                        <stop offset="48%" stopColor="#1b1514" />
                        <stop offset="100%" stopColor="#0a0808" />
                      </linearGradient>
                      <linearGradient id="tCamGold" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f5ebd7" />
                        <stop offset="45%" stopColor="#d6a34b" />
                        <stop offset="100%" stopColor="#7c5517" />
                      </linearGradient>
                      <radialGradient id="tLensGlow" cx="50%" cy="50%" r="55%">
                        <stop offset="0%" stopColor="#fff4cf" />
                        <stop offset="40%" stopColor="#e8b85a" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="#140c0a" />
                      </radialGradient>
                    </defs>

                    <g className={scene !== "darkness" ? "origin-[92px_60px] animate-spin-slow" : ""}>
                      <circle cx="92" cy="60" r="40" fill="url(#tCamBody)" stroke="url(#tCamGold)" strokeWidth="3.5" />
                      {[0, 72, 144, 216, 288].map((deg) => (
                        <circle
                          key={deg}
                          cx={92 + 19 * Math.cos((deg * Math.PI) / 180)}
                          cy={60 + 19 * Math.sin((deg * Math.PI) / 180)}
                          r="6"
                          fill="#080505"
                          stroke="#d6a34b"
                          strokeOpacity="0.55"
                        />
                      ))}
                      <circle cx="92" cy="60" r="6.5" fill="url(#tCamGold)" />
                    </g>

                    <g className={scene !== "darkness" ? "origin-[168px_66px] animate-spin-slow" : ""}>
                      <circle cx="168" cy="66" r="33" fill="url(#tCamBody)" stroke="url(#tCamGold)" strokeWidth="3" />
                      {[0, 72, 144, 216, 288].map((deg) => (
                        <circle
                          key={deg}
                          cx={168 + 15 * Math.cos((deg * Math.PI) / 180)}
                          cy={66 + 15 * Math.sin((deg * Math.PI) / 180)}
                          r="5"
                          fill="#080505"
                          stroke="#d6a34b"
                          strokeOpacity="0.55"
                        />
                      ))}
                      <circle cx="168" cy="66" r="5.5" fill="url(#tCamGold)" />
                    </g>

                    <rect x="44" y="100" width="166" height="92" rx="12" fill="url(#tCamBody)" stroke="url(#tCamGold)" strokeWidth="3" />
                    <rect x="56" y="112" width="142" height="68" rx="5" stroke="#d6a34b" strokeOpacity="0.28" strokeWidth="1.2" />
                    <rect x="18" y="124" width="26" height="28" rx="4" fill="#181211" stroke="url(#tCamGold)" strokeWidth="2" />
                    <path d="M210 122 L252 114 L252 178 L210 170 Z" fill="url(#tCamBody)" stroke="url(#tCamGold)" strokeWidth="2.5" />
                    <ellipse
                      cx="252"
                      cy="146"
                      rx="10"
                      ry="30"
                      fill={scene === "darkness" && !hoveredCam ? "#1d1410" : "url(#tLensGlow)"}
                      stroke="url(#tCamGold)"
                      strokeWidth="2"
                    />
                    <line x1="90" y1="192" x2="62" y2="234" stroke="url(#tCamGold)" strokeWidth="4" strokeLinecap="round" />
                    <line x1="168" y1="192" x2="196" y2="234" stroke="url(#tCamGold)" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="192" cy="120" r="4" fill={scene !== "darkness" ? "#e03a3e" : "#4d1416"} />
                    <text x="68" y="164" fill="#d6a34b" fontSize="9" fontFamily="serif" letterSpacing="2">
                      35MM CINE
                    </text>
                  </svg>

                  {/* Lens Flash Burst Anchor — mathematically locked to SVG lens (252,146) in 320x240 */}
                  <div
                    ref={flashRef}
                    style={{ opacity: 0, left: "78.75%", top: "60.8%" }}
                    className="pointer-events-none absolute z-30 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff8dc] blur-xl"
                  />

                  {/* Volumetric Golden Light Beam emanating STRICTLY from the front glass of the lens */}
                  <div
                    ref={beamRef}
                    style={{
                      opacity: 0,
                      left: "78.75%",
                      top: "60.8%",
                      transformOrigin: "left center",
                      clipPath: "polygon(0% 45%, 100% 0%, 100% 100%, 0% 55%)",
                      background:
                        "linear-gradient(90deg, rgba(255,244,205,0.72) 0%, rgba(242,201,114,0.32) 26%, rgba(214,163,75,0.14) 62%, rgba(214,163,75,0.0) 100%)",
                      maskImage:
                        "linear-gradient(180deg, transparent 0%, black 18%, black 82%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(180deg, transparent 0%, black 18%, black 82%, transparent 100%)",
                    }}
                    className="pointer-events-none absolute z-10 hidden h-[76vh] w-[78vw] -translate-y-1/2 md:block"
                  />
                </button>
              </div>

              {/* RIGHT — Revealed Title Block (Scene 2 & 3) */}
              <div className="relative z-20 mt-8 flex flex-col items-center justify-center text-center md:mt-0 md:w-[58%] md:items-start md:text-left">
                <div
                  ref={titleRef}
                  style={{ opacity: 0 }}
                  className="flex flex-col items-center md:items-start"
                >
                  <div className="flex items-center gap-3">
                    <PhoenixMark size={54} className="hidden drop-shadow-[0_0_18px_rgba(242,201,114,0.45)] sm:inline-block" />
                    <span className="text-[11px] font-bold tracking-[0.34em] text-gold uppercase">
                      Opening Shot • Now Presenting
                    </span>
                  </div>
                  <h1 className="mt-2 font-display text-4xl leading-[0.98] tracking-wide gold-text-gradient drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-7xl">
                    ABHISARGA
                    <br className="hidden sm:block" /> 2027
                  </h1>
                  <p className="mt-4 font-decorative text-sm font-bold tracking-[0.28em] text-champagne uppercase sm:text-base">
                    Retro &amp; Indian Cinema
                  </p>
                  <p className="mt-2 font-serif text-sm tracking-[0.2em] text-cream/85 uppercase sm:text-base">
                    March 11–13, 2027
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.24em] text-gold/85 uppercase">
                    IIIT Sri City
                  </p>
                </div>

                {/* Scene 3 — Simple Continue button underneath title */}
                <div ref={continueRef} style={{ opacity: 0 }} className="mt-8">
                  <button
                    type="button"
                    onClick={dismiss}
                    className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-9 py-3.5 text-xs text-charcoal shadow-[0_10px_28px_rgba(214,163,75,0.4)]"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* SCENE 1 — GPU-SMOOTH CIRCULAR TORCH SPOTLIGHT MASK */}
            {scene === "darkness" && (
              <motion.div
                className="pointer-events-none fixed inset-0 z-30"
                style={{ background: torchMask }}
              />
            )}

            {/* SCENE 1 — REALISTIC VOLUMETRIC HANDHELD VINTAGE TORCH CURSOR */}
            {scene === "darkness" && (
              <motion.div
                className="pointer-events-none fixed left-0 top-0 z-40"
                style={{ x: smoothX, y: smoothY, rotate: torchTilt }}
                aria-hidden="true"
              >
                <div className="relative">
                  {/* Feathered multi-layer volumetric light bloom (zero hard polygon edges!) */}
                  <span
                    className="pointer-events-none absolute -left-[120px] -top-[120px] h-[240px] w-[240px] rounded-full blur-3xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,232,165,0.34) 0%, rgba(242,193,94,0.14) 38%, transparent 72%)",
                    }}
                  />
                  <span
                    className="pointer-events-none absolute -left-[78px] -top-[78px] h-[140px] w-[140px] rounded-full blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,246,208,0.42) 0%, rgba(214,163,75,0.14) 48%, transparent 76%)",
                    }}
                  />

                  {/* Tiny sunlit dust motes glowing inside the beam */}
                  <span className="pointer-events-none absolute -left-14 -top-12 h-1.5 w-1.5 rounded-full bg-gold-bright/80 blur-[0.5px] animate-pulse" />
                  <span className="pointer-events-none absolute -left-24 -top-4 h-1 w-1 rounded-full bg-cream/70" />
                  <span className="pointer-events-none absolute -left-8 -top-20 h-1 w-1 rounded-full bg-gold-bright/60" />

                  {/* Detailed Vintage Brass Flashlight SVG with integrated lens flare (no detached dot!) */}
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 80 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="relative -translate-x-2.5 -translate-y-2.5 drop-shadow-[0_10px_18px_rgba(0,0,0,0.85)]"
                  >
                    <defs>
                      <linearGradient id="tBrassRich" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fff0c8" />
                        <stop offset="32%" stopColor="#dfb056" />
                        <stop offset="70%" stopColor="#94671e" />
                        <stop offset="100%" stopColor="#4f330a" />
                      </linearGradient>
                      <linearGradient id="tGripRich" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#140c0a" />
                        <stop offset="45%" stopColor="#3c2620" />
                        <stop offset="100%" stopColor="#100907" />
                      </linearGradient>
                      <radialGradient id="tBulbCore" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="45%" stopColor="#fff0b8" />
                        <stop offset="85%" stopColor="#f0bc52" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#b57d24" stopOpacity="0.2" />
                      </radialGradient>
                      <linearGradient id="tConeSoft" x1="0.5" y1="1" x2="0.5" y2="0">
                        <stop offset="0%" stopColor="#fff2c2" stopOpacity="0.55" />
                        <stop offset="55%" stopColor="#e8ba58" stopOpacity="0.16" />
                        <stop offset="100%" stopColor="#e8ba58" stopOpacity="0" />
                      </linearGradient>
                      <filter id="tSoftBlur" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="5" />
                      </filter>
                    </defs>

                    <g transform="rotate(-45 40 40)">
                      {/* Soft blurred volumetric beam cone emerging naturally from lens */}
                      <path
                        d="M27 26 L12 -18 L68 -18 L53 26 Z"
                        fill="url(#tConeSoft)"
                        filter="url(#tSoftBlur)"
                      />

                      {/* Flared vintage brass head / reflector bezel */}
                      <path
                        d="M25 26 H55 L47 42 H33 Z"
                        fill="url(#tBrassRich)"
                        stroke="#3e2607"
                        strokeWidth="1.2"
                      />
                      {/* Machined top rim highlight */}
                      <ellipse cx="40" cy="26" rx="15" ry="4.8" fill="url(#tBrassRich)" stroke="#6e4a12" strokeWidth="1" />
                      {/* Warm glowing glass lens seated flush inside bezel */}
                      <ellipse cx="40" cy="25.8" rx="12.2" ry="3.4" fill="url(#tBulbCore)" />

                      {/* Knurled leather/dark-wood cylindrical handle */}
                      <rect
                        x="33"
                        y="42"
                        width="14"
                        height="29"
                        rx="3.5"
                        fill="url(#tGripRich)"
                        stroke="url(#tBrassRich)"
                        strokeWidth="1.5"
                      />
                      {/* Fine brass grip rings */}
                      <line x1="34" y1="49" x2="46" y2="49" stroke="#e4b964" strokeOpacity="0.55" strokeWidth="1" />
                      <line x1="34" y1="54.5" x2="46" y2="54.5" stroke="#e4b964" strokeOpacity="0.45" strokeWidth="1" />
                      <line x1="34" y1="60" x2="46" y2="60" stroke="#e4b964" strokeOpacity="0.55" strokeWidth="1" />

                      {/* Brass slide switch */}
                      <rect x="37.5" y="44" width="5" height="3.2" rx="1" fill="#f7dfa0" />
                      {/* Brass tail cap */}
                      <rect x="32.2" y="69" width="15.6" height="5" rx="2.2" fill="url(#tBrassRich)" />
                    </g>
                  </svg>
                </div>
              </motion.div>
            )}

            {/* Instruction: Smooth typewriter at CENTER → silky GPU glide to BOTTOM-RIGHT */}
            {scene === "darkness" && (
              <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-7">
                <motion.p
                  layout
                  transition={{
                    layout: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                  }}
                  style={
                    hintDocked
                      ? {
                          position: "fixed",
                          bottom: 28,
                          right: 28,
                        }
                      : undefined
                  }
                  className={`font-sans font-medium leading-snug tracking-wide text-cream/95 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] ${
                    hintDocked
                      ? "max-w-[300px] text-right text-xs sm:max-w-none sm:text-sm"
                      : "w-[88vw] max-w-xl text-center text-base sm:text-xl"
                  }`}
                >
                  <span>{HINT_TEXT.slice(0, typedCount)}</span>
                  <motion.span
                    animate={{ opacity: typedCount < HINT_TEXT.length ? [1, 0.15, 1] : 0 }}
                    transition={{ duration: 0.7, repeat: typedCount < HINT_TEXT.length ? Infinity : 0 }}
                    className="ml-0.5 inline-block h-[1.1em] w-[2px] rounded-full bg-gold-bright align-middle"
                  />
                </motion.p>
              </div>
            )}

            {/* Bottom-Left: Large, high-contrast Skip Intro button (works in every scene) */}
            <button
              type="button"
              onClick={dismiss}
              className="fixed bottom-7 left-7 z-50 cursor-pointer rounded-full border-2 border-gold/80 bg-[#18100f]/95 px-6 py-2.5 text-sm font-bold tracking-[0.2em] text-gold-bright uppercase shadow-[0_0_24px_rgba(214,163,75,0.3)] backdrop-blur-sm transition hover:scale-105 hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:text-base"
            >
              Skip Intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Replay Intro control on Homepage after intro has been viewed */}
      {isHome && !open && hasSeen && (
        <button
          type="button"
          onClick={replay}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-[#191211]/85 px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] text-champagne uppercase shadow-lg backdrop-blur-md transition hover:border-gold hover:text-gold-bright"
          title="Replay cinematic camera intro"
        >
          <RotateCcw className="h-3.5 w-3.5 text-gold" />
          <span className="hidden sm:inline">Replay Intro</span>
        </button>
      )}
    </>
  );
}
