"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { PhoenixMark } from "./PhoenixMark";

type IntroScene = "darkness" | "reveal" | "continue";

const STORAGE_KEY = "abhisarga_intro_seen";

/**
 * 3-Scene Interactive Cinematic Opening Experience (Isolated Reusable Component)
 *
 * Scene 1 — DARKNESS: Cursor/touch acts as a realistic circular torch spotlight over a pitch-black screen.
 *                     Move to discover the vintage cinema camera hidden on the LEFT. Click it to begin.
 * Scene 2 — FLASH:    GSAP timeline fires a lens flash, projects a volumetric light beam LEFT → RIGHT,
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
  const [torch, setTorch] = useState({ x: 68, y: 50 }); // Start slightly right so camera on left waits to be discovered

  // Typewriter-at-center → glide-to-bottom-right state for the instruction line
  const HINT_TEXT = "Your Cursor is the torch. Find the camera and click it to start";
  const [typedLen, setTypedLen] = useState(0);
  const [hintDocked, setHintDocked] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const continueRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Check session persistence synchronously on mount — zero flash of homepage before darkness appears
  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHasSeen(seen);

    if (isHome && !seen && !reduced) {
      setOpen(true);
      setScene("darkness");
    }
    setChecked(true);
  }, [isHome]);

  // Clean up GSAP timeline on unmount
  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  const dismiss = useCallback(() => {
    tlRef.current?.kill();
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, "1");
    }
    setOpen(false);
    setHasSeen(true);
  }, []);

  // Typewriter effect at center, then dock cleanly to bottom-right after finishing
  useEffect(() => {
    if (!open || scene !== "darkness") return;
    setTypedLen(0);
    setHintDocked(false);

    const interval = setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= HINT_TEXT.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 34);

    const dockTimer = setTimeout(() => {
      setHintDocked(true);
    }, HINT_TEXT.length * 34 + 650);

    return () => {
      clearInterval(interval);
      clearTimeout(dockTimer);
    };
  }, [open, scene]);

  const replay = useCallback(() => {
    tlRef.current?.kill();
    setScene("darkness");
    setHoveredCam(false);
    setTorch({ x: 68, y: 50 });
    setTypedLen(0);
    setHintDocked(false);
    setOpen(true);
  }, []);

  // Desktop mouse torch tracking
  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scene !== "darkness") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTorch({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  // Mobile touch torch tracking
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (scene !== "darkness" || e.touches.length === 0) return;
    const t = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    setTorch({
      x: ((t.clientX - rect.left) / rect.width) * 100,
      y: ((t.clientY - rect.top) / rect.height) * 100,
    });
  };

  // Clicking the camera triggers Scene 2 (GSAP flash → left-to-right beam → right-side title) → Scene 3
  const activateCamera = () => {
    if (scene !== "darkness") return;
    setScene("reveal");
    setHoveredCam(false);

    requestAnimationFrame(() => {
      tlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => setScene("continue"),
      });

      // 1. Sharp camera lens flash
      if (flashRef.current) {
        tl.fromTo(
          flashRef.current,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1.5, duration: 0.14, ease: "power3.out" }
        ).to(flashRef.current, { opacity: 0.2, scale: 2.2, duration: 0.45, ease: "power2.out" });
      }

      // 2. Volumetric golden light beam travels from LEFT (lens) → RIGHT
      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.85, ease: "power3.inOut" },
          "-=0.35"
        );
      }

      // 3. Reveal ABHISARGA 2027 title block on the RIGHT
      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, x: 24, clipPath: "inset(0% 100% 0% 0%)" },
          {
            opacity: 1,
            x: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.85,
            ease: "power2.out",
          },
          "-=0.42"
        );
      }

      // 4. Scene 3 — Fade in simple Continue button underneath the title
      if (continueRef.current) {
        tl.fromTo(
          continueRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
          "+=0.12"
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
            ref={rootRef}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
            onMouseMove={handlePointerMove}
            onTouchMove={handleTouchMove}
            className={`fixed inset-0 z-[220] overflow-hidden bg-[#050303] select-none ${
              scene === "darkness" ? "cursor-none" : "cursor-default"
            }`}
            role="dialog"
            aria-label="Abhisarga 2027 interactive opening experience"
          >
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
                  className={`group relative rounded-full p-2 transition-transform duration-300 focus:outline-none ${
                    scene === "darkness" ? "cursor-pointer hover:scale-[1.04]" : "cursor-default"
                  }`}
                >
                  {/* Golden hover glow when discovered */}
                  <div
                    className={`pointer-events-none absolute -inset-4 rounded-full transition-opacity duration-300 blur-2xl ${
                      hoveredCam || scene !== "darkness" ? "opacity-85" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(242,201,114,0.48) 0%, rgba(214,163,75,0.12) 60%, transparent 78%)",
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

                    {/* Dual Film Reels mounted on top */}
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

                    {/* Camera body */}
                    <rect x="44" y="100" width="166" height="92" rx="12" fill="url(#tCamBody)" stroke="url(#tCamGold)" strokeWidth="3" />
                    <rect x="56" y="112" width="142" height="68" rx="5" stroke="#d6a34b" strokeOpacity="0.28" strokeWidth="1.2" />

                    {/* Rear viewfinder eyepiece */}
                    <rect x="18" y="124" width="26" height="28" rx="4" fill="#181211" stroke="url(#tCamGold)" strokeWidth="2" />

                    {/* Front protruding matte box / lens barrel pointing RIGHT */}
                    <path d="M210 122 L252 114 L252 178 L210 170 Z" fill="url(#tCamBody)" stroke="url(#tCamGold)" strokeWidth="2.5" />
                    <ellipse cx="252" cy="146" rx="10" ry="30" fill={scene === "darkness" && !hoveredCam ? "#1d1410" : "url(#tLensGlow)"} stroke="url(#tCamGold)" strokeWidth="2" />

                    {/* Tripod legs */}
                    <line x1="90" y1="192" x2="62" y2="234" stroke="url(#tCamGold)" strokeWidth="4" strokeLinecap="round" />
                    <line x1="168" y1="192" x2="196" y2="234" stroke="url(#tCamGold)" strokeWidth="4" strokeLinecap="round" />

                    {/* Subtle gold body stamp */}
                    <circle cx="192" cy="120" r="4" fill={scene !== "darkness" ? "#e03a3e" : "#4d1416"} />
                    <text x="68" y="164" fill="#d6a34b" fontSize="9" fontFamily="serif" letterSpacing="2">
                      35MM CINE
                    </text>
                  </svg>

                  {/* Lens Flash Burst Anchor (centered on front lens glass) */}
                  <div
                    ref={flashRef}
                    style={{ opacity: 0 }}
                    className="pointer-events-none absolute right-[10%] top-[56%] h-24 w-24 -translate-y-1/2 rounded-full bg-cream blur-xl"
                  />
                </button>

                {/* Volumetric Golden Light Beam shooting LEFT → RIGHT from lens */}
                <div
                  ref={beamRef}
                  style={{
                    opacity: 0,
                    transformOrigin: "left center",
                    clipPath: "polygon(0% 42%, 100% 0%, 100% 100%, 0% 58%)",
                    background:
                      "linear-gradient(90deg, rgba(255,244,205,0.82) 0%, rgba(242,201,114,0.34) 36%, rgba(214,163,75,0.14) 72%, rgba(214,163,75,0.0) 100%)",
                  }}
                  className="pointer-events-none fixed left-[22%] top-1/2 z-10 hidden h-[68vh] w-[78vw] -translate-y-1/2 md:block"
                />
              </div>

              {/* RIGHT — Revealed Title Block (Scene 2 & 3) */}
              <div className="relative z-20 mt-8 flex flex-col items-center text-center md:mt-0 md:w-[60%] md:items-start md:text-left">
                <div
                  ref={titleRef}
                  style={{ opacity: 0 }}
                  className="flex flex-col items-center md:items-start"
                >
                  <div className="flex items-center gap-3">
                    <PhoenixMark size={56} className="hidden sm:inline-block" />
                    <span className="text-[11px] font-bold tracking-[0.34em] text-gold uppercase">
                      Now Presenting
                    </span>
                  </div>
                  <h1 className="mt-2 font-display text-4xl leading-[0.98] tracking-wide gold-text-gradient drop-shadow-[0_8px_28px_rgba(0,0,0,0.85)] sm:text-6xl lg:text-7xl">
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

            {/* SCENE 1 DARKNESS TORCH MASK OVERLAY */}
            {scene === "darkness" && (
              <div
                className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle 185px at ${torch.x}% ${torch.y}%, rgba(255,232,165,0.16) 0%, rgba(242,201,114,0.06) 36%, rgba(5,3,3,0.48) 58%, rgba(5,3,3,0.97) 90%)`,
                }}
              />
            )}

            {/* Luminous multi-layered golden torch cursor following pointer in darkness */}
            {scene === "darkness" && (
              <div
                className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${torch.x}%`, top: `${torch.y}%` }}
                aria-hidden="true"
              >
                {/* Wide warm outer halo */}
                <span className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-bright/20 blur-2xl" />
                {/* Mid luminous ring */}
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold-bright/90 bg-gold-bright/20 shadow-[0_0_28px_10px_rgba(242,201,114,0.45)]">
                  {/* Bright torch filament core */}
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fff8dc] shadow-[0_0_12px_4px_rgba(255,245,200,0.95)]" />
                </span>
              </div>
            )}

            {/* Bottom-Left: Larger, high-contrast Skip Intro button (works in every scene) */}
            <button
              type="button"
              onClick={dismiss}
              className="fixed bottom-7 left-7 z-50 cursor-pointer rounded-full border-2 border-gold/80 bg-[#18100f]/95 px-6 py-2.5 text-sm font-bold tracking-[0.2em] text-gold-bright uppercase shadow-[0_0_24px_rgba(214,163,75,0.3)] backdrop-blur-sm transition hover:scale-105 hover:border-gold-bright hover:bg-gold hover:text-charcoal sm:text-base"
            >
              Skip Intro
            </button>

            {/* Instruction: Types out at CENTER, then glides smoothly to BOTTOM-RIGHT */}
            {scene === "darkness" && (
              <motion.p
                initial={false}
                animate={
                  hintDocked
                    ? {
                        top: "auto",
                        left: "auto",
                        bottom: 28,
                        right: 28,
                        x: "0%",
                        y: "0%",
                        scale: 0.88,
                      }
                    : {
                        top: "50%",
                        left: "50%",
                        bottom: "auto",
                        right: "auto",
                        x: "-50%",
                        y: "-50%",
                        scale: 1,
                      }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none fixed z-50 font-sans font-medium leading-snug tracking-wide text-cream/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] ${
                  hintDocked
                    ? "max-w-[300px] text-right text-xs sm:max-w-none sm:text-sm"
                    : "w-[88vw] max-w-xl text-center text-base sm:text-xl"
                }`}
              >
                <span>{HINT_TEXT.slice(0, typedLen)}</span>
                {typedLen < HINT_TEXT.length && (
                  <span className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-pulse bg-gold-bright align-middle" />
                )}
              </motion.p>
            )}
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
