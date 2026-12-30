"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { PhoenixMark } from "./PhoenixMark";

const END_CREDITS = [
  { role: "PRESENTED BY", name: "IIIT SRI CITY" },
  { role: "FESTIVAL", name: "ABHISARGA 2027" },
  { role: "THEME", name: "RETRO & INDIAN CINEMA" },
  { role: "DATES", name: "MARCH 11–13, 2027" },
  { role: "FLAGSHIP", name: "PRO SHOWS • HACKATHONS • CULTURE" },
  { role: "DIRECTED BY", name: "STUDENTS OF IIIT SRI CITY" },
];

export function Footer() {
  const finaleRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: finaleRef,
    offset: ["start end", "end end"],
  });

  // Projector beam gently narrows as the viewer scrolls to the very end
  const beamScaleX = useTransform(scrollYProgress, [0.15, 0.95], [1.18, 0.42]);
  const beamOpacity = useTransform(scrollYProgress, [0.05, 0.55, 1], [0.2, 0.65, 0.34]);
  const endCardScale = useTransform(scrollYProgress, [0.2, 0.9], [0.92, 1.04]);
  const phoenixOpacity = useTransform(scrollYProgress, [0.3, 0.85], [0.55, 1]);

  return (
    <footer className="relative overflow-hidden bg-[#0b0607] text-cream">
      {/* Animated horizontal film strip border */}
      <div className="relative border-y-2 border-gold/40 bg-[#191211] py-2.5">
        <div className="sprocket-strip-h-dark h-3 w-full opacity-80" />
        <div className="mt-2 overflow-hidden">
          <div
            className="animate-marquee flex items-center gap-10 whitespace-nowrap font-display text-xs tracking-[0.3em] text-champagne/80 uppercase"
            style={{ animationDuration: "70s" }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="flex items-center gap-10">
                <span>★ ABHISARGA 2027</span>
                <span className="text-gold">RETRO &amp; INDIAN CINEMA</span>
                <span>MARCH 11–13, 2027</span>
                <span className="text-gold">END REEL • FRM {58 + (i % 4)}A</span>
              </span>
            ))}
          </div>
        </div>
        <div className="sprocket-strip-h-dark mt-2 h-3 w-full opacity-80" />
      </div>

      {/* Main Ending-Credits Footer Content */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <PhoenixMark size={52} className="drop-shadow-[0_4px_12px_rgba(214,163,75,0.28)]" />
              <div>
                <h2 className="font-display text-2xl tracking-wider gold-text-gradient">
                  {SITE_CONFIG.name}
                </h2>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-champagne/80 uppercase">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs text-champagne">
              <MapPin className="h-4 w-4 text-gold" />
              <span>{SITE_CONFIG.location}</span>
            </div>

            {/* Subtle Slow-Scrolling Film Credits Window */}
            <div className="relative mt-6 h-28 overflow-hidden rounded-sm border border-gold/25 bg-[#120a0b]/90 px-4">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-[#120a0b] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-[#120a0b] to-transparent" />
              <div className="animate-credits-roll flex flex-col gap-3 py-4 text-center">
                {[...END_CREDITS, ...END_CREDITS].map((item, idx) => (
                  <div key={`${item.role}-${idx}`} className="leading-tight">
                    <span className="block font-mono text-[8px] font-bold tracking-[0.28em] text-gold/75 uppercase">
                      {item.role}
                    </span>
                    <span className="font-serif text-xs font-bold tracking-wider text-cream/85">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-bold tracking-[0.25em] text-gold uppercase">
              Showtimes &amp; Pages
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 text-sm text-cream/75">
              {[
                { label: "Home", href: "/" },
                { label: "Events", href: "/events" },
                { label: "Sponsors", href: "/sponsors" },
                { label: "Hackathon", href: "/hackathon" },
                { label: "Archive", href: "/archive" },
                { label: "Merchandise", href: "/merchandise" },
                { label: "Crew", href: "/members" },
                { label: "FAQs", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition hover:text-gold-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-5">
            <h3 className="mb-4 text-xs font-bold tracking-[0.25em] text-gold uppercase">
              Box Office &amp; Sponsorship
            </h3>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="flex items-center gap-2.5 text-sm text-champagne transition hover:text-gold-bright"
            >
              <Mail className="h-4 w-4 text-gold" />
              <span>{SITE_CONFIG.email}</span>
            </a>

            <div className="mt-4 space-y-1.5 text-xs text-cream/70">
              {SITE_CONFIG.contacts.map((c) => (
                <div key={c.phone} className="flex items-center justify-between border-b border-gold/10 pb-1">
                  <span>
                    {c.name} <span className="text-gold/70">({c.role})</span>
                  </span>
                  <a
                    href={`tel:+91${c.phone}`}
                    className="inline-flex items-center gap-1 text-champagne hover:text-gold-bright"
                  >
                    <Phone className="h-3 w-3" />
                    {c.phone}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne transition hover:border-gold hover:bg-gold/15 hover:text-gold-bright"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.x}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne transition hover:border-gold hover:bg-gold/15 hover:text-gold-bright"
                aria-label="X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne transition hover:border-gold hover:bg-gold/15 hover:text-gold-bright"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* === GRAND FINALE — "THE END" PROJECTOR SHUTDOWN === */}
      <div
        ref={finaleRef}
        className="relative flex flex-col items-center justify-center overflow-hidden border-t border-gold/15 bg-[#050303] px-6 py-16 text-center"
      >
        {/* Narrowing warm projector light aperture */}
        <motion.div
          style={{ scaleX: beamScaleX, opacity: beamOpacity }}
          className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-40 max-w-3xl -translate-y-1/2 rounded-full blur-3xl"
          aria-hidden="true"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(255,228,150,0.68) 0%, rgba(214,163,75,0.22) 48%, transparent 78%)",
            }}
          />
        </motion.div>

        <motion.div
          style={{ scale: endCardScale }}
          className="relative z-10 flex flex-col items-center"
        >
          <motion.div style={{ opacity: phoenixOpacity }}>
            <PhoenixMark
              size={60}
              className="drop-shadow-[0_0_24px_rgba(242,201,114,0.45)]"
            />
          </motion.div>

          <p className="mt-4 font-mono text-[9px] font-bold tracking-[0.42em] text-gold/80 uppercase">
            REEL 01 • END OF FEATURE
          </p>
          <p className="mt-2 font-serif text-4xl font-extrabold italic tracking-[0.14em] gold-text-gradient sm:text-5xl">
            THE END
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-bright shadow-[0_0_8px_#F2C972]" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </div>
          <p className="mt-4 font-hand text-xl text-champagne/80">
            See you under the lights · March 11–13, 2027
          </p>
          <p className="mt-5 text-[11px] text-cream/40">
            © 2027 Abhisarga, IIIT Sri City. All Rights Reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
