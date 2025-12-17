import type { Claim, LostItem } from "./types";

export const mockItems: LostItem[] = [
  {
    id: "item-1",
    title: "Student ID – BSc ICT",
    category: "student-id",
    description: "Student ID card for a Bachelor of Science in Information Technology student.",
    ownerName: "A. K. M.",
    idNumberMasked: "ADM: SCT211-0XXX/2022",
    locationFound: "JKUAT Library (Main)",
    dateFound: "2025-09-12",
    state: "listed",
  },
  {
    id: "item-2",
    title: "National ID – Initials J.K.",
    category: "national-id",
    description: "Kenyan National ID. Full number not displayed for security.",
    ownerName: "J. K.",
    idNumberMasked: "ID: 29XXXXXX",
    locationFound: "Pavilion Walkway",
    dateFound: "2025-09-10",
    state: "claimed",
  },
  {
    id: "item-3",
    title: "ATM Card – Cooperative Bank",
    category: "atm-card",
    description: "ATM card belonging to a JKUAT student. Bank notified.",
    ownerName: "M. N.",
    idNumberMasked: "Card: **** **** **** 21",
    locationFound: "Hall 6 Canteen",
    dateFound: "2025-09-09",
    state: "paid",
  },
];

export const mockClaims: Claim[] = [
  {
    id: "CLM-2025-0001",
    itemId: "item-2",
    claimantName: "John Kamau",
    admissionOrStaffNo: "SCT211-0123/2022",
    phone: "07xx xxx xxx",
    email: "john.kamau@example.com",
    justification: "I lost my national ID near Pavilion on 10th Sept on my way from the library.",
    createdAt: "2025-09-12T09:30:00Z",
    status: "approved",
    paymentStatus: "paid",
    recoveryFee: 200,
    finderCouponAmount: 50,
  },
  {
    id: "CLM-2025-0002",
    itemId: "item-1",
    claimantName: "Alice Mwangi",
    admissionOrStaffNo: "SCS221-0456/2023",
    phone: "07xx xxx xxx",
    email: "alice.mwangi@example.com",
    justification: "My student ID went missing in the main library on 12th Sept.",
    createdAt: "2025-09-13T11:15:00Z",
    status: "submitted",
    paymentStatus: "pending",
    recoveryFee: 200,
    finderCouponAmount: 50,
  },
];


