export interface ProShowSocials {
  instagram?: { handle: string; url: string };
  youtube?: { handle: string; url: string };
  spotify?: { handle: string; url: string };
  x?: { handle: string; url: string };
}

export interface ProShow {
  day: 1 | 2 | 3;
  dayLabel: string;
  date: string;
  dateShort: string;
  artistName: string;
  bandName?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  socials?: ProShowSocials;
  category: string;
  tagline: string;
  description: string; // Full short description shown inside the click-to-open detail modal
  venue: string;
  showTime: string;
  highlights: string[];
  image: string;
  accentLabel: string;
  isPlaceholder?: boolean;
}

/**
 * ABHISARGA 2027 — OFFICIAL PRO SHOWS LINEUP
 * Replace placeholder entries below once official headliners, bands,
 * photos, bios, and social handles are confirmed.
 * Zero fake artist names or social handles are invented.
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
    description:
      "Placeholder overview for the Day 01 Pro Show at Abhisarga 2027. Once officially announced, this card will display the performer's biography, signature tracks, band lineup, and verified social media profiles.",
    venue: "Main Stage (TBA)",
    showTime: "Evening · Time TBA",
    highlights: ["Opening Night Premiere", "Live Band & Stage Lights", "IIIT Sri City Main Stage"],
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
    description:
      "Placeholder overview for the Day 02 centerstage Pro Show. Official artist details, short bio, setlist vibe, and verified Instagram/YouTube/Spotify links will be updated immediately upon reveal.",
    venue: "Main Stage (TBA)",
    showTime: "Evening · Time TBA",
    highlights: ["Centerstage Headliner", "Full Concert Production", "Retro & Cinema Lighting"],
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
    description:
      "Placeholder overview for the Day 03 Grand Finale Pro Show. Official performer details, short bio, stage timings, and verified social media handles will appear here as soon as confirmed.",
    venue: "Main Stage (TBA)",
    showTime: "Night · Time TBA",
    highlights: ["Grand Finale Concert", "Closing Curtain Call", "Unforgettable Campus Night"],
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85",
    accentLabel: "GRAND FINALE",
    isPlaceholder: true,
  },
];
