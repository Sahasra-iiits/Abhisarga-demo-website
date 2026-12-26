export type ScreenplayCategory =
  | "Ceremony"
  | "Hackathon"
  | "Technical"
  | "Non-Technical"
  | "Workshop"
  | "Guest Talk"
  | "Pro Show";

export interface ScreenplayEvent {
  id: string;
  timeStart: string;
  timeEnd: string;
  title: string;
  category: ScreenplayCategory;
  description: string;
  venue: string;
  image: string;
  parallelGroup?: string; // Events sharing the same parallelGroup render side-by-side as simultaneous branches
  isPlaceholder?: boolean;
}

export interface ScreenplayDay {
  day: 1 | 2 | 3;
  label: string;
  date: string;
  dateShort: string;
  chapterTitle: string;
  tagline: string;
  events: ScreenplayEvent[];
}

/**
 * ABHISARGA 2027 — THE THREE-DAY SCREENPLAY
 * Structured data-driven schedule. Organizers can update event names,
 * timings, venues, categories, and images directly here.
 *
 * All entries below are clearly marked placeholders until official
 * March 11–13, 2027 schedules are published.
 */
export const SCREENPLAY_DAYS: ScreenplayDay[] = [
  {
    day: 1,
    label: "DAY 01",
    date: "March 11, 2027",
    dateShort: "MAR 11",
    chapterTitle: "Act I — The Premiere",
    tagline: "Curtains rise, cameras roll, and the fest officially begins.",
    events: [
      {
        id: "d1-opening",
        timeStart: "TBA",
        timeEnd: "Morning",
        title: "Opening Ceremony & Lamp Lighting (Sample)",
        category: "Ceremony",
        description:
          "Placeholder slot for the inaugural address, welcome film, and formal launch of Abhisarga 2027.",
        venue: "Main Auditorium (TBA)",
        image:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
      {
        id: "d1-hack-kickoff",
        timeStart: "TBA",
        timeEnd: "Midday",
        title: "Hackathon Kickoff & Briefing (Sample)",
        category: "Hackathon",
        description:
          "Simultaneous placeholder slot for problem statement reveal and team check-in.",
        venue: "Innovation Lab (TBA)",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
        parallelGroup: "d1-midday",
        isPlaceholder: true,
      },
      {
        id: "d1-workshop",
        timeStart: "TBA",
        timeEnd: "Midday",
        title: "Cinema & Tech Workshop (Sample)",
        category: "Workshop",
        description:
          "Simultaneous placeholder slot for hands-on industry workshop and interactive demo.",
        venue: "Seminar Hall (TBA)",
        image:
          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
        parallelGroup: "d1-midday",
        isPlaceholder: true,
      },
      {
        id: "d1-cultural",
        timeStart: "TBA",
        timeEnd: "Afternoon",
        title: "Opening Cultural Competitions (Sample)",
        category: "Non-Technical",
        description:
          "Placeholder slot for preliminary music, dance, and dramatics showcases.",
        venue: "Open Air Stage (TBA)",
        image:
          "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
      {
        id: "d1-proshow",
        timeStart: "TBA",
        timeEnd: "Night",
        title: "Day 01 Pro Show — Headliner Reveal Soon",
        category: "Pro Show",
        description:
          "Opening night headliner performance beneath the main stage marquee lights.",
        venue: "Main Stage (TBA)",
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
    ],
  },
  {
    day: 2,
    label: "DAY 02",
    date: "March 12, 2027",
    dateShort: "MAR 12",
    chapterTitle: "Act II — The Crescendo",
    tagline: "Peak energy, intense sprints, guest insights, and centerstage magic.",
    events: [
      {
        id: "d2-guest",
        timeStart: "TBA",
        timeEnd: "Morning",
        title: "Distinguished Guest Talk (Sample)",
        category: "Guest Talk",
        description:
          "Placeholder keynote session with leaders from academia, tech, and creative industries.",
        venue: "Main Auditorium (TBA)",
        image:
          "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
      {
        id: "d2-tech",
        timeStart: "TBA",
        timeEnd: "Afternoon",
        title: "Flagship Technical Competitions (Sample)",
        category: "Technical",
        description:
          "Simultaneous placeholder slot for coding, AI/ML, and hardware events.",
        venue: "Academic Block (TBA)",
        image:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        parallelGroup: "d2-afternoon",
        isPlaceholder: true,
      },
      {
        id: "d2-film",
        timeStart: "TBA",
        timeEnd: "Afternoon",
        title: "Short Film & Photography Showcase (Sample)",
        category: "Non-Technical",
        description:
          "Simultaneous placeholder slot celebrating retro storytelling and campus cinematography.",
        venue: "Screening Hall (TBA)",
        image:
          "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
        parallelGroup: "d2-afternoon",
        isPlaceholder: true,
      },
      {
        id: "d2-proshow",
        timeStart: "TBA",
        timeEnd: "Night",
        title: "Day 02 Pro Show — Headliner Reveal Soon",
        category: "Pro Show",
        description:
          "Centerstage marquee night featuring our flagship Day 02 performer.",
        venue: "Main Stage (TBA)",
        image:
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
    ],
  },
  {
    day: 3,
    label: "DAY 03",
    date: "March 13, 2027",
    dateShort: "MAR 13",
    chapterTitle: "Act III — The Grand Finale",
    tagline: "Final demos, curtain calls, and one last unforgettable night.",
    events: [
      {
        id: "d3-hack-finale",
        timeStart: "TBA",
        timeEnd: "Morning",
        title: "Hackathon Final Judging & Demos (Sample)",
        category: "Hackathon",
        description:
          "Placeholder slot for finalist team pitches, live demos, and jury Q&A.",
        venue: "Innovation Lab (TBA)",
        image:
          "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
      {
        id: "d3-awards",
        timeStart: "TBA",
        timeEnd: "Evening",
        title: "Valedictory & Prize Distribution (Sample)",
        category: "Ceremony",
        description:
          "Placeholder awards ceremony honoring winners across all technical and cultural tracks.",
        venue: "Main Stage (TBA)",
        image:
          "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
      {
        id: "d3-proshow",
        timeStart: "TBA",
        timeEnd: "Night",
        title: "Day 03 Pro Show — Grand Finale Reveal Soon",
        category: "Pro Show",
        description:
          "Closing night concert bringing down the curtain on Abhisarga 2027.",
        venue: "Main Stage (TBA)",
        image:
          "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80",
        isPlaceholder: true,
      },
    ],
  },
];
