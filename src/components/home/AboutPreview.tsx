"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Film } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { ClapperDivider } from "@/components/ClapperDivider";

export function AboutPreview() {
  return (
    <section
      id="about-story"
      className="bg-parchment-textured relative overflow-hidden py-20 text-charcoal sm:py-28"
    >
      {/* Subtle decorative corner flourishes */}
      <div className="pointer-events-none absolute left-4 top-4 h-12 w-12 border-l-2 border-t-2 border-burgundy/35 sm:left-8 sm:top-8" />
      <div className="pointer-events-none absolute right-4 top-4 h-12 w-12 border-r-2 border-t-2 border-burgundy/35 sm:right-8 sm:top-8" />
      <div className="pointer-events-none absolute bottom-4 left-4 h-12 w-12 border-b-2 border-l-2 border-burgundy/35 sm:bottom-8 sm:left-8" />
      <div className="pointer-events-none absolute bottom-4 right-4 h-12 w-12 border-b-2 border-r-2 border-burgundy/35 sm:bottom-8 sm:right-8" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Refined, calm editorial heading (replaces flashing marquee bulbs) */}
        <div className="mb-14 text-center">
          <p className="text-[11px] font-bold tracking-[0.32em] text-maroon/80 uppercase">
            Opening Credits · Reel 01
          </p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <span className="hidden h-px w-14 bg-burgundy/40 sm:block" />
            <h2 className="font-display text-3xl tracking-wide text-burgundy sm:text-5xl">
              THE STORY BEHIND THE MAGIC
            </h2>
            <span className="hidden h-px w-14 bg-burgundy/40 sm:block" />
          </div>
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center gap-4">
              {/* Official IIIT Sri City College Logo */}
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-gold/70 bg-white p-1 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logos/iiit-sricity.png"
                  alt="IIIT Sri City official logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="vintage-stamp inline-flex items-center gap-2 px-3 py-1 text-[10px] font-bold text-burgundy uppercase">
                <Film className="h-3.5 w-3.5" />
                Institute of National Importance
              </div>
            </div>

            <h3 className="font-serif text-3xl font-bold leading-tight text-burgundy sm:text-4xl">
              Where timeless Indian cinema meets tomorrow’s innovation.
            </h3>

            <p className="mt-5 font-serif text-base leading-relaxed text-charcoal/85 sm:text-lg">
              {SITE_CONFIG.instituteAbout}
            </p>

            <p className="mt-4 font-serif text-base leading-relaxed text-charcoal/85">
              Abhisarga is our flagship annual techno-cultural celebration — uniting
              technology, creativity, culture, innovation, and entertainment on one
              grand stage. In 2026, over 180+ students worked behind the scenes to
              deliver three unforgettable days of hackathons, competitions, guest
              talks, and live performances.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="ticket-btn bg-burgundy px-7 py-3.5 text-xs text-cream shadow-[0_8px_22px_rgba(75,7,20,0.3)] hover:bg-maroon"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="font-hand text-2xl font-semibold text-maroon">
                Lights. Camera. Abhisarga!
              </span>
            </div>
          </motion.div>

          {/* Vintage Framed Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Background rotated frame */}
              <div className="absolute -right-3 -top-3 hidden h-full w-full rotate-3 border-2 border-gold/70 bg-burgundy/10 sm:block" />

              {/* Main vintage poster frame */}
              <div className="relative overflow-hidden border-4 border-burgundy bg-cream p-3 shadow-[0_22px_48px_rgba(42,4,11,0.28)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/abhisarga26/shiva-dance-ensemble.jpg"
                    alt="Real Abhisarga '26 classical dance ensemble performing on stage"
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/65 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-cream">
                    <div>
                      <p className="font-hand text-xl text-gold-bright">IIIT Sri City</p>
                      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                        Annual Techno-Cultural Fest
                      </p>
                    </div>
                    <span className="rounded bg-burgundy/90 px-2.5 py-1 text-[10px] font-bold tracking-widest text-gold-bright">
                      EST. 2013
                    </span>
                  </div>
                </div>
              </div>

              {/* Overlapping Polaroid */}
              <div className="mt-4 w-56 -rotate-3 border-2 border-gold/60 bg-cream p-2 shadow-xl sm:absolute sm:-bottom-8 sm:-left-10 sm:mt-0">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src="/images/cinematic/about/studio-desk.jpg"
                    alt="Vintage Indian cinema director's desk with antique brass reel and lens"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="mt-1.5 text-center font-hand text-base text-burgundy">
                  Retro &amp; Indian Cinema
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-20">
          <ClapperDivider scene="SCENE 02" label="THE LEGACY" />
        </div>
      </div>
    </section>
  );
}
