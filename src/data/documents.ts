import type { CountryCode } from "@/lib/constants"
import type { IssuedDocument, IssuedDocumentStatus } from "./types"

const documents: IssuedDocument[] = [
  // Uganda
  { id: "doc-ug-001", documentNumber: "LIC-UG-2024-00142", type: "license", holderName: "James Ochieng", holderId: "CM-UG-001", issuedDate: "2024-06-15", expiryDate: "2025-06-14", status: "valid", description: "Trade License — General Merchandise", issuingOfficer: "Sarah Nakamya", country: "UG" },
  { id: "doc-ug-002", documentNumber: "TTL-UG-2023-00087", type: "title_deed", holderName: "Rose Namuli", holderId: "CM-UG-002", issuedDate: "2023-03-20", expiryDate: null, status: "valid", description: "Freehold Title — Block 7, Kololo", issuingOfficer: "David Ssempala", country: "UG" },
  { id: "doc-ug-003", documentNumber: "OCP-UG-2024-00031", type: "occupation_permit", holderName: "Samuel Kato", holderId: "CM-UG-003", issuedDate: "2024-01-10", expiryDate: "2025-01-09", status: "expired", description: "Occupation Permit — Industrial Area Plot 23", issuingOfficer: "Sarah Nakamya", country: "UG" },
  { id: "doc-ug-004", documentNumber: "TRN-UG-2024-00215", type: "transport_license", holderName: "Brian Wasswa", holderId: "CM-UG-005", issuedDate: "2024-08-01", expiryDate: "2025-07-31", status: "valid", description: "PSV License — Kampala-Entebbe Route", issuingOfficer: "Moses Lubega", country: "UG" },
  { id: "doc-ug-005", documentNumber: "TRF-UG-2024-00019", type: "property_transfer", holderName: "Diana Atim", holderId: "CM-UG-004", issuedDate: "2024-05-22", expiryDate: null, status: "valid", description: "Transfer Deed — WAK-001-2021 to Diana Atim", issuingOfficer: "David Ssempala", country: "UG" },
  { id: "doc-ug-006", documentNumber: "LIC-UG-2023-00098", type: "license", holderName: "Acme Investments Ltd", holderId: "CM-UG-008", issuedDate: "2023-04-01", expiryDate: "2024-03-31", status: "expired", description: "Trade License — Real Estate Agency", issuingOfficer: "Sarah Nakamya", country: "UG" },
  { id: "doc-ug-007", documentNumber: "LIC-UG-2024-00301", type: "license", holderName: "Grace Achieng", holderId: "CM-UG-006", issuedDate: "2024-09-15", expiryDate: "2025-09-14", status: "suspended", description: "Food Handling License — Mukono Town", issuingOfficer: "Moses Lubega", country: "UG" },
  { id: "doc-ug-008", documentNumber: "OCP-UG-2025-00005", type: "occupation_permit", holderName: "Lake View Hotels Ltd", holderId: "CM-UG-010", issuedDate: "2025-01-20", expiryDate: "2026-01-19", status: "pending_verification", description: "Occupation Permit — Airport Road Hotel Extension", issuingOfficer: "Sarah Nakamya", country: "UG" },
  // Uganda — about to expire (within 30–60 days)
  { id: "doc-ug-009", documentNumber: "LIC-UG-2025-00410", type: "license", holderName: "James Ochieng", holderId: "CM-UG-001", issuedDate: "2025-04-01", expiryDate: "2026-03-31", status: "valid", description: "Trade License — Hardware Supplies", issuingOfficer: "Sarah Nakamya", country: "UG" },
  { id: "doc-ug-010", documentNumber: "LIC-UG-2025-00422", type: "license", holderName: "Rose Namuli", holderId: "CM-UG-002", issuedDate: "2025-03-20", expiryDate: "2026-03-19", status: "valid", description: "Market Trade License — Owino Market", issuingOfficer: "Moses Lubega", country: "UG" },
  { id: "doc-ug-011", documentNumber: "TRN-UG-2025-00318", type: "transport_license", holderName: "Samuel Kato", holderId: "CM-UG-003", issuedDate: "2025-04-15", expiryDate: "2026-04-14", status: "valid", description: "PSV License — Kampala-Jinja Route", issuingOfficer: "Moses Lubega", country: "UG" },
  { id: "doc-ug-012", documentNumber: "LIC-UG-2025-00435", type: "license", holderName: "Diana Atim", holderId: "CM-UG-004", issuedDate: "2025-03-25", expiryDate: "2026-03-24", status: "valid", description: "Food Handling License — Kabalagala", issuingOfficer: "Sarah Nakamya", country: "UG" },
  // Uganda — expired licenses (2+ months, subject to 50% late fee)
  { id: "doc-ug-013", documentNumber: "LIC-UG-2024-00289", type: "license", holderName: "Brian Wasswa", holderId: "CM-UG-005", issuedDate: "2024-12-01", expiryDate: "2025-11-30", status: "expired", description: "Trade License — Auto Parts Dealer", issuingOfficer: "Sarah Nakamya", country: "UG" },
  { id: "doc-ug-014", documentNumber: "LIC-UG-2024-00195", type: "license", holderName: "James Ochieng", holderId: "CM-UG-001", issuedDate: "2024-10-15", expiryDate: "2025-10-14", status: "expired", description: "Concert License — Lugogo Cricket Oval", issuingOfficer: "Moses Lubega", country: "UG" },
  // Kenya
  { id: "doc-ke-001", documentNumber: "LIC-KE-2024-00456", type: "license", holderName: "Wambui Njoroge", holderId: "CM-KE-001", issuedDate: "2024-07-01", expiryDate: "2025-06-30", status: "valid", description: "Single Business Permit — Karen", issuingOfficer: "John Kamau", country: "KE" },
  { id: "doc-ke-002", documentNumber: "TTL-KE-2024-00112", type: "title_deed", holderName: "Peter Otieno", holderId: "CM-KE-002", issuedDate: "2024-02-14", expiryDate: null, status: "valid", description: "Leasehold Title — Moi Avenue, CBD", issuingOfficer: "Mary Wanjiku", country: "KE" },
  { id: "doc-ke-003", documentNumber: "TRN-KE-2024-00089", type: "transport_license", holderName: "Safari Holdings Ltd", holderId: "CM-KE-003", issuedDate: "2024-04-10", expiryDate: "2025-04-09", status: "revoked", description: "PSV License — Nairobi-Mombasa Route", issuingOfficer: "John Kamau", country: "KE" },
  { id: "doc-ke-004", documentNumber: "LIC-KE-2025-00023", type: "license", holderName: "Mohammed Hassan", holderId: "CM-KE-005", issuedDate: "2025-01-05", expiryDate: "2026-01-04", status: "pending_verification", description: "Trade License — Tudor Mixed Use", issuingOfficer: "Mary Wanjiku", country: "KE" },
  // Kenya — about to expire
  { id: "doc-ke-005", documentNumber: "LIC-KE-2025-00078", type: "license", holderName: "Wambui Njoroge", holderId: "CM-KE-001", issuedDate: "2025-04-10", expiryDate: "2026-04-09", status: "valid", description: "Food Handling License — Karen Mall", issuingOfficer: "John Kamau", country: "KE" },
  // Kenya — expired 2+ months
  { id: "doc-ke-006", documentNumber: "LIC-KE-2024-00390", type: "license", holderName: "Peter Otieno", holderId: "CM-KE-002", issuedDate: "2024-11-01", expiryDate: "2025-10-31", status: "expired", description: "Trade License — Moi Avenue Electronics", issuingOfficer: "Mary Wanjiku", country: "KE" },
  // Ghana
  { id: "doc-gh-001", documentNumber: "LIC-GH-2024-00234", type: "license", holderName: "Nana Akua Frimpong", holderId: "CM-GH-001", issuedDate: "2024-05-01", expiryDate: "2025-04-30", status: "valid", description: "Business Operating Permit — Airport Residential", issuingOfficer: "Kwesi Mensah", country: "GH" },
  { id: "doc-gh-002", documentNumber: "TTL-GH-2023-00067", type: "title_deed", holderName: "Emmanuel Tetteh", holderId: "CM-GH-002", issuedDate: "2023-11-20", expiryDate: null, status: "valid", description: "Freehold Title — Osu Oxford Street", issuingOfficer: "Ama Darko", country: "GH" },
  { id: "doc-gh-003", documentNumber: "TRF-GH-2024-00011", type: "property_transfer", holderName: "Kwame Asante", holderId: "CM-GH-009", issuedDate: "2024-10-05", expiryDate: null, status: "pending_verification", description: "Transfer Deed — ACC-004-2022 to Kwame Asante", issuingOfficer: "Kwesi Mensah", country: "GH" },
  { id: "doc-gh-004", documentNumber: "OCP-GH-2024-00044", type: "occupation_permit", holderName: "Western Gold Mining Co", holderId: "CM-GH-008", issuedDate: "2024-03-15", expiryDate: "2025-03-14", status: "valid", description: "Occupation Permit — Market Circle Industrial", issuingOfficer: "Ama Darko", country: "GH" },
  // Ghana — about to expire
  { id: "doc-gh-005", documentNumber: "LIC-GH-2025-00112", type: "license", holderName: "Emmanuel Tetteh", holderId: "CM-GH-002", issuedDate: "2025-04-05", expiryDate: "2026-04-04", status: "valid", description: "Market Stall License — Makola Market", issuingOfficer: "Kwesi Mensah", country: "GH" },
  // Ghana — expired 2+ months
  { id: "doc-gh-006", documentNumber: "LIC-GH-2024-00180", type: "license", holderName: "Nana Akua Frimpong", holderId: "CM-GH-001", issuedDate: "2024-09-01", expiryDate: "2025-08-31", status: "expired", description: "Trade License — Airport City Retail", issuingOfficer: "Ama Darko", country: "GH" },
]

export function getIssuedDocuments(country: CountryCode, status?: IssuedDocumentStatus): IssuedDocument[] {
  let result = documents.filter((d) => d.country === country)
  if (status) result = result.filter((d) => d.status === status)
  return result
}

export function getDocumentByNumber(documentNumber: string): IssuedDocument | undefined {
  return documents.find((d) => d.documentNumber.toLowerCase() === documentNumber.toLowerCase())
}

export function getDocumentById(id: string): IssuedDocument | undefined {
  return documents.find((d) => d.id === id)
}
