"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/abhisarga";
import { MarqueeHeading } from "@/components/MarqueeHeading";

const TEAM_FILTERS = [
  "All",
  "Core Team",
  "Marketing & Sponsorship",
  "Faculty Coordinators",
  "Technical Team",
  "Creative Team",
  "Event Coordinators",
] as const;

export default function MembersPage() {
  const [filter, setFilter] = useState<string>("All");
  const visible =
    filter === "All"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.team === filter);

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Dramatic velvet curtain backdrop behind the Cast & Crew credits */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/footer/velvet-curtain.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/70 to-[#140f0d]" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <MarqueeHeading
          title="CAST & CREW"
          subtitle="The Minds Behind Abhisarga ’27"
        />
        <p className="mx-auto mt-5 max-w-2xl font-serif text-base text-cream/75">
          Starring the organizing team bringing Retro &amp; Indian Cinema to life at
          IIIT Sri City. Brochure-verified leads are listed alongside placeholder crew
          slots pending final roster updates.
        </p>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {TEAM_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 text-[11px] font-bold tracking-wider uppercase transition ${
                filter === f
                  ? "border-gold-bright bg-gold text-charcoal"
                  : "border-gold/35 bg-burgundy/30 text-champagne hover:border-gold"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Credits Portrait Grid */}
      <div className="mx-auto mt-14 grid max-w-6xl gap-7 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {visible.map((member, idx) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group overflow-hidden rounded-sm border-2 border-gold/40 bg-[#1a1112] p-3 text-center shadow-xl transition hover:-translate-y-1 hover:border-gold-bright"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-gold/25">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover grayscale-[0.25] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              {member.isPlaceholder && (
                <span className="absolute right-2 top-2 rounded-sm bg-black/75 px-2 py-0.5 text-[9px] font-semibold tracking-wider text-champagne uppercase">
                  Placeholder
                </span>
              )}
            </div>
            <div className="mt-4">
              <p className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                {member.designation}
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-cream">
                {member.name}
              </h3>
              <p className="mt-0.5 text-xs text-cream/60">{member.department}</p>
              {member.phone && (
                <a
                  href={`tel:+91${member.phone}`}
                  className="mt-2 inline-flex items-center gap-1 text-xs text-champagne transition hover:text-gold-bright"
                >
                  <Phone className="h-3 w-3 text-gold" />
                  {member.phone}
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
