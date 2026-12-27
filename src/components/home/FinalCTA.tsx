"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Ticket } from "lucide-react";
import { SITE_CONFIG } from "@/data/abhisarga";
import { CinemaTextReveal, MagneticTicket } from "@/components/motion/CinemaMotion";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#190509] py-28 text-center text-cream">
      {/* Custom Nano Banana deep burgundy velvet closing curtains backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 25%, rgba(242,201,114,0.12) 0%, rgba(18,4,8,0.45) 55%, rgba(12,3,6,0.92) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-hand text-3xl text-gold-bright sm:text-4xl">
            The Curtain Rises Soon…
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-wide drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)] sm:text-6xl md:text-7xl">
            <CinemaTextReveal text="YOUR STORY" wordClassName="gold-text-gradient" />
            <br />
            <CinemaTextReveal text="STARTS HERE." wordClassName="gold-text-gradient" delay={0.14} />
          </h2>
          <p className="mt-4 font-decorative text-lg font-bold tracking-[0.26em] text-champagne sm:text-xl">
            {SITE_CONFIG.name} • {SITE_CONFIG.dates}
          </p>
          <p className="mx-auto mt-3 max-w-lg font-serif text-base italic text-cream/80">
            IIIT Sri City, Andhra Pradesh
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticTicket>
              <Link
                href="/events"
                className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-10 py-4 text-sm text-charcoal shadow-[0_12px_36px_rgba(214,163,75,0.45)]"
              >
                <Ticket className="h-4 w-4" />
                Register Now
              </Link>
            </MagneticTicket>
            <Link
              href="/sponsors"
              className="inline-flex items-center justify-center rounded-sm border border-gold/60 bg-charcoal/50 px-8 py-4 text-xs font-bold tracking-[0.2em] text-champagne uppercase transition hover:border-gold-bright hover:text-cream"
            >
              Sponsor the Fest
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
