import type { CountryCode } from "@/lib/constants"
import type { IssuedTicket, IssuedTicketStatus, WalletTransaction, ParkingSubscription } from "./types"

const issuedTickets: IssuedTicket[] = [
  { id: "it-001", ticketNumber: "TKT-UG-2026-0001", vehicleReg: "UAX 123A", zoneId: "pz-ug-001", zoneName: "Kampala CBD Zone A", issueDate: "2026-02-28T09:30:00", amount: 15000, status: "unpaid", officerName: "Officer Mukasa", reason: "Expired parking time — overstayed by 2 hours", country: "UG" },
  { id: "it-002", ticketNumber: "TKT-UG-2026-0002", vehicleReg: "UBA 456B", zoneId: "pz-ug-002", zoneName: "Nakasero Hill Zone", issueDate: "2026-02-27T14:15:00", amount: 10000, status: "paid", officerName: "Officer Namuli", reason: "No valid parking ticket displayed", country: "UG" },
  { id: "it-003", ticketNumber: "TKT-UG-2026-0003", vehicleReg: "UAX 123A", zoneId: "pz-ug-003", zoneName: "Kololo Parking Area", issueDate: "2026-02-25T11:00:00", amount: 20000, status: "auto_paid", officerName: "Officer Kato", reason: "Parked in restricted zone during peak hours", country: "UG" },
  { id: "it-004", ticketNumber: "TKT-UG-2026-0004", vehicleReg: "UFG 789C", zoneId: "pz-ug-001", zoneName: "Kampala CBD Zone A", issueDate: "2026-02-20T16:45:00", amount: 25000, status: "overdue", officerName: "Officer Mukasa", reason: "Double parking — blocking traffic lane", country: "UG" },
  { id: "it-005", ticketNumber: "TKT-UG-2026-0005", vehicleReg: "UBB 012D", zoneId: "pz-ug-004", zoneName: "Industrial Area Zone", issueDate: "2026-03-01T08:20:00", amount: 10000, status: "subscription_covered", officerName: "Officer Wasswa", reason: "Expired parking time — overstayed by 1 hour", country: "UG" },
  { id: "it-006", ticketNumber: "TKT-UG-2026-0006", vehicleReg: "UAX 123A", zoneId: "pz-ug-002", zoneName: "Nakasero Hill Zone", issueDate: "2026-03-02T10:00:00", amount: 15000, status: "unpaid", officerName: "Officer Namuli", reason: "No valid parking ticket displayed", country: "UG" },
]

const walletTransactions: WalletTransaction[] = [
  { id: "wt-001", type: "top_up", amount: 100000, date: "2026-02-15T10:00:00", description: "Wallet top-up via Mobile Money" },
  { id: "wt-002", type: "auto_payment", amount: -20000, date: "2026-02-25T11:05:00", description: "Auto-payment for TKT-UG-2026-0003 — Kololo Parking Area" },
  { id: "wt-003", type: "subscription", amount: -30000, date: "2026-02-20T09:00:00", description: "Weekly subscription — Industrial Area Zone" },
  { id: "wt-004", type: "top_up", amount: 50000, date: "2026-03-01T08:00:00", description: "Wallet top-up via Card" },
  { id: "wt-005", type: "ticket_payment", amount: -10000, date: "2026-02-27T14:20:00", description: "Payment for TKT-UG-2026-0002 — Nakasero Hill Zone" },
]

const subscriptions: ParkingSubscription[] = [
  { id: "ps-001", zoneId: "pz-ug-004", zoneName: "Industrial Area Zone", plan: "weekly", amount: 30000, startDate: "2026-02-24", endDate: "2026-03-03", status: "active" },
  { id: "ps-002", zoneId: "pz-ug-001", zoneName: "Kampala CBD Zone A", plan: "monthly", amount: 100000, startDate: "2026-01-15", endDate: "2026-02-15", status: "expired" },
]

let walletBalance = 100000 // UGX
let autoPay = true

export function getIssuedTickets(country: CountryCode): IssuedTicket[] {
  return issuedTickets.filter((t) => t.country === country)
}

export function getWalletBalance(): number {
  return walletBalance
}

export function setWalletBalance(amount: number) {
  walletBalance = amount
}

export function getAutoPay(): boolean {
  return autoPay
}

export function setAutoPay(enabled: boolean) {
  autoPay = enabled
}

export function getWalletTransactions(): WalletTransaction[] {
  return [...walletTransactions].sort((a, b) => b.date.localeCompare(a.date))
}

export function addWalletTransaction(tx: WalletTransaction) {
  walletTransactions.push(tx)
}

export function getSubscriptions(): ParkingSubscription[] {
  return subscriptions
}

export function addSubscription(sub: ParkingSubscription) {
  subscriptions.push(sub)
}

export function updateTicketStatus(id: string, status: IssuedTicketStatus) {
  const ticket = issuedTickets.find((t) => t.id === id)
  if (ticket) ticket.status = status
}

export const SUBSCRIPTION_PRICES: Record<string, { weekly: number; monthly: number }> = {
  "pz-ug-001": { weekly: 50000, monthly: 180000 },
  "pz-ug-002": { weekly: 30000, monthly: 100000 },
  "pz-ug-003": { weekly: 40000, monthly: 140000 },
  "pz-ug-004": { weekly: 20000, monthly: 70000 },
}
