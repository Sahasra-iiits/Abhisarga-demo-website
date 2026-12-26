"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code2, Cpu, ShieldCheck, Terminal, Trophy, Zap } from "lucide-react";
import { ARCHIVE_EDITIONS } from "@/data/abhisarga";
import { CinemaTiltCard } from "@/components/CinemaTiltCard";

const TRACKS_PLACEHOLDER = [
  { icon: Cpu, title: "AI & Multimodal Systems (TBA)", desc: "Track details and problem statements will be published once officially released." },
  { icon: Code2, title: "Full-Stack & Open Innovation (TBA)", desc: "Placeholder track card for software, SaaS, and developer tooling builds." },
  { icon: Zap, title: "Space-Tech & Edge Compute (TBA)", desc: "Placeholder track inspired by IIIT Sri City's research ecosystem." },
  { icon: ShieldCheck, title: "Sustainability & Civic Tech (TBA)", desc: "Placeholder track for real-world social and climate impact prototypes." },
];

export default function HackathonPage() {
  const prevHackathons = ARCHIVE_EDITIONS[0].hackathons ?? [];

  return (
    <div className="min-h-screen bg-[#0c0a0b] pt-28 pb-24 text-cream">
      {/* Subtle retro-tech grid background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,127,124,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(214,163,75,0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Terminal Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-md border-2 border-[#2fa5a0]/55 bg-[#120d0e]/95 shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
        >
          <div className="flex items-center justify-between border-b border-gold/25 bg-[#1e1214] px-4 py-2.5 text-[11px] font-mono text-gold">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d43b3f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2fa5a0]" />
              <span className="ml-2 tracking-wider">abhisarga@iiits:~/hackathon-2027</span>
            </div>
            <span className="text-[#2fa5a0]">STATUS: TBA</span>
          </div>

          <div className="p-8 text-center sm:p-12">
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.26em] text-[#2fa5a0] uppercase">
              <Terminal className="h-4 w-4" />
              Retro-Tech Flagship Microsite
            </p>
            <h1 className="mt-4 font-display text-4xl tracking-wide gold-text-gradient sm:text-6xl">
              HACKATHON 2027
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-base text-cream/80 sm:text-lg">
              Build bold ideas inside a vintage cinema-meets-terminal arena. Official
              2027 hackathon dates, tracks, rules, prize pool, and registration links
              will be announced soon.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <span className="ticket-btn cursor-not-allowed bg-[#2fa5a0]/30 px-7 py-3.5 text-xs text-cream">
                Registration Opening Soon
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-sm border border-gold/50 px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-champagne uppercase transition hover:border-gold-bright hover:text-cream"
              >
                Partner With Hackathon
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Placeholder Tracks */}
        <section className="mt-20">
          <h2 className="text-center font-display text-3xl gold-text-gradient">
            THEMES &amp; TRACKS <span className="text-lg text-[#2fa5a0]">(PLACEHOLDER)</span>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {TRACKS_PLACEHOLDER.map((t) => {
              const Icon = t.icon;
              return (
                <CinemaTiltCard
                  key={t.title}
                  className="rounded-sm border border-gold/30 bg-[#171112]/90 p-6 transition hover:border-[#2fa5a0]"
                >
                  <Icon className="h-7 w-7 text-[#2fa5a0]" />
                  <h3 className="mt-4 font-serif text-xl font-bold text-cream">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm text-cream/70">{t.desc}</p>
                </CinemaTiltCard>
              );
            })}
          </div>
        </section>

        {/* Verified Previous Edition Hackathons (from Brochure page 5) */}
        <section className="mt-20">
          <div className="text-center">
            <span className="inline-block rounded-full border border-gold/40 bg-burgundy/50 px-4 py-1 text-[10px] font-bold tracking-[0.25em] text-gold-bright uppercase">
              Verified Reference • Abhisarga ’26
            </span>
            <h2 className="mt-3 font-display text-3xl text-cream sm:text-4xl">
              LAST EDITION HACKATHONS
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {prevHackathons.map((h) => (
              <div
                key={h.name}
                className="rounded-sm border-2 border-gold/40 bg-burgundy/35 p-6 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <Trophy className="h-5 w-5 text-gold-bright" />
                  <span className="font-mono text-xs font-bold text-[#2fa5a0]">
                    {h.participants}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold text-cream">
                  {h.name}
                </h3>
                <p className="mt-1 font-display text-xl text-gold-bright">
                  {h.prize}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-cream/75">
                  {h.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline & Rules Notice */}
        <section className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-gold/30 bg-[#140d0e] p-6">
            <h3 className="font-mono text-sm font-bold tracking-widest text-gold uppercase">
              // TIMELINE &amp; JUDGING
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              Official check-in timings, hacking duration, mentorship rounds, and
              judging rubrics are currently being finalized. Check back closer to
              March 11–13, 2027.
            </p>
          </div>
          <div className="rounded-sm border border-gold/30 bg-[#140d0e] p-6">
            <h3 className="font-mono text-sm font-bold tracking-widest text-gold uppercase">
              // RULES &amp; RULEBOOK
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
