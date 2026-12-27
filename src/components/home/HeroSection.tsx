"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Calendar, Compass, MapPin, Sparkles, Ticket } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { PhoenixMark } from "@/components/PhoenixMark";
import { MagneticTicket } from "@/components/motion/CinemaMotion";

const DUST_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 94}%`,
  top: `${(i * 23 + 11) % 88}%`,
  size: (i % 3) + 2,
  delay: (i % 6) * 0.65,
  duration: 5 + (i % 4) * 1.4,
}));

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  // Normalized cursor motion values (-0.5 to 0.5) for spring-based 3D parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 110, damping: 22, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 22, mass: 0.5 });

  // Background moves subtly in the opposite direction with physical poster tilt
  const bgX = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const bgY = useTransform(springY, [-0.5, 0.5], [16, -16]);
  const bgRotateY = useTransform(springX, [-0.5, 0.5], [-2.8, 2.8]);
  const bgRotateX = useTransform(springY, [-0.5, 0.5], [2.2, -2.2]);

  // Foreground shifts gently forward for layered depth
  const fgX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const fgY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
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
      style={{ perspective: 1200 }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#120608] pt-24 pb-16"
    >
      {/* 3D Parallax Retro Cinema Background Layer */}
      <motion.div
        style={{
          x: bgX,
          y: bgY,
          rotateX: bgRotateX,
          rotateY: bgRotateY,
          scale: 1.09,
        }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/images/cinematic/hero/hero-auditorium.jpg"
          alt="Luxurious vintage Indian cinema premiere auditorium backdrop"
          fill
          priority
          className="object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(28,6,10,0.28) 0%, rgba(22,4,8,0.58) 62%, rgba(11,5,6,0.92) 100%)",
          }}
        />
      </motion.div>

      {/* Interactive golden cursor spotlight illuminating the graded backdrop */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(540px circle at ${spotlight.x}% ${spotlight.y}%, rgba(242,201,114,0.18), transparent 65%)`,
        }}
      />

      {/* Sweeping vintage theatre spotlights */}
      <div className="pointer-events-none absolute -top-24 left-[12%] h-[130%] w-64 origin-top animate-spotlight bg-gradient-to-b from-gold-bright/22 via-gold/6 to-transparent blur-2xl" />
      <div
        className="pointer-events-none absolute -top-24 right-[12%] h-[130%] w-64 origin-top animate-spotlight bg-gradient-to-b from-champagne/18 via-gold/5 to-transparent blur-2xl"
        style={{ animationDelay: "-5.5s" }}
      />

      {/* Side vertical 35mm film strips framing the screen */}
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 hidden w-9 flex-col items-center border-r border-gold/25 bg-black/55 md:flex">
        <div className="sprocket-column">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className="sprocket-hole opacity-55" />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-9 flex-col items-center border-l border-gold/25 bg-black/55 md:flex">
        <div className="sprocket-column">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className="sprocket-hole opacity-55" />
          ))}
        </div>
      </div>

      {/* Golden floating dust motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {DUST_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-14, 14, -14],
              opacity: [0.18, 0.72, 0.18],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-gold-bright shadow-[0_0_8px_#F2C972]"
          />
        ))}
      </div>

      {/* Ornamental double frame border */}
      <div className="pointer-events-none absolute inset-5 rounded-sm border border-gold/25 sm:inset-8 md:inset-x-14" />

      {/* Center Focal Content with subtle opposite-depth foreground parallax */}
      <motion.div
        style={{ x: fgX, y: fgY }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        {/* Top Institute Badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-burgundy/55 px-4 py-1.5 text-[10px] font-semibold tracking-[0.26em] text-champagne uppercase backdrop-blur-sm sm:text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold-bright" />
          <span>{SITE_CONFIG.institute}</span>
        </motion.div>

        {/* Main Title Reveal with large transparent Phoenix right beside dead-center ABHISARGA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="mt-8"
        >
          <p className="font-hand text-2xl text-gold sm:text-3xl">
            Now Showing • Annual Techno-Cultural Fest
          </p>
          <div className="mt-2 flex flex-col items-center justify-center sm:block">
            <div className="relative inline-flex flex-col items-center sm:inline-block">
              <div className="mb-1 sm:pointer-events-none sm:absolute sm:right-full sm:top-1/2 sm:mb-0 sm:mr-2 sm:-translate-y-1/2 md:mr-3">
                <PhoenixMark
                  size={156}
                  className="h-[124px] w-[124px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)] sm:h-[148px] sm:w-[148px] md:h-[172px] md:w-[172px]"
                />
              </div>
              <h1 className="font-display text-5xl leading-[0.98] tracking-wide gold-text-gradient drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)] sm:text-7xl md:text-8xl">
                ABHISARGA
              </h1>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <span className="h-px w-10 bg-gold/60 sm:w-16" />
            <span className="font-decorative text-lg font-bold tracking-[0.28em] text-champagne sm:text-2xl">
              {SITE_CONFIG.year}
            </span>
            <span className="h-px w-10 bg-gold/60 sm:w-16" />
          </div>
        </motion.div>

        {/* Theme Banner Ticket */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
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

        {/* Supporting tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-5 max-w-xl font-serif text-base italic text-cream/85 sm:text-lg"
        >
          “Three days. Endless stories. One unforgettable celebration.”
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.75 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticTicket className="w-full sm:w-auto">
            <Link
              href="/events"
              className="ticket-btn w-full bg-gradient-to-r from-gold via-gold-bright to-gold px-8 py-4 text-xs text-charcoal shadow-[0_10px_30px_rgba(214,163,75,0.4)] sm:w-auto"
            >
              <Ticket className="h-4 w-4" />
              Register Now
            </Link>
          </MagneticTicket>
          <Link
            href="#about-story"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold/55 bg-charcoal/55 px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-champagne uppercase backdrop-blur-sm transition hover:border-gold-bright hover:bg-burgundy/60 hover:text-cream sm:w-auto"
          >
            <Compass className="h-4 w-4 text-gold" />
            Explore the Fest
          </Link>
        </motion.div>

        {/* Venue footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 flex items-center justify-center gap-2 text-[11px] tracking-[0.22em] text-champagne/70 uppercase"
        >
          <MapPin className="h-3.5 w-3.5 text-gold" />
          <span>{SITE_CONFIG.location}</span>
        </motion.div>
      </motion.div>

      {/* Bottom perforated film edge transitioning to next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5 border-t border-gold/30 bg-[#191211] sprocket-strip-h-dark opacity-85" />
    </section>
  );
}
