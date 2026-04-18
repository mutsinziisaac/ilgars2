import type { CountryCode } from "@/lib/constants"
import type { IssuedDocument, IssuedDocumentStatus } from "./types"

const documents: IssuedDocument[] = [
  { id: "doc-mz-001", documentNumber: "LIC-MZ-2024-00142", type: "license", holderName: "Carlos Mondlane", holderId: "cit-mz-001", issuedDate: "2024-06-15", expiryDate: "2025-06-14", status: "valid", description: "Trade License — General Merchandise", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-002", documentNumber: "TTL-MZ-2023-00087", type: "title_deed", holderName: "Maria Tembe", holderId: "cit-mz-002", issuedDate: "2023-03-20", expiryDate: null, status: "valid", description: "Freehold Title — Sommerschield, Maputo", issuingOfficer: "Fernando Guebuza", country: "MZ" },
  { id: "doc-mz-003", documentNumber: "OCP-MZ-2024-00031", type: "occupation_permit", holderName: "António Sitoe", holderId: "cit-mz-003", issuedDate: "2024-01-10", expiryDate: "2025-01-09", status: "expired", description: "Occupation Permit — Zona Industrial Matola", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-004", documentNumber: "TRN-MZ-2024-00215", type: "transport_license", holderName: "João Mabjaia", holderId: "cit-mz-005", issuedDate: "2024-08-01", expiryDate: "2025-07-31", status: "valid", description: "Chapa License — Maputo-Matola Route", issuingOfficer: "Fernando Guebuza", country: "MZ" },
  { id: "doc-mz-005", documentNumber: "TRF-MZ-2024-00019", type: "property_transfer", holderName: "Rosa Cossa", holderId: "cit-mz-004", issuedDate: "2024-05-22", expiryDate: null, status: "valid", description: "Transfer Deed — MAT-001-2021 to Rosa Cossa", issuingOfficer: "Fernando Guebuza", country: "MZ" },
  { id: "doc-mz-006", documentNumber: "LIC-MZ-2023-00098", type: "license", holderName: "Maputo Investimentos Lda", holderId: "cit-mz-001", issuedDate: "2023-04-01", expiryDate: "2024-03-31", status: "expired", description: "Trade License — Real Estate Agency", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-007", documentNumber: "LIC-MZ-2024-00301", type: "license", holderName: "Graça Simbine", holderId: "cit-mz-003", issuedDate: "2024-09-15", expiryDate: "2025-09-14", status: "suspended", description: "Food Handling License — Beira", issuingOfficer: "Fernando Guebuza", country: "MZ" },
  { id: "doc-mz-008", documentNumber: "OCP-MZ-2025-00005", type: "occupation_permit", holderName: "Xai-Xai Empreendimentos Lda", holderId: "cit-mz-005", issuedDate: "2025-01-20", expiryDate: "2026-01-19", status: "pending_verification", description: "Occupation Permit — Av. Samora Machel Extension", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-009", documentNumber: "LIC-MZ-2025-00410", type: "license", holderName: "Carlos Mondlane", holderId: "cit-mz-001", issuedDate: "2025-04-01", expiryDate: "2026-03-31", status: "valid", description: "Trade License — Hardware Supplies", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-010", documentNumber: "LIC-MZ-2025-00422", type: "license", holderName: "Maria Tembe", holderId: "cit-mz-002", issuedDate: "2025-03-20", expiryDate: "2026-03-19", status: "valid", description: "Market Trade License — Mercado Central", issuingOfficer: "Fernando Guebuza", country: "MZ" },
  { id: "doc-mz-011", documentNumber: "TRN-MZ-2025-00318", type: "transport_license", holderName: "António Sitoe", holderId: "cit-mz-003", issuedDate: "2025-04-15", expiryDate: "2026-04-14", status: "valid", description: "Machimbombo License — Maputo-Xai-Xai Route", issuingOfficer: "Fernando Guebuza", country: "MZ" },
  { id: "doc-mz-012", documentNumber: "LIC-MZ-2025-00435", type: "license", holderName: "Rosa Cossa", holderId: "cit-mz-004", issuedDate: "2025-03-25", expiryDate: "2026-03-24", status: "valid", description: "Food Handling License — Polana", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-013", documentNumber: "LIC-MZ-2024-00289", type: "license", holderName: "João Mabjaia", holderId: "cit-mz-005", issuedDate: "2024-12-01", expiryDate: "2025-11-30", status: "expired", description: "Trade License — Auto Parts Dealer", issuingOfficer: "Ana Machel", country: "MZ" },
  { id: "doc-mz-014", documentNumber: "LIC-MZ-2024-00195", type: "license", holderName: "Carlos Mondlane", holderId: "cit-mz-001", issuedDate: "2024-10-15", expiryDate: "2025-10-14", status: "expired", description: "Concert License — Praça da Independência", issuingOfficer: "Fernando Guebuza", country: "MZ" },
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
