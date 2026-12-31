"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, ShieldCheck, Sparkles, Trophy, Zap } from "lucide-react";
import { ARCHIVE_EDITIONS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";

const TRACKS_PLACEHOLDER = [
  {
    icon: Cpu,
    code: "TRACK 01",
    title: "AI & Multimodal Systems",
    desc: "Track details and problem statements will be published once officially released.",
  },
  {
    icon: Code2,
    code: "TRACK 02",
    title: "Full-Stack & Open Innovation",
    desc: "Placeholder track card for software, SaaS, and developer tooling builds.",
  },
  {
    icon: Zap,
    code: "TRACK 03",
    title: "Space-Tech & Edge Compute",
    desc: "Placeholder track inspired by IIIT Sri City's research ecosystem.",
  },
  {
    icon: ShieldCheck,
    code: "TRACK 04",
    title: "Sustainability & Civic Tech",
    desc: "Placeholder track for real-world social and climate impact prototypes.",
  },
];

export default function HackathonPage() {
  const prevHackathons = ARCHIVE_EDITIONS[0].hackathons ?? [];

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Dramatic velvet curtain backdrop — visually unified with /sponsors, /members, /contact */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/76 to-[#140f0d]" />
      </div>

      {/* Warm overhead golden stage spotlight */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-[460px] w-[780px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, rgba(242,201,114,0.14) 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* === 1. UNIFIED CINEMA HEADER === */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <MarqueeHeading
            title="HACKATHON 2027"
            subtitle="Flagship Build-A-Thon · Abhisarga ’27"
          />
        </motion.header>

        {/* === 2. FEATURE PRESENTATION HERO CARD (Burgundy & Antique Gold) === */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-sm border-2 border-gold/45 bg-burgundy-textured px-6 py-12 text-center shadow-[0_28px_72px_rgba(0,0,0,0.62)] sm:px-12 sm:py-16"
        >
          {/* Ornate brass corner brackets */}
          <span className="pointer-events-none absolute left-4 top-4 h-7 w-7 border-l-2 border-t-2 border-gold/50" aria-hidden="true" />
          <span className="pointer-events-none absolute right-4 top-4 h-7 w-7 border-r-2 border-t-2 border-gold/50" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b-2 border-l-2 border-gold/50" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b-2 border-r-2 border-gold/50" aria-hidden="true" />

          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-black/35 px-4 py-1 font-mono text-[10px] font-bold tracking-[0.26em] text-gold-bright uppercase">
            <Sparkles className="h-3 w-3" />
            March 11–13, 2027 · Details TBA
          </span>

          <h2 className="mt-5 font-serif text-3xl font-extrabold leading-tight text-cream sm:text-4xl">
            Where Bold Engineering Meets the Big Screen
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-serif text-base leading-relaxed text-cream/80 sm:text-lg">
            Build high-impact prototypes alongside top student teams at IIIT Sri City.
            Official 2027 tracks, schedule, rules, prize pool, and registration links
            will be released here soon.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <span className="ticket-btn cursor-not-allowed border border-gold/45 bg-gold/15 px-8 py-3.5 text-xs text-champagne">
              Registration Opening Soon
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/55 bg-black/35 px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-gold-bright uppercase transition hover:border-gold-bright hover:bg-gold hover:text-charcoal"
            >
              Partner With Hackathon
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.section>

        {/* === 3. THEMES & TRACKS (Clean 2x2 Gold-Framed Cards) === */}
        <section className="mt-24">
          <div className="mb-12 text-center">
            <MarqueeHeading
              title="THEMES & TRACKS"
              subtitle="Tentative Preview · TBA"
              compact
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {TRACKS_PLACEHOLDER.map((t, idx) => {
              const Icon = t.icon;
              return (
                <motion.article
                  key={t.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                  className="group relative flex flex-col rounded-sm border border-gold/30 bg-gradient-to-b from-[#1f0d11] to-[#140b0c] p-7 shadow-[0_18px_42px_rgba(0,0,0,0.45)] transition duration-300 hover:-translate-y-1 hover:border-gold/75"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/45 bg-burgundy/60 text-gold-bright">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-gold/30 bg-black/30 px-3 py-0.5 font-mono text-[9px] font-bold tracking-[0.22em] text-champagne/80 uppercase">
                      {t.code} · TBA
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-bold text-cream transition group-hover:text-gold-bright">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/75">
                    {t.desc}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* === 4. LAST EDITION HACKATHONS (Verified Abhisarga '26 Reference) === */}
        <section className="mt-24">
          <div className="mb-12 text-center">
            <MarqueeHeading
              title="LAST EDITION HACKATHONS"
              subtitle="Verified Reference · Abhisarga ’26"
              compact
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {prevHackathons.map((h, idx) => (
              <motion.article
                key={h.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                className="flex h-full flex-col justify-between rounded-sm border border-gold/40 bg-burgundy-textured p-6 shadow-[0_20px_48px_rgba(0,0,0,0.5)] transition duration-300 hover:-translate-y-1 hover:border-gold-bright"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gold/25 pb-3">
                    <Trophy className="h-5 w-5 text-gold-bright" />
                    <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-champagne uppercase">
                      {h.participants}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-cream">
                    {h.name}
                  </h3>
                  <p className="mt-1 font-display text-xl text-gold-bright">
                    {h.prize}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-cream/75">
                    {h.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* === 5. TIMELINE & RULES NOTICES === */}
        <section className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-gold/30 bg-[#170e0f] p-7">
            <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
              Schedule
            </p>
            <h3 className="mt-2 font-serif text-xl font-bold text-cream">
              Timeline &amp; Judging
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              Official check-in timings, hacking duration, mentorship rounds, and
              judging rubrics are currently being finalized. Check back closer to
              March 11–13, 2027.
            </p>
          </div>
          <div className="rounded-sm border border-gold/30 bg-[#170e0f] p-7">
            <p className="font-mono text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
              Guidelines
            </p>
            <h3 className="mt-2 font-serif text-xl font-bold text-cream">
              Rules &amp; Rulebook
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              Eligibility rules, team size limits, IP policy, and the downloadable
              participant rulebook PDF will be posted here upon announcement.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
