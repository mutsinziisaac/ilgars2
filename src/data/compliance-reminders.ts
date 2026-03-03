import type { CountryCode } from "@/lib/constants"
import type { IssuedDocumentType } from "./types"

export type ExpiryWindow = "expired" | "expiring_soon" | "past_due"
export type ReminderChannel = "email" | "sms" | "both"

export interface ComplianceRule {
  id: string
  documentType: IssuedDocumentType
  label: string
  enabled: boolean
  daysBefore: number[]   // e.g. [30, 14, 7] = remind 30, 14, 7 days before expiry
  daysAfter: number[]    // e.g. [1, 7, 14] = remind 1, 7, 14 days after expiry
  channel: ReminderChannel
  country: CountryCode
}

export interface ReminderLog {
  id: string
  ruleId: string
  documentNumber: string
  documentType: IssuedDocumentType
  holderName: string
  holderEmail: string
  expiryDate: string
  window: ExpiryWindow
  channel: ReminderChannel
  sentAt: string
  country: CountryCode
}

export const DOC_TYPE_LABELS: Record<IssuedDocumentType, string> = {
  license: "License",
  title_deed: "Title Deed",
  occupation_permit: "Occupation Permit",
  transport_license: "Transport License",
  property_transfer: "Property Transfer",
}

const rules: ComplianceRule[] = [
  { id: "rule-001", documentType: "license", label: "Trade License Renewal", enabled: true, daysBefore: [30, 14, 7], daysAfter: [1, 7], channel: "both", country: "UG" },
  { id: "rule-002", documentType: "occupation_permit", label: "Occupation Permit Expiry", enabled: true, daysBefore: [60, 30, 14], daysAfter: [1, 14, 30], channel: "email", country: "UG" },
  { id: "rule-003", documentType: "transport_license", label: "Transport License Renewal", enabled: true, daysBefore: [30, 7], daysAfter: [1], channel: "sms", country: "UG" },
  { id: "rule-004", documentType: "license", label: "Business Permit Renewal", enabled: true, daysBefore: [30, 14], daysAfter: [1, 7], channel: "email", country: "KE" },
  { id: "rule-005", documentType: "transport_license", label: "PSV License Renewal", enabled: false, daysBefore: [14, 7], daysAfter: [1], channel: "both", country: "KE" },
  { id: "rule-006", documentType: "license", label: "Operating Permit Renewal", enabled: true, daysBefore: [30, 14, 7], daysAfter: [1, 7, 14], channel: "both", country: "GH" },
  { id: "rule-007", documentType: "occupation_permit", label: "Occupation Permit Renewal", enabled: true, daysBefore: [30], daysAfter: [1, 7], channel: "email", country: "GH" },
]

const logs: ReminderLog[] = [
  { id: "log-001", ruleId: "rule-001", documentNumber: "LIC-UG-2024-00142", documentType: "license", holderName: "James Ochieng", holderEmail: "james.ochieng@email.com", expiryDate: "2025-06-14", window: "expiring_soon", channel: "both", sentAt: "2026-02-14T08:00:00", country: "UG" },
  { id: "log-002", ruleId: "rule-002", documentNumber: "OCP-UG-2024-00031", documentType: "occupation_permit", holderName: "Samuel Kato", holderEmail: "samuel.kato@email.com", expiryDate: "2025-01-09", window: "expired", channel: "email", sentAt: "2026-01-10T08:00:00", country: "UG" },
  { id: "log-003", ruleId: "rule-002", documentNumber: "OCP-UG-2024-00031", documentType: "occupation_permit", holderName: "Samuel Kato", holderEmail: "samuel.kato@email.com", expiryDate: "2025-01-09", window: "past_due", channel: "email", sentAt: "2026-01-23T08:00:00", country: "UG" },
  { id: "log-004", ruleId: "rule-001", documentNumber: "LIC-UG-2023-00098", documentType: "license", holderName: "Acme Investments Ltd", holderEmail: "info@acme.co.ug", expiryDate: "2024-03-31", window: "expired", channel: "both", sentAt: "2026-02-01T08:00:00", country: "UG" },
  { id: "log-005", ruleId: "rule-003", documentNumber: "TRN-UG-2024-00215", documentType: "transport_license", holderName: "Brian Wasswa", holderEmail: "brian.wasswa@email.com", expiryDate: "2025-07-31", window: "expiring_soon", channel: "sms", sentAt: "2026-02-28T07:00:00", country: "UG" },
  { id: "log-006", ruleId: "rule-004", documentNumber: "LIC-KE-2024-00456", documentType: "license", holderName: "Wambui Njoroge", holderEmail: "wambui.njoroge@email.com", expiryDate: "2025-06-30", window: "expiring_soon", channel: "email", sentAt: "2026-02-28T07:00:00", country: "KE" },
  { id: "log-007", ruleId: "rule-006", documentNumber: "LIC-GH-2024-00234", documentType: "license", holderName: "Nana Akua Frimpong", holderEmail: "akua.frimpong@email.com", expiryDate: "2025-04-30", window: "expired", channel: "both", sentAt: "2026-02-26T08:00:00", country: "GH" },
]

let nextRuleId = rules.length + 1

export function getRules(country: CountryCode): ComplianceRule[] {
  return rules.filter((r) => r.country === country)
}

export function addRule(rule: Omit<ComplianceRule, "id">): ComplianceRule {
  const newRule: ComplianceRule = { ...rule, id: `rule-${String(nextRuleId++).padStart(3, "0")}` }
  rules.push(newRule)
  return newRule
}

export function toggleRule(id: string): void {
  const rule = rules.find((r) => r.id === id)
  if (rule) rule.enabled = !rule.enabled
}

export function getReminderLogs(country: CountryCode): ReminderLog[] {
  return logs.filter((l) => l.country === country)
}
