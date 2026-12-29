import { FEST_EVENTS } from "@/data/abhisarga";
import type { EventCategory, FestEvent } from "@/types";

export interface ClubUnit {
  id: string;
  name: string;
  shortCode: string;
  /** Optional real image path when official club logos are added to /public */
  logo?: string;
  /** Track category this unit appears under */
  category: EventCategory;
}

export type PosterVariant = "ornate" | "marquee" | "dossier" | "arch";

export interface CinemaEvent extends FestEvent {
  serial: string;
  clubIds: string[];
  posterVariant: PosterVariant;
  accentTone: string;
  timeLabel: string;
  prizeLabel: string;
  registrationUrl?: string;
}

const POSTER_VARIANTS: PosterVariant[] = ["ornate", "marquee", "dossier", "arch"];
const ACCENT_TONES = ["#8B1423", "#6B3A18", "#4B0714", "#2E2118"];

/**
 * Participating clubs (uses user-provided club names: Meraki, IOTA, Epoch;
 * replace or add official logo paths in /public/images/logos/ when available).
 */
export const CLUB_UNITS: ClubUnit[] = [
  { id: "iota", name: "IOTA", shortCode: "IO", category: "technical" },
  { id: "epoch", name: "Epoch", shortCode: "EP", category: "technical" },
  { id: "meraki", name: "Meraki", shortCode: "MK", category: "non-technical" },
  { id: "club-cultural", name: "Cultural Desk (TBA)", shortCode: "CD", category: "non-technical" },
];

const EVENT_CLUB_MAP: Record<string, string[]> = {
  "tech-sample-01": ["iota"],
  "tech-sample-02": ["iota"],
  "tech-sample-03": ["iota", "epoch"], // Collaborative example showcasing IOTA × Epoch
  "tech-sample-04": ["epoch"],
  "nontech-sample-01": ["meraki"],
  "nontech-sample-02": ["meraki"],
  "nontech-sample-03": ["meraki", "club-cultural"],
  "nontech-sample-04": ["club-cultural"],
};

/**
 * Map existing FEST_EVENTS directly into CinemaEvent posters.
 * Missing official details (time, prize pool, registration link) stay clearly TBA.
 */
export const CINEMA_EVENTS: CinemaEvent[] = FEST_EVENTS.map((ev, idx) => {
  const clubIds = EVENT_CLUB_MAP[ev.id] ?? [
    ev.category === "technical" ? "iota" : "meraki",
  ];
  return {
    ...ev,
    serial: `${ev.category === "technical" ? "T" : "NT"}-${String(idx + 1).padStart(2, "0")}`,
    clubIds,
    posterVariant: POSTER_VARIANTS[idx % POSTER_VARIANTS.length],
    accentTone: ACCENT_TONES[idx % ACCENT_TONES.length],
    timeLabel: "Time TBA",
    prizeLabel: ev.prizePool ?? "Prize TBA",
  };
});

export function getClubsForEvent(event: CinemaEvent): ClubUnit[] {
  return event.clubIds
    .map((id) => CLUB_UNITS.find((c) => c.id === id))
    .filter((c): c is ClubUnit => Boolean(c));
}

export function getClubsForCategory(category: EventCategory): ClubUnit[] {
  return CLUB_UNITS.filter((c) => c.category === category);
}
