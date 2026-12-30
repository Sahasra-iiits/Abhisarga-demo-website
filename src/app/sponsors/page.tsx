"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Download, Mail, Minus, Sparkles, Star } from "lucide-react";
import {
  ABHISARGA_2026_STATS,
  ADDITIONAL_PARTNERS,
  PREVIOUS_SPONSORS,
  SITE_CONFIG,
  SPONSOR_BENEFITS_MATRIX,
  SPONSOR_TIERS,
} from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";
import { CinemaTiltCard } from "@/components/CinemaTiltCard";

export default function SponsorsPage() {
  const [highlightTier, setHighlightTier] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle burgundy velvet curtain backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/70 to-[#140f0d]" />
      </div>
      <div className="relative z-10">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.26em] text-gold uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Call for Sponsors • Abhisarga 2027
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-wide gold-text-gradient sm:text-6xl">
          BECOME PART OF THE SHOW.
        </h1>
        <p className="mx-auto mt-4 max-w-xl font-serif text-base leading-relaxed text-cream/80 sm:text-lg">
          Partner with IIIT Sri City for March 11–13, 2027 and reach 3,500+ students
          across 70+ institutes.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={SITE_CONFIG.brochurePath}
            download="Abhisarga-2027-Sponsorship-Brochure.pdf"
            className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-8 py-4 text-xs text-charcoal shadow-[0_10px_28px_rgba(214,163,75,0.4)]"
          >
            <Download className="h-4 w-4" />
            Download Official Brochure (PDF)
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-sm border border-gold/55 bg-burgundy/40 px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-champagne uppercase transition hover:border-gold-bright hover:text-cream"
          >
            <Mail className="h-4 w-4 text-gold" />
            {SITE_CONFIG.email}
          </a>
        </div>

        {/* Verified '26 Reach Strip */}
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 rounded-sm border border-gold/35 bg-[#1b0b0e]/85 p-5 sm:grid-cols-5">
          {ABHISARGA_2026_STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-xl text-gold-bright sm:text-2xl">
                {s.prefix ?? ""}
                {s.formatIndian ? s.value.toLocaleString("en-IN") : s.value.toLocaleString("en-US")}
                {s.suffix}
              </div>
              <div className="mt-0.5 text-[10px] font-semibold tracking-widest text-cream/70 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <MarqueeHeading title="SPONSORSHIP TIERS" subtitle="Open for Abhisarga ’27" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPONSOR_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06 }}
              onMouseEnter={() => setHighlightTier(tier.shortName.toLowerCase())}
              onMouseLeave={() => setHighlightTier(null)}
            >
              <CinemaTiltCard className="group flex flex-col justify-between rounded-sm border-2 border-gold/40 bg-gradient-to-b from-[#240b10] to-[#140a0c] p-6 shadow-xl transition hover:border-gold-bright hover:shadow-[0_28px_60px_rgba(0,0,0,0.72),0_0_32px_rgba(242,201,114,0.28)]">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-sm px-2.5 py-1 text-[10px] font-black tracking-[0.22em] text-charcoal uppercase"
                      style={{ backgroundColor: tier.accent }}
                    >
                      {tier.shortName}
                    </span>
                    <span className="font-mono text-[8px] font-bold tracking-widest text-gold/60">
                      SIGN 0{idx + 1}A
                    </span>
                  </div>
                  <Star className="h-4 w-4 text-gold/70 group-hover:text-gold-bright" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-cream">
                  {tier.name}
                </h3>
                <p className="mt-1 font-display text-3xl text-gold-bright">
                  {tier.amount}
                </p>
                <p className="mt-1 font-hand text-xl text-champagne/85">
                  {tier.tagline}
                </p>
                <ul className="mt-5 space-y-2 border-t border-gold/20 pt-4 text-xs text-cream/80">
                  {tier.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-bright" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Sponsorship Inquiry — ${tier.name} (Abhisarga 2027)`)}`}
                className="mt-6 inline-flex items-center justify-center rounded-sm border border-gold/50 py-2.5 text-[11px] font-bold tracking-[0.18em] text-gold-bright uppercase transition hover:bg-gold hover:text-charcoal"
              >
                Inquire for {tier.shortName}
              </a>
              </CinemaTiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Benefits Comparison Matrix (Exact 17 rows from Brochure pages 8-9) */}
      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <MarqueeHeading title="BENEFITS COMPARISON" subtitle="Official Brochure Matrix" compact />
        </div>

        <div className="overflow-x-auto rounded-sm border-2 border-gold/45 bg-parchment-textured text-charcoal shadow-2xl">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-burgundy/40 bg-burgundy text-cream">
                <th className="px-5 py-4 font-serif text-base font-bold">Deliverable</th>
                {["Title", "Diamond", "Platinum", "Gold", "Silver", "Bronze"].map((col) => {
                  const active = highlightTier === col.toLowerCase();
                  return (
                    <th
                      key={col}
                      className={`px-3 py-4 text-center text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                        active ? "bg-gold text-charcoal" : "text-champagne"
                      }`}
                    >
                      {col}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {SPONSOR_BENEFITS_MATRIX.map((row, i) => (
                <tr
                  key={row.benefit}
                  className={`border-b border-burgundy/15 transition hover:bg-gold/20 ${
                    i % 2 === 0 ? "bg-cream/35" : "bg-transparent"
                  }`}
                >
                  <td className="px-5 py-3 font-serif font-semibold text-burgundy">
                    {row.benefit}
                  </td>
                  {(
                    [
                      row.title,
                      row.diamond,
                      row.platinum,
                      row.gold,
                      row.silver,
                      row.bronze,
                    ] as boolean[]
                  ).map((included, j) => (
                    <td key={j} className="px-3 py-3 text-center">
                      {included ? (
                        <span className="mx-auto inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold-bright bg-burgundy text-gold-bright shadow-sm">
                          <Check className="h-4 w-4 stroke-[3]" />
                        </span>
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-charcoal/25" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Specialized / Additional Partners */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border-2 border-gold/45 bg-burgundy-textured p-8 text-center sm:p-12">
          <p className="text-xs font-bold tracking-[0.26em] text-gold-bright uppercase">
            Category Partnerships • Starting ₹1 Lakh (Brochure Page 7 &amp; 10)
          </p>
          <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
            ADDITIONAL PARTNERS
          </h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {ADDITIONAL_PARTNERS.map((cat) => (
              <div
                key={cat}
                className="flex items-center gap-2.5 rounded-sm border border-gold/30 bg-charcoal/45 px-4 py-3 text-left text-xs font-semibold text-cream/90"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gold-bright" />
                <span>{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Sponsors Wall */}
      <section className="mx-auto mt-20 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl tracking-wide gold-text-gradient sm:text-3xl">
          PREVIOUS SPONSORS &amp; PARTNERS
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {PREVIOUS_SPONSORS.map((sp) => {
            const initials = sp.name
              .replace(/[^a-zA-Z0-9\s]/g, "")
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase() ?? "")
              .join("");
            return (
              <div
                key={sp.name}
                data-cinema-lens
                className="group relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-sm border border-gold/30 bg-[#1b1212] px-3 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-gold-bright hover:shadow-[0_18px_38px_rgba(0,0,0,0.65),0_0_24px_rgba(242,201,114,0.22)]"
              >
                <div
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-bright/18 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  aria-hidden="true"
                />
                {sp.logo ? (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 p-1.5 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={sp.logo}
                      alt={`${sp.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-br from-burgundy via-[#4b0714] to-[#23060c] font-display text-xs tracking-wider text-gold-bright shadow-sm"
                    aria-hidden="true"
                  >
                    {initials}
                  </div>
                )}
                <span className="font-serif text-sm font-bold text-cream">
                  {sp.name}
                </span>
                <span className="text-[9px] tracking-wider text-gold/75 uppercase">
                  {sp.tier}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Sponsorship CTA */}
      <section className="mx-auto mt-24 max-w-3xl px-4 text-center">
        <h2 className="font-display text-3xl gold-text-gradient sm:text-5xl">
          LET’S MAKE CINEMA TOGETHER.
        </h2>
        <p className="mt-3 font-serif text-base text-cream/75">
          Reach out directly to our sponsorship desk at{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-gold-bright underline">
            {SITE_CONFIG.email}
          </a>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-champagne">
          {SITE_CONFIG.contacts.slice(0, 2).map((c) => (
            <span key={c.phone} className="rounded-full border border-gold/35 bg-burgundy/40 px-4 py-1.5">
              {c.name} ({c.role}): {c.phone}
            </span>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
