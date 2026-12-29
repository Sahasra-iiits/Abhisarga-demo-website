"use client";

import {
  Camera,
  Code2,
  Cpu,
  HelpCircle,
  Music2,
  Sparkles,
  Terminal,
  Theater,
} from "lucide-react";
import type { ClubUnit } from "@/data/grandCinema";

interface CollaborativeClubIdentityProps {
  clubs: ClubUnit[];
  compact?: boolean;
  tone?: "light" | "dark";
  showEmblems?: boolean;
}

function getTrackIcon(clubId: string) {
  if (clubId === "iota" || clubId.includes("programming")) return Code2;
  if (clubId === "epoch" || clubId.includes("ai") || clubId.includes("ml")) return Sparkles;
  if (clubId === "meraki" || clubId.includes("music") || clubId.includes("band")) return Music2;
  if (clubId.includes("hardware") || clubId.includes("robotics")) return Cpu;
  if (clubId.includes("quiz")) return HelpCircle;
  if (clubId.includes("photo") || clubId.includes("film")) return Camera;
  if (clubId.includes("theatre") || clubId.includes("drama") || clubId.includes("cultural")) return Theater;
  return Terminal;
}

export function ClubEmblem({
  club,
  compact,
  sizeClass,
}: {
  club: ClubUnit;
  compact?: boolean;
  sizeClass?: string;
}) {
  const size = sizeClass ?? (compact ? "h-10 w-10" : "h-12 w-12");
  const iconSize = sizeClass ? "h-7 w-7" : compact ? "h-5 w-5" : "h-6 w-6";

  if (club.logo) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gold/75 bg-white/95 p-0.5 shadow-md ${size}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={club.logo}
          alt={`${club.name} logo`}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const Icon = getTrackIcon(club.id);
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-gold/75 bg-gradient-to-br from-[#6a1522] via-[#4b0714] to-[#23050b] text-gold-bright shadow-md ${size}`}
      aria-hidden="true"
    >
      <Icon className={iconSize} />
    </span>
  );
}

/**
 * Renders either a single club logo/emblem badge or a merged collaborative
 * identity (CLUB A × CLUB B inside a shared ornamental frame) whenever an
 * event has multiple participating clubs.
 */
export function CollaborativeClubIdentity({
  clubs,
  compact = false,
  tone = "light",
  showEmblems = true,
}: CollaborativeClubIdentityProps) {
  if (clubs.length === 0) return null;

  const isCollab = clubs.length > 1;
  const textClass = tone === "dark" ? "text-champagne" : "text-[#3f1612]";
  const borderClass =
    tone === "dark"
      ? "border-gold/45 bg-[#1b0b0e]/85"
      : "border-[#6b2626]/35 bg-[#fbf3e3]/90";

  if (!isCollab) {
    const club = clubs[0];
    return (
      <div
        className={`inline-flex max-w-full items-center gap-2.5 rounded-full border ${
          showEmblems ? "py-1 pl-1 pr-3" : "px-3 py-1"
        } ${borderClass}`}
      >
        {showEmblems && <ClubEmblem club={club} compact={compact} />}
        <span
          className={`truncate font-mono font-bold tracking-[0.12em] uppercase ${
            compact ? "text-[10px]" : "text-[11px]"
          } ${textClass}`}
        >
          {club.name}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center gap-2 rounded-sm border-2 border-dashed px-2.5 py-1.5 ${borderClass}`}
    >
      {clubs.map((club, idx) => (
        <span key={club.id} className="inline-flex items-center gap-1.5">
          {idx > 0 && (
            <span
              className="font-serif text-sm font-black text-gold-bright"
              aria-label="in collaboration with"
            >
              ×
            </span>
          )}
          {showEmblems && <ClubEmblem club={club} compact={compact} />}
          <span
            className={`font-mono font-bold tracking-[0.1em] uppercase ${
              compact ? "text-[9px]" : "text-[10px]"
            } ${textClass}`}
          >
            {club.name}
          </span>
        </span>
      ))}
    </div>
  );
}
