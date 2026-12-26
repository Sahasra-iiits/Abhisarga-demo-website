export interface ProShow {
  day: 1 | 2 | 3;
  dayLabel: string;
  date: string;
  dateShort: string;
  artistName: string;
  bandName?: string;
  instagramHandle?: string; // Leave undefined until officially confirmed — hidden in UI when absent
  instagramUrl?: string;
  category: string;
  tagline: string;
  image: string;
  accentLabel: string;
  isPlaceholder?: boolean;
}

/**
 * ABHISARGA 2027 — OFFICIAL PRO SHOWS LINEUP
 * Replace placeholder entries below once official headliners, bands,
 * photos, and Instagram profiles are confirmed.
 * No fake artist names or Instagram handles are used.
 */
export const PRO_SHOWS: ProShow[] = [
  {
    day: 1,
    dayLabel: "DAY 01",
    date: "March 11, 2027",
    dateShort: "MAR 11",
    artistName: "Headliner Reveal Soon",
    bandName: "Opening Night Act · TBA",
    category: "Live Concert",
    tagline: "The opening night begins under the grand marquee.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1000&q=85",
    accentLabel: "PREMIERE NIGHT",
    isPlaceholder: true,
  },
  {
    day: 2,
    dayLabel: "DAY 02",
    date: "March 12, 2027",
    dateShort: "MAR 12",
    artistName: "Headliner Reveal Soon",
    bandName: "Centerstage Feature · TBA",
    category: "Live Band / Pro Show",
    tagline: "High-voltage music, lights, and an electric campus crowd.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85",
    accentLabel: "SHOWSTOPPER",
    isPlaceholder: true,
  },
  {
    day: 3,
    dayLabel: "DAY 03",
    date: "March 13, 2027",
    dateShort: "MAR 13",
    artistName: "Headliner Reveal Soon",
    bandName: "Grand Finale Act · TBA",
    category: "Finale Night",
    tagline: "One final curtain call to close Abhisarga 2027 in style.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85",
    accentLabel: "GRAND FINALE",
    isPlaceholder: true,
  },
];
