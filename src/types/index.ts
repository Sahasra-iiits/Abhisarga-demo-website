export type EventCategory = "technical" | "non-technical";

export interface FestEvent {
  id: string;
  title: string;
  category: EventCategory;
  subCategory: string;
  shortDescription: string;
  description: string;
  image: string;
  dayLabel: string; // e.g., "Day 1 • TBA"
  venue: string; // "TBA" until official confirmation
  prizePool?: string;
  featured?: boolean;
  isSampleData?: boolean;
}

export interface SponsorTier {
  name: string;
  amount: string;
  shortName: string;
  tagline: string;
  accent: string;
  highlights: string[];
}

export interface BenefitRow {
  benefit: string;
  title: boolean;
  diamond: boolean;
  platinum: boolean;
  gold: boolean;
  silver: boolean;
  bronze: boolean;
}

export interface PhotoWallItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: "portrait" | "square" | "landscape" | "tall";
  tilt: number;
  clipType: "wood" | "binder" | "tape";
  size: "sm" | "md" | "lg";
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  team: "Core Team" | "Faculty Coordinators" | "Technical Team" | "Event Coordinators" | "Creative Team" | "Marketing & Sponsorship";
  department: string;
  image: string;
  phone?: string;
  linkedin?: string;
  instagram?: string;
  isPlaceholder?: boolean;
}

export interface MerchItem {
  id: string;
  name: string;
  category: "T-Shirts" | "Hoodies" | "Totes" | "Posters" | "Accessories";
  price: number;
  tag: string;
  description: string;
  image: string;
  sizes: string[];
  accentColor: string;
}

export interface ArchiveEdition {
  year: string;
  title: string;
  dates: string;
  summary: string;
  stats: { label: string; value: string }[];
  guestTalks?: { name: string; role: string }[];
  hackathons?: { name: string; prize: string; participants: string; description: string }[];
  media: {
    id: string;
    src: string;
    caption: string;
    category: "Performances" | "Hackathons" | "Technical events" | "Non-technical events" | "Guest talks" | "Campus life" | "Behind the scenes";
  }[];
}

export interface FAQItem {
  id: string;
  category: "General" | "Registration" | "Events" | "Hackathon" | "Accommodation" | "Merchandise" | "Sponsorship";
  question: string;
  answer: string;
}
