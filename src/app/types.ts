export type ItemCategory =
  | "student-id"
  | "staff-id"
  | "national-id"
  | "passport"
  | "atm-card"
  | "academic-doc"
  | "other";

export type ItemLifecycleState =
  | "found"
  | "listed"
  | "claimed"
  | "paid"
  | "retrieved"
  | "archived";

export interface LostItem {
  id: string;
  title: string;
  category: ItemCategory;
  description: string;
  ownerName?: string;
  idNumberMasked?: string;
  locationFound: string;
  dateFound: string; // ISO
  thumbnailUrl?: string;
  state: ItemLifecycleState;
}

export type PaymentStatus = "pending" | "paid" | "pay-on-collection";

export interface Claim {
  id: string;
  itemId: string;
  claimantName: string;
  admissionOrStaffNo: string;
  phone: string;
  email?: string;
  justification: string;
  createdAt: string;
  status: "submitted" | "approved" | "rejected" | "ready-for-pickup" | "completed";
  paymentStatus: PaymentStatus;
  recoveryFee: number;
  finderCouponAmount: number;
}

export interface AdminSummaryStats {
  totalItems: number;
  activeClaims: number;
  paidClaims: number;
  retrievedToday: number;
}


