"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, ShieldCheck, Terminal, Trophy, Zap } from "lucide-react";
import { ARCHIVE_EDITIONS } from "@/data/abhisarga";
import { CinemaTiltCard } from "@/components/CinemaTiltCard";

const TRACKS_PLACEHOLDER = [
  { icon: Cpu, code: "MOD-01", title: "AI & Multimodal Systems (TBA)", desc: "Track details and problem statements will be published once officially released." },
  { icon: Code2, code: "MOD-02", title: "Full-Stack & Open Innovation (TBA)", desc: "Placeholder track card for software, SaaS, and developer tooling builds." },
  { icon: Zap, code: "MOD-03", title: "Space-Tech & Edge Compute (TBA)", desc: "Placeholder track inspired by IIIT Sri City's research ecosystem." },
  { icon: ShieldCheck, code: "MOD-04", title: "Sustainability & Civic Tech (TBA)", desc: "Placeholder track for real-world social and climate impact prototypes." },
];

const BOOT_LINES = [
  "> INIT 35MM-CRT TELEMETRY ... [OK]",
  "> LOADING ABHISARGA_HACK_2027.BIN ... [READY]",
  "> SYNCING IIIT_SRICITY ARENA ... [STANDBY]",
];

export default function HackathonPage() {
  const prevHackathons = ARCHIVE_EDITIONS[0].hackathons ?? [];
  const [bootStep, setBootStep] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setBootStep(1), 220);
    const t2 = window.setTimeout(() => setBootStep(2), 480);
    const t3 = window.setTimeout(() => setBootStep(3), 760);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0c0a0b] pt-28 pb-24 text-cream">
      {/* Retro 80s grid + subtle phosphor CRT vignette */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,127,124,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(214,163,75,0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />
      {/* Subtle CRT scanlines */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.7) 0px, rgba(255,255,255,0.7) 1px, transparent 1px, transparent 4px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 80s Broadcast CRT Terminal Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-md border-2 border-[#2fa5a0]/65 bg-[#110c0d]/95 shadow-[0_32px_86px_rgba(0,0,0,0.82),0_0_42px_rgba(47,165,160,0.16)]"
        >
          <div className="flex items-center justify-between border-b border-gold/25 bg-[#1e1214] px-4 py-2.5 text-[11px] font-mono text-gold">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d43b3f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2fa5a0]" />
              <span className="ml-2 tracking-wider">abhisarga@iiits:~/hackathon-2027</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[#2fa5a0]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2fa5a0]" />
              STATUS: TBA
            </span>
          </div>

          <div className="p-8 text-center sm:p-12">
            {/* Sequential terminal boot readout */}
            <div className="mx-auto mb-6 max-w-md space-y-1 rounded-sm border border-[#2fa5a0]/25 bg-black/50 px-4 py-3 text-left font-mono text-[10px] text-[#66dbd6]">
              {BOOT_LINES.slice(0, bootStep).map((line) => (
                <p key={line}>{line}</p>
              ))}
              {bootStep < 3 && (
                <span className="inline-block h-3 w-2 animate-pulse bg-[#66dbd6]" />
              )}
            </div>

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

        {/* Hardware Cartridge Track Modules */}
        <section className="mt-20">
          <h2 className="text-center font-display text-3xl gold-text-gradient">
            THEMES &amp; TRACKS <span className="text-lg text-[#2fa5a0]">(PLACEHOLDER)</span>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {TRACKS_PLACEHOLDER.map((t, idx) => {
              const Icon = t.icon;
              return (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.55 }}
                  data-cinema-lens
                >
                  <CinemaTiltCard className="relative rounded-sm border border-gold/35 bg-[#171112]/90 p-6 transition hover:border-[#2fa5a0] hover:shadow-[0_22px_48px_rgba(47,165,160,0.18)]">
                    <span className="absolute right-4 top-4 font-mono text-[9px] font-bold tracking-widest text-[#2fa5a0]/70">
                      {t.code}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#2fa5a0]/40 bg-[#0d1c1c]">
                      <Icon className="h-6 w-6 text-[#66dbd6]" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-cream">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm text-cream/70">{t.desc}</p>
                  </CinemaTiltCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Verified Previous Edition Hackathons (Tape-Cartridge Style) */}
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
            {prevHackathons.map((h, idx) => (
              <motion.div
                key={h.name}
                data-cinema-lens
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative overflow-hidden rounded-sm border-2 border-gold/45 bg-burgundy/35 p-6 shadow-xl transition hover:border-gold-bright hover:shadow-[0_26px_54px_rgba(0,0,0,0.72),0_0_24px_rgba(242,201,114,0.2)]"
              >
                <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                  <Trophy className="h-5 w-5 text-gold-bright" />
                  <span className="font-mono text-xs font-bold text-[#66dbd6]">
                    {h.participants}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-cream">
                  {h.name}
                </h3>
                <p className="mt-1 font-display text-xl text-gold-bright">
                  {h.prize}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-cream/75">
                  {h.description}
                </p>
              </motion.div>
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
