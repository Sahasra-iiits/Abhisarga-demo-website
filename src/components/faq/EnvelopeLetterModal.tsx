"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export interface MysteryEnvelopeQuestion {
  id: number;
  code: string;
  question: string;
  answer: string;
}

interface EnvelopeLetterModalProps {
  question: MysteryEnvelopeQuestion;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const SEAL_SHARDS = [
  { id: 0, clip: "polygon(50% 50%, 50% 0%, 94% 22%, 78% 60%)", tx: 26, ty: -22, rot: 48 },
  { id: 1, clip: "polygon(50% 50%, 94% 22%, 100% 78%, 54% 100%)", tx: 32, ty: 24, rot: 72 },
  { id: 2, clip: "polygon(50% 50%, 54% 100%, 8% 82%, 12% 38%)", tx: -28, ty: 26, rot: -58 },
  { id: 3, clip: "polygon(50% 50%, 12% 38%, 18% 8%, 50% 0%)", tx: -26, ty: -20, rot: -42 },
];

const PAPER_BG = {
  backgroundImage:
    "radial-gradient(ellipse at 20% 20%, rgba(252,245,228,0.97) 0%, transparent 62%), repeating-linear-gradient(0deg, rgba(75,7,20,0.025) 0px, rgba(75,7,20,0.025) 1px, transparent 1px, transparent 5px)",
};

export function EnvelopeLetterModal({
  question,
  onClose,
  onPrev,
  onNext,
}: EnvelopeLetterModalProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const sealGroupRef = useRef<HTMLDivElement | null>(null);
  const sealIntactRef = useRef<HTMLDivElement | null>(null);
  const sealGlowRef = useRef<HTMLDivElement | null>(null);
  const crackPathRefs = useRef<Array<SVGPathElement | null>>([]);
  const shardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const letterShellRef = useRef<HTMLDivElement | null>(null);
  const topPanelRef = useRef<HTMLDivElement | null>(null);
  const topCreaseShadowRef = useRef<HTMLDivElement | null>(null);
  const bottomPanelRef = useRef<HTMLDivElement | null>(null);
  const bottomCreaseShadowRef = useRef<HTMLDivElement | null>(null);
  const qTextRef = useRef<HTMLDivElement | null>(null);
  const aTextRef = useRef<HTMLParagraphElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);

  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const closingRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [letterTilt, setLetterTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractive) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    setLetterTilt({ rx: -ny * 4.5, ry: nx * 5.2 });
  };

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setIsInteractive(false);
    const tl = tlRef.current;
    if (!tl || tl.progress() === 0) {
      onClose();
      return;
    }
    tl.eventCallback("onReverseComplete", () => onClose());
    tl.timeScale(1.65).reverse();
  }, [onClose]);

  // Build master reversible GSAP 3D timeline once mounted in portal
  useEffect(() => {
    if (!mounted) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(backdropRef.current, { opacity: 1 });
        gsap.set(envelopeRef.current, { opacity: 0.2, y: 120, scale: 0.9 });
        gsap.set(flapRef.current, { rotateX: 176, zIndex: 5 });
        gsap.set(sealGroupRef.current, { opacity: 0 });
        gsap.set(letterShellRef.current, { opacity: 1, y: 0, rotateX: 0, scale: 1 });
        gsap.set([topPanelRef.current, bottomPanelRef.current], { rotateX: 0 });
        gsap.set([topCreaseShadowRef.current, bottomCreaseShadowRef.current], { opacity: 0.1 });
        gsap.set([qTextRef.current, aTextRef.current, footerRef.current], { opacity: 1, y: 0 });
        setIsInteractive(true);
        return;
      }

      // Reset initial physical states
      gsap.set(backdropRef.current, { opacity: 0 });
      gsap.set(envelopeRef.current, {
        opacity: 0,
        y: 68,
        scale: 0.72,
        rotateX: 16,
        rotateY: -10,
      });
      gsap.set(flapRef.current, { rotateX: 0, zIndex: 40 });
      gsap.set(sealGlowRef.current, { opacity: 0, scale: 0.85 });
      gsap.set(sealIntactRef.current, { opacity: 1, scale: 1 });
      crackPathRefs.current.forEach((p) => {
        if (!p) return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
      });
      shardRefs.current.forEach((s) => {
        if (!s) return;
        gsap.set(s, { opacity: 0, x: 0, y: 0, rotation: 0, scale: 1 });
      });

      gsap.set(letterShellRef.current, {
        opacity: 0,
        y: 54,
        scale: 0.64,
        rotateX: -14,
        zIndex: 20,
      });
      gsap.set(topPanelRef.current, { rotateX: -176 });
      gsap.set(bottomPanelRef.current, { rotateX: 176 });
      gsap.set([topCreaseShadowRef.current, bottomCreaseShadowRef.current], { opacity: 0.55 });
      gsap.set([qTextRef.current, aTextRef.current, footerRef.current], { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setIsInteractive(true),
      });

      // 1. Backdrop & 3D Envelope approach camera (snappy entrance)
      tl.to(backdropRef.current, { opacity: 1, duration: 0.22 }, 0)
        .to(
          envelopeRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            duration: 0.34,
            ease: "power3.out",
          },
          0.02
        )

        // 2. Highlight wax seal with warm golden gleam
        .to(sealGlowRef.current, { opacity: 0.95, scale: 1.24, duration: 0.16 }, 0.24)
        .to(sealIntactRef.current, { scale: 1.07, duration: 0.14 }, 0.24)

        // 3. Animate realistic fracture cracks across the wax seal (faster)
        .to(
          crackPathRefs.current.filter(Boolean),
          {
            opacity: 1,
            strokeDashoffset: 0,
            duration: 0.16,
            stagger: 0.03,
            ease: "power2.inOut",
          },
          0.32
        )

        // 4. Break seal into recoiling fragments
        .to(sealIntactRef.current, { opacity: 0, scale: 1.12, duration: 0.08 }, 0.48)
        .to(sealGlowRef.current, { opacity: 0, scale: 1.45, duration: 0.16 }, 0.48)
        .fromTo(
          shardRefs.current.filter(Boolean),
          { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 },
          {
            opacity: 0,
            x: (i: number) => SEAL_SHARDS[i].tx,
            y: (i: number) => SEAL_SHARDS[i].ty + 14,
            rotation: (i: number) => SEAL_SHARDS[i].rot,
            scale: 0.72,
            duration: 0.28,
            ease: "power2.out",
          },
          0.48
        )

        // 5. Rotate envelope flap backwards around its actual top hinge (0deg -> 176deg)
        .to(
          flapRef.current,
          {
            rotateX: 176,
            duration: 0.34,
            ease: "power2.inOut",
          },
          0.52
        )
        // Swap z-index right as the flap crosses 90deg so it folds smoothly behind the letter
        .set(flapRef.current, { zIndex: 5 }, 0.69)

        // 6. Slide folded tri-fold letter smoothly upward out of the envelope pocket
        .to(
          letterShellRef.current,
          {
            opacity: 1,
            y: -38,
            scale: 0.74,
            rotateX: -6,
            duration: 0.32,
            ease: "power3.out",
          },
          0.7
        )
        .set(letterShellRef.current, { zIndex: 45 }, 0.94)

        // 7A. Center panel lifts to reading center while envelope softly settles below
        .to(
          envelopeRef.current,
          {
            y: 145,
            scale: 0.84,
            opacity: 0.18,
            duration: 0.36,
            ease: "power2.inOut",
          },
          0.92
        )
        .to(
          letterShellRef.current,
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.36,
            ease: "power3.out",
          },
          0.92
        )

        // 7B. Top paper panel unfolds upward around its bottom crease
        .to(
          topPanelRef.current,
          {
            rotateX: 0,
            duration: 0.34,
            ease: "power2.out",
          },
          1.04
        )
        .to(topCreaseShadowRef.current, { opacity: 0.12, duration: 0.3 }, 1.08)

        // 7C. Bottom paper panel unfolds downward around its top crease
        .to(
          bottomPanelRef.current,
          {
            rotateX: 0,
            duration: 0.34,
            ease: "power2.out",
          },
          1.16
        )
        .to(bottomCreaseShadowRef.current, { opacity: 0.12, duration: 0.3 }, 1.2)

        // 8–10. Staggered reveal: question heading first, then crisp answer, then controls
        .to(qTextRef.current, { opacity: 1, y: 0, duration: 0.24 }, 1.28)
        .to(aTextRef.current, { opacity: 1, y: 0, duration: 0.3 }, 1.36)
        .to(footerRef.current, { opacity: 1, y: 0, duration: 0.22 }, 1.44);

      tlRef.current = tl;
    }, stageRef);

    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      ctx.revert();
    };
  }, [mounted]);

  // Keyboard support: Escape reverses cleanly, arrows navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft" && isInteractive) onPrev();
      if (e.key === "ArrowRight" && isInteractive) onNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose, isInteractive, onNext, onPrev]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={stageRef}
      role="dialog"
      aria-modal="true"
      aria-label={question.question}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={() => setLetterTilt({ rx: 0, ry: 0 })}
      className="fixed inset-0 z-[210] flex items-center justify-center overflow-y-auto p-4"
    >
      {/* Dim backdrop */}
      <div
        ref={backdropRef}
        onClick={handleClose}
        className="absolute inset-0 bg-black/82 backdrop-blur-sm"
      />

      {/* 3D Perspective Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ perspective: 1400 }}
        className="relative z-10 flex w-full max-w-2xl items-center justify-center"
      >
        {/* === VINTAGE 3D ENVELOPE === */}
        <div
          ref={envelopeRef}
          style={{ transformStyle: "preserve-3d", perspective: 1200 }}
          className="pointer-events-none absolute inset-x-0 mx-auto h-[250px] w-full max-w-[440px] sm:h-[270px]"
        >
          {/* Back interior wall — ring/shadow instead of layout border so flap & pocket share exact 0,0 coordinates */}
          <div className="absolute inset-0 z-0 rounded-[4px] bg-gradient-to-b from-[#b99868] to-[#d8bd91] shadow-[0_0_0_2px_#a87e45,0_32px_82px_rgba(0,0,0,0.88)]" />

          {/* Triangular top flap physically hinged at the exact top edge (50% 0%) */}
          <div
            ref={flapRef}
            style={{
              transformOrigin: "50% 0%",
              transformStyle: "preserve-3d",
            }}
            className="absolute inset-x-0 top-0 h-[55%]"
          >
            {/* Outer face (visible 0deg -> 90deg) — NO drop-shadow filter so preserve-3d stays intact */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                background: "linear-gradient(180deg, #ecd8b4 0%, #cfb17e 100%)",
              }}
              className="absolute inset-0 h-full w-full"
            />
            {/* Inner face (visible 90deg -> 176deg) — rotateY(180deg) keeps base locked flush on top hinge! */}
            <div
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                background: "linear-gradient(180deg, #c2a06c 0%, #e4cb9f 100%)",
              }}
              className="absolute inset-0 h-full w-full"
            />
          </div>

          {/* Front side & bottom envelope pocket */}
          <div
            className="pointer-events-none absolute inset-0 z-30 rounded-b-[4px]"
            style={{
              clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(180deg, #e5cda2 0%, #f0dfc0 52%, #dfc395 100%)",
              boxShadow: "inset 0 -4px 12px rgba(75,7,20,0.08)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[55%] rounded-b-[4px]"
            style={{
              clipPath: "polygon(0 100%, 50% 10%, 100% 100%)",
              background: "linear-gradient(180deg, #f3e4c7 0%, #dfc496 100%)",
            }}
          />

          {/* Red Wax Seal with warm gleam, SVG fracture cracks, & recoiling shards */}
          <div
            ref={sealGroupRef}
            className="absolute left-1/2 top-[53%] z-50 h-14 w-14 -translate-x-1/2 -translate-y-1/2"
          >
            {/* Warm golden highlight halo */}
            <div
              ref={sealGlowRef}
              className="pointer-events-none absolute -inset-3 rounded-full blur-md"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,222,135,0.9) 0%, rgba(214,163,75,0.35) 55%, transparent 75%)",
              }}
            />

            {/* Intact embossed seal */}
            <div
              ref={sealIntactRef}
              className="absolute inset-1 flex items-center justify-center rounded-full border-2 border-[#d4616a] bg-gradient-to-br from-[#a81d2e] via-[#7c111e] to-[#4b0812] font-mono text-xs font-black text-[#f7ebd2] shadow-[0_6px_18px_rgba(0,0,0,0.58),inset_0_2px_4px_rgba(255,200,190,0.28)]"
            >
              {String(question.id).padStart(2, "0")}
            </div>

            {/* Crisp crack lines drawn across the seal */}
            <svg
              viewBox="0 0 56 56"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                ref={(el) => {
                  crackPathRefs.current[0] = el;
                }}
                d="M28 4 L25 18 L31 28 L24 41 L29 52"
                fill="none"
                stroke="#f5dfb3"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                ref={(el) => {
                  crackPathRefs.current[1] = el;
                }}
                d="M8 22 L19 25 L31 28 L44 21 L50 24"
                fill="none"
                stroke="#f5dfb3"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                ref={(el) => {
                  crackPathRefs.current[2] = el;
                }}
                d="M15 44 L24 41 L37 36 L47 41"
                fill="none"
                stroke="#ffdca0"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Breaking wax fragments */}
            {SEAL_SHARDS.map((shard, i) => (
              <div
                key={shard.id}
                ref={(el) => {
                  shardRefs.current[i] = el;
                }}
                style={{ clipPath: shard.clip }}
                className="absolute inset-1 rounded-full bg-gradient-to-br from-[#a81d2e] via-[#7c111e] to-[#4b0812] shadow-md"
              />
            ))}
          </div>
        </div>

        {/* === TRI-FOLD 3D ARCHIVAL PAPER LETTER === */}
        <div
          ref={letterShellRef}
          style={{
            transformStyle: "preserve-3d",
            perspective: 1200,
            transform: isInteractive
              ? `rotateX(${letterTilt.rx}deg) rotateY(${letterTilt.ry}deg)`
              : undefined,
            transition: isInteractive ? "transform 220ms ease-out" : undefined,
          }}
          className={`relative w-full drop-shadow-[0_36px_80px_rgba(0,0,0,0.88)] ${
            isInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* TOP PANEL — unfolds UPWARD around its bottom crease */}
          <div
            ref={topPanelRef}
            style={{
              transformOrigin: "center bottom",
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            {/* Front face */}
            <div
              style={{ ...PAPER_BG, backfaceVisibility: "hidden" }}
              className="relative rounded-t-[4px] border-x-2 border-t-2 border-burgundy bg-[#f4e5c8] px-7 pt-7 pb-5 text-charcoal sm:px-10 sm:pt-9"
            >
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fold letter back into envelope"
                className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-burgundy/50 bg-cream text-burgundy transition hover:bg-burgundy hover:text-cream"
              >
                <X className="h-4 w-4" />
              </button>

              <div ref={qTextRef}>
                <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-maroon uppercase">
                  {question.code} · SEAL BROKEN · LETTER #{String(question.id).padStart(2, "0")}
                </p>
                <h2 className="mt-2.5 pr-9 font-serif text-2xl font-extrabold leading-tight text-burgundy sm:text-3xl">
                  {question.question}
                </h2>
                <div className="mt-3 h-[2px] w-20 bg-gradient-to-r from-burgundy via-gold to-transparent" />
              </div>

              {/* Crease shadow along bottom hinge */}
              <div
                ref={topCreaseShadowRef}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#3b1c0e]/35 to-transparent"
              />
            </div>

            {/* Back face of top panel (seen when folded closed) */}
            <div
              style={{
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden",
              }}
              className="absolute inset-0 rounded-t-[4px] border-2 border-[#b48952] bg-gradient-to-b from-[#e4cca0] to-[#d4b684] shadow-inner"
            />
          </div>

          {/* CENTER PANEL — anchor body of the letter */}
          <div
            style={PAPER_BG}
            className="relative z-10 border-x-2 border-burgundy bg-[#f4e5c8] px-7 py-5 text-charcoal sm:px-10 sm:py-6"
          >
            <p
              ref={aTextRef}
              className="font-serif text-base leading-relaxed text-[#2b1712] sm:text-lg"
            >
              {question.answer}
            </p>
          </div>

          {/* BOTTOM PANEL — unfolds DOWNWARD around its top crease */}
          <div
            ref={bottomPanelRef}
            style={{
              transformOrigin: "center top",
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            {/* Front face */}
            <div
              style={{ ...PAPER_BG, backfaceVisibility: "hidden" }}
              className="relative rounded-b-[4px] border-x-2 border-b-2 border-burgundy bg-[#f4e5c8] px-7 pt-4 pb-6 text-charcoal sm:px-10 sm:pb-7"
            >
              {/* Crease shadow along top hinge */}
              <div
                ref={bottomCreaseShadowRef}
                className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#3b1c0e]/35 to-transparent"
              />

              <div
                ref={footerRef}
                className="flex items-center justify-between border-t border-burgundy/25 pt-5"
              >
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-burgundy uppercase transition hover:text-maroon"
                >
                  <ArrowLeft className="h-4 w-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="cursor-pointer rounded-sm bg-burgundy px-5 py-2 text-[11px] font-bold tracking-[0.2em] text-cream uppercase transition hover:bg-maroon"
                >
                  Fold Back
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-wider text-burgundy uppercase transition hover:text-maroon"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Back face of bottom panel (seen when folded closed) */}
            <div
              style={{
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden",
              }}
              className="absolute inset-0 rounded-b-[4px] border-2 border-[#b48952] bg-gradient-to-t from-[#e4cca0] to-[#d4b684] shadow-inner"
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
