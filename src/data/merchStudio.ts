import type { MerchProcessStatus, MerchStageNumber, ShortlistedDesign, StoreConfig } from "@/types/merch";

export const MERCH_STAGES: {
  num: MerchStageNumber;
  label: string;
  shortTitle: string;
  caption: string;
}[] = [
  { num: 1, label: "ACT 01", shortTitle: "Submit Design", caption: "Student Submissions" },
  { num: 2, label: "ACT 02", shortTitle: "Shortlist", caption: "Curated Finalists" },
  { num: 3, label: "ACT 03", shortTitle: "Campus Vote", caption: "1 Verified Vote" },
  { num: 4, label: "ACT 04", shortTitle: "Winner Reveal", caption: "Official Design" },
  { num: 5, label: "ACT 05", shortTitle: "Order Merch", caption: "Tees & Hoodies" },
];

export const PROCESS_STATUS_LABELS: Record<MerchProcessStatus, string> = {
  SUBMISSIONS_OPEN: "Design Submissions Open",
  UNDER_REVIEW: "Submissions Under Review",
  SHORTLIST_ANNOUNCED: "Shortlist Announced",
  VOTING_OPEN: "Voting Open",
  VOTING_CLOSED: "Voting Closed",
  WINNER_ANNOUNCED: "Winning Design Announced",
  ORDERS_OPEN: "Orders Open",
  ORDERS_CLOSED: "Orders Closed",
};

/**
 * STORE CONFIGURATION — Single source of truth for organisers.
 * Prices, deadlines, stock limits, and payment methods are intentionally null
 * until officially confirmed by the Abhisarga 2027 team.
 */
export const DEFAULT_STORE_CONFIG: StoreConfig = {
  currentStatus: "SUBMISSIONS_OPEN",
  tshirtPriceInr: null, // Official T-shirt price TBA
  hoodiePriceInr: null, // Official Hoodie price TBA
  submissionDeadline: null, // Official deadline TBA
  votingWindow: null, // Official voting dates TBA
  orderWindow: null, // Official ordering window TBA
  showLiveVoteCounts: false,
  googleDriveConfigured: false,
  paymentGatewayConfigured: false,
};

/**
 * DEMO / SAMPLE SHORTLIST CONCEPTS
 * Clearly labeled as preview concepts until official student submissions
 * are reviewed and shortlisted by the Abhisarga organizing team.
 */
export const DEMO_SHORTLISTED_DESIGNS: ShortlistedDesign[] = [
  {
    id: "demo-01",
    designNumber: "D-01",
    title: "Marquee Nights (Demo Concept)",
    designerDisplayName: "Demo Concept • Official Designer TBA",
    merchType: "both",
    shortDescription:
      "Placeholder concept preview illustrating how shortlisted retro marquee typography designs will appear for campus voting.",
    frontImage:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    backImage:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
    accentColor: "#4B0714",
    isDemoSample: true,
  },
  {
    id: "demo-02",
    designNumber: "D-02",
    title: "Midnight Premiere Hoodie (Demo Concept)",
    designerDisplayName: "Demo Concept • Official Designer TBA",
    merchType: "hoodie",
    shortDescription:
      "Placeholder hoodie concept preview demonstrating front/back mockup inspection inside the voting gallery.",
    frontImage:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    backImage:
      "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=800&q=80",
    accentColor: "#191817",
    isDemoSample: true,
  },
  {
    id: "demo-03",
    designNumber: "D-03",
    title: "35mm Talkies Edition (Demo Concept)",
    designerDisplayName: "Demo Concept • Official Designer TBA",
    merchType: "t-shirt",
    shortDescription:
      "Placeholder T-shirt concept preview showing film-frame graphic balance prior to live student voting.",
    frontImage:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    backImage:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    accentColor: "#690D1C",
    isDemoSample: true,
  },
];

export const AVAILABLE_SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
