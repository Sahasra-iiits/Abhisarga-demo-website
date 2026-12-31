"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Download, Mail, Minus, Phone, Sparkles } from "lucide-react";
import {
  ABHISARGA_2026_STATS,
  ADDITIONAL_PARTNERS,
  PREVIOUS_SPONSORS,
  SITE_CONFIG,
  SPONSOR_BENEFITS_MATRIX,
  SPONSOR_TIERS,
} from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";

export default function SponsorsPage() {
  const [highlightTier, setHighlightTier] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Subtle burgundy velvet curtain backdrop matching other routes */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/76 to-[#140f0d]" />
      </div>

      <div className="relative z-10">
        {/* === 1. CLEAN EDITORIAL HERO === */}
        <section className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Call for Sponsors · Abhisarga 2027
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-wide gold-text-gradient sm:text-6xl">
            BECOME PART OF THE SHOW
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-base leading-relaxed text-cream/80 sm:text-lg">
            Partner with IIIT Sri City for March 11–13, 2027 and put your brand in front
            of 3,500+ students from 70+ institutes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={SITE_CONFIG.brochurePath}
              download="Abhisarga-2027-Sponsorship-Brochure.pdf"
              className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-8 py-3.5 text-xs text-charcoal shadow-[0_10px_28px_rgba(214,163,75,0.36)]"
            >
              <Download className="h-4 w-4" />
              Download Brochure (PDF)
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/45 bg-black/35 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-champagne transition hover:border-gold-bright hover:bg-burgundy/40 hover:text-cream"
            >
              <Mail className="h-4 w-4 text-gold" />
              {SITE_CONFIG.email}
            </a>
          </div>

          {/* Sleek hairline-divided KPI strip (zero clutter) */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-y-6 border-y border-gold/25 py-7 sm:grid-cols-5 sm:divide-x sm:divide-gold/20">
            {ABHISARGA_2026_STATS.map((s) => (
              <div key={s.label} className="px-3 text-center">
                <div className="font-display text-2xl tracking-wide text-gold-bright">
                  {s.prefix ?? ""}
                  {s.formatIndian ? s.value.toLocaleString("en-IN") : s.value.toLocaleString("en-US")}
                  {s.suffix}
                </div>
                <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-cream/65 uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* === 2. REFINED SPONSORSHIP TIERS (equal-height, calm luxury hierarchy) === */}
        <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <MarqueeHeading title="SPONSORSHIP TIERS" subtitle="Open for Abhisarga ’27" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SPONSOR_TIERS.map((tier, idx) => {
              const isFlagship = tier.shortName === "TITLE";
              return (
                <motion.article
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05, duration: 0.45 }}
                  onMouseEnter={() => setHighlightTier(tier.shortName.toLowerCase())}
                  onMouseLeave={() => setHighlightTier(null)}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border bg-gradient-to-b p-7 shadow-[0_18px_42px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1 ${
                    isFlagship
                      ? "border-gold-bright/75 from-[#2f0c14] via-[#1c090e] to-[#12090b] hover:shadow-[0_26px_60px_rgba(0,0,0,0.65),0_0_28px_rgba(242,201,114,0.22)]"
                      : "border-gold/30 from-[#1f0d11] to-[#130b0d] hover:border-gold/75"
                  }`}
                >
                  {/* Subtle tier accent top bar */}
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                    style={{ backgroundColor: tier.accent }}
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
                        {tier.shortName} TIER
                      </span>
                      {isFlagship && (
                        <span className="rounded-full border border-gold-bright/60 bg-gold/15 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-gold-bright uppercase">
                          Flagship
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-bold text-cream">
                      {tier.name}
                    </h3>
                    <p className="mt-2 font-display text-3xl tracking-wide text-gold-bright">
                      {tier.amount}
                    </p>
                    <p className="mt-1.5 text-xs text-champagne/75">
                      {tier.tagline}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-gold/15 pt-5 text-sm text-cream/85">
                      {tier.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span className="leading-snug">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Sponsorship Inquiry — ${tier.name} (Abhisarga 2027)`)}`}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm border py-3 text-[11px] font-bold tracking-[0.18em] uppercase transition ${
                      isFlagship
                        ? "border-gold-bright bg-gold text-charcoal hover:bg-gold-bright"
                        : "border-gold/45 bg-transparent text-gold-bright hover:border-gold-bright hover:bg-gold hover:text-charcoal"
                    }`}
                  >
                    Inquire for {tier.shortName}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* === 3. COHESIVE DARK & GOLD BENEFITS COMPARISON MATRIX === */}
        <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <MarqueeHeading title="BENEFITS COMPARISON" subtitle="Official Brochure Matrix" compact />
            <p className="mt-3 text-xs tracking-wide text-champagne/65">
              Hover a tier above or a column below to inspect included deliverables.
            </p>
          </div>

          <div className="overflow-x-auto rounded-sm border border-gold/35 bg-[#150c0e]/95 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gold/35 bg-[#2a0a12]">
                  <th className="sticky left-0 z-10 bg-[#2a0a12] px-5 py-4 font-serif text-sm font-bold tracking-wide text-cream sm:text-base">
                    Deliverable
                  </th>
                  {["Title", "Diamond", "Platinum", "Gold", "Silver", "Bronze"].map((col) => {
                    const active = highlightTier === col.toLowerCase();
                    return (
                      <th
                        key={col}
                        onMouseEnter={() => setHighlightTier(col.toLowerCase())}
                        onMouseLeave={() => setHighlightTier(null)}
                        className={`cursor-default px-3 py-4 text-center font-mono text-[10px] font-bold tracking-[0.2em] uppercase transition ${
                          active ? "bg-gold text-charcoal" : "text-gold-bright"
                        }`}
                      >
                        {col}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/12">
                {SPONSOR_BENEFITS_MATRIX.map((row, i) => (
                  <tr
                    key={row.benefit}
                    className={`transition hover:bg-gold/10 ${
                      i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
                    }`}
                  >
                    <td className="sticky left-0 bg-[#150c0e] px-5 py-3.5 text-sm font-medium text-cream/90">
                      {row.benefit}
                    </td>
                    {(
                      [
                        { key: "title", ok: row.title },
                        { key: "diamond", ok: row.diamond },
                        { key: "platinum", ok: row.platinum },
                        { key: "gold", ok: row.gold },
                        { key: "silver", ok: row.silver },
                        { key: "bronze", ok: row.bronze },
                      ] as const
                    ).map((cell) => {
                      const active = highlightTier === cell.key;
                      return (
                        <td
                          key={cell.key}
                          className={`px-3 py-3.5 text-center transition ${
                            active ? "bg-gold/10" : ""
                          }`}
                        >
                          {cell.ok ? (
                            <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full border border-gold/70 bg-burgundy/80 text-gold-bright">
                              <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                            </span>
                          ) : (
                            <Minus className="mx-auto h-4 w-4 text-cream/20" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* === 4. SPECIALIZED / ADDITIONAL PARTNERS (Clean Typographic Grid) === */}
        <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-gold/30 bg-[#1a0b0f]/80 p-8 sm:p-12">
            <div className="text-center">
              <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-gold uppercase">
                Category Partnerships · Starting ₹1 Lakh
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-wide text-cream sm:text-4xl">
                ADDITIONAL PARTNERS
              </h2>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_PARTNERS.map((cat, idx) => (
                <div
                  key={cat}
                  className="flex items-center justify-between gap-3 rounded-sm border border-gold/20 bg-black/30 px-4 py-3.5 transition hover:border-gold/55 hover:bg-burgundy/30"
                >
                  <span className="text-sm font-medium text-cream/90">{cat}</span>
                  <span className="font-mono text-[10px] font-bold text-gold/60">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === 5. PREVIOUS SPONSORS & PARTNERS (Uniform Ivory Logo Plaques) === */}
        <section className="mx-auto mt-24 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-gold uppercase">
            Trusted By Brands Across Editions
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-wide gold-text-gradient sm:text-4xl">
            PREVIOUS SPONSORS &amp; PARTNERS
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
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
                  className="group flex flex-col items-center rounded-sm border border-gold/25 bg-[#181011] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
                >
                  {/* Uniform ivory plaque keeps every logo crisp and balanced */}
                  <div className="flex h-16 w-full items-center justify-center rounded-[2px] bg-[#f7efe0] px-3 py-2">
                    {sp.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={sp.logo}
                        alt={`${sp.name} logo`}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className="font-display text-base tracking-wider text-burgundy">
                        {initials}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-serif text-sm font-bold leading-tight text-cream">
                    {sp.name}
                  </p>
                  <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-gold/75 uppercase">
                    {sp.tier}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* === 6. CLEAN CLOSING DESK CTA === */}
        <section className="mx-auto mt-24 max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-gold/35 bg-gradient-to-b from-[#260b12] to-[#140a0c] px-6 py-12 text-center shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:px-12">
            <h2 className="font-display text-3xl tracking-wide gold-text-gradient sm:text-4xl">
              LET’S MAKE CINEMA TOGETHER
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-serif text-base text-cream/80">
              Speak directly with our sponsorship desk to customize a partnership for
              Abhisarga 2027.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("Sponsorship Inquiry — Abhisarga 2027")}`}
                className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-8 py-3.5 text-xs text-charcoal shadow-[0_10px_28px_rgba(214,163,75,0.34)]"
              >
                <Mail className="h-4 w-4" />
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-3 border-t border-gold/15 pt-6 text-xs text-champagne/85">
              {SITE_CONFIG.contacts.slice(0, 2).map((c) => (
                <a
                  key={c.phone}
                  href={`tel:+91${c.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-black/30 px-4 py-1.5 transition hover:border-gold-bright hover:text-cream"
                >
                  <Phone className="h-3 w-3 text-gold" />
                  <span>
                    {c.name} ({c.role}): {c.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
