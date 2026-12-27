export type MerchProcessStatus =
  | "SUBMISSIONS_OPEN"
  | "UNDER_REVIEW"
  | "SHORTLIST_ANNOUNCED"
  | "VOTING_OPEN"
  | "VOTING_CLOSED"
  | "WINNER_ANNOUNCED"
  | "ORDERS_OPEN"
  | "ORDERS_CLOSED";

export type MerchStageNumber = 1 | 2 | 3 | 4 | 5;

export type ApparelType = "t-shirt" | "hoodie" | "both";

export type SubmissionStatus =
  | "Submitted"
  | "Under Review"
  | "Shortlisted"
  | "Not Selected"
  | "Withdrawn";

export interface DesignSubmissionPayload {
  studentName: string;
  collegeEmail: string;
  studentId: string;
  department: string;
  designTitle: string;
  description: string;
  merchType: ApparelType;
  acceptedOriginality: boolean;
  acceptedRules: boolean;
}

export interface ShortlistedDesign {
  id: string;
  designNumber: string;
  title: string;
  designerDisplayName: string;
  merchType: ApparelType;
  shortDescription: string;
  frontImage: string;
  backImage: string;
  accentColor: string;
  isDemoSample?: boolean;
}

export interface MerchOrderItem {
  productId: string;
  productName: string;
  type: "t-shirt" | "hoodie";
  size: string;
  quantity: number;
  unitPrice: number | null; // null until official pricing is confirmed
}

export interface StoreConfig {
  currentStatus: MerchProcessStatus;
  tshirtPriceInr: number | null;
  hoodiePriceInr: number | null;
  submissionDeadline: string | null;
  votingWindow: string | null;
  orderWindow: string | null;
  showLiveVoteCounts: boolean;
  googleDriveConfigured: boolean;
  paymentGatewayConfigured: boolean;
}
