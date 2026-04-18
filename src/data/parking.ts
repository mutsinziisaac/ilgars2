import type { CountryCode } from "@/lib/constants"
import type {
  BusTaxiPark,
  BusTaxiParkSubscription,
  IssuedTicket,
  IssuedTicketStatus,
  ParkingSubscription,
  WalletTransaction,
  WalletTransactionType,
} from "./types"

const issuedTickets: IssuedTicket[] = [
  { id: "it-001", ticketNumber: "TKT-MZ-2026-0001", vehicleReg: "M-40-12-AB", zoneId: "pz-mz-001", zoneName: "Baixa Zone A", issueDate: "2026-02-28T09:30:00", amount: 500, status: "unpaid", officerName: "Officer Machava", reason: "Expired parking time — overstayed by 2 hours", country: "MZ" },
  { id: "it-002", ticketNumber: "TKT-MZ-2026-0002", vehicleReg: "M-41-34-CD", zoneId: "pz-mz-002", zoneName: "Polana Zone", issueDate: "2026-02-27T14:15:00", amount: 750, status: "paid", officerName: "Officer Tembe", reason: "No valid parking ticket displayed", country: "MZ" },
  { id: "it-003", ticketNumber: "TKT-MZ-2026-0003", vehicleReg: "M-40-12-AB", zoneId: "pz-mz-003", zoneName: "KaMpfumo Central", issueDate: "2026-02-25T11:00:00", amount: 1000, status: "auto_paid", officerName: "Officer Sitoe", reason: "Parked in restricted zone during peak hours", country: "MZ" },
  { id: "it-004", ticketNumber: "TKT-MZ-2026-0004", vehicleReg: "M-42-56-EF", zoneId: "pz-mz-001", zoneName: "Baixa Zone A", issueDate: "2026-02-20T16:45:00", amount: 1500, status: "overdue", officerName: "Officer Machava", reason: "Double parking — blocking traffic lane", country: "MZ" },
  { id: "it-005", ticketNumber: "TKT-MZ-2026-0005", vehicleReg: "M-43-78-GH", zoneId: "pz-mz-004", zoneName: "Matola Industrial Zone", issueDate: "2026-03-01T08:20:00", amount: 500, status: "subscription_covered", officerName: "Officer Cossa", reason: "Expired parking time — overstayed by 1 hour", country: "MZ" },
  { id: "it-006", ticketNumber: "TKT-MZ-2026-0006", vehicleReg: "M-40-12-AB", zoneId: "pz-mz-002", zoneName: "Polana Zone", issueDate: "2026-03-02T10:00:00", amount: 750, status: "unpaid", officerName: "Officer Tembe", reason: "No valid parking ticket displayed", country: "MZ" },
]

const walletTransactions: WalletTransaction[] = [
  { id: "wt-001", type: "top_up", amount: 5000, date: "2026-02-15T10:00:00", description: "Wallet top-up via M-Pesa" },
  { id: "wt-002", type: "auto_payment", amount: -1000, date: "2026-02-25T11:05:00", description: "Auto-payment for TKT-MZ-2026-0003 — KaMpfumo Central" },
  { id: "wt-003", type: "subscription", amount: -1500, date: "2026-02-20T09:00:00", description: "Weekly subscription — Matola Industrial Zone" },
  { id: "wt-004", type: "top_up", amount: 3000, date: "2026-03-01T08:00:00", description: "Wallet top-up via e-Mola" },
  { id: "wt-005", type: "ticket_payment", amount: -750, date: "2026-02-27T14:20:00", description: "Payment for TKT-MZ-2026-0002 — Polana Zone" },
]

const subscriptions: ParkingSubscription[] = [
  { id: "ps-001", zoneId: "pz-mz-004", zoneName: "Matola Industrial Zone", plan: "weekly", amount: 1500, startDate: "2026-02-24", endDate: "2026-03-03", status: "active" },
  { id: "ps-002", zoneId: "pz-mz-001", zoneName: "Baixa Zone A", plan: "monthly", amount: 5000, startDate: "2026-01-15", endDate: "2026-02-15", status: "expired" },
]

const busTaxiParks: BusTaxiPark[] = [
  {
    id: "btp-mz-001",
    name: "Junta Central Taxi Rank",
    code: "JCT",
    type: "taxi",
    monthlyRate: 4500,
    currency: "MZN",
    capacity: 80,
    occupied: 58,
    district: "KaMpfumo",
    country: "MZ",
    coordinates: [[-25.9631, 32.5796], [-25.9628, 32.5809], [-25.9642, 32.5812], [-25.9645, 32.5798]],
  },
  {
    id: "btp-mz-002",
    name: "Museu Interchange Park",
    code: "MIP",
    type: "mixed",
    monthlyRate: 6500,
    currency: "MZN",
    capacity: 120,
    occupied: 91,
    district: "Polana",
    country: "MZ",
    coordinates: [[-25.9584, 32.5896], [-25.9582, 32.5914], [-25.9595, 32.5917], [-25.9598, 32.5899]],
  },
  {
    id: "btp-mz-003",
    name: "Xipamanine Bus Terminal",
    code: "XBT",
    type: "bus",
    monthlyRate: 9000,
    currency: "MZN",
    capacity: 60,
    occupied: 42,
    district: "Nlhamankulu",
    country: "MZ",
    coordinates: [[-25.9388, 32.5575], [-25.9384, 32.5592], [-25.9397, 32.5596], [-25.9401, 32.5578]],
  },
  {
    id: "btp-mz-004",
    name: "Zimpeto North Taxi Park",
    code: "ZNP",
    type: "taxi",
    monthlyRate: 3800,
    currency: "MZN",
    capacity: 95,
    occupied: 63,
    district: "KaMubukwana",
    country: "MZ",
    coordinates: [[-25.8774, 32.6094], [-25.8771, 32.6108], [-25.8782, 32.6111], [-25.8785, 32.6097]],
  },
]

const busTaxiSubscriptions: BusTaxiParkSubscription[] = [
  { id: "btps-001", parkId: "btp-mz-002", parkName: "Museu Interchange Park", parkType: "mixed", months: 2, amount: 13000, startDate: "2026-03-01", endDate: "2026-04-30", status: "active" },
]

let walletBalance = 300000 // MZN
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

export function canAffordWithWallet(amount: number): boolean {
  return walletBalance >= amount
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

export function topUpWallet(amount: number, method: string) {
  walletBalance += amount
  const tx: WalletTransaction = {
    id: `wt-${Date.now()}`,
    type: "top_up",
    amount,
    date: new Date().toISOString(),
    description: `Wallet top-up via ${method}`,
  }
  walletTransactions.push(tx)
  return { balance: walletBalance, transaction: tx }
}

export function spendWallet(amount: number, description: string, type: WalletTransactionType = "service_payment") {
  if (walletBalance < amount) return { success: false, balance: walletBalance }

  walletBalance -= amount
  const tx: WalletTransaction = {
    id: `wt-${Date.now()}`,
    type,
    amount: -amount,
    date: new Date().toISOString(),
    description,
  }
  walletTransactions.push(tx)
  return { success: true, balance: walletBalance, transaction: tx }
}

export function getSubscriptions(): ParkingSubscription[] {
  return subscriptions
}

export function addSubscription(sub: ParkingSubscription) {
  subscriptions.push(sub)
}

export function getBusTaxiParks(country?: CountryCode): BusTaxiPark[] {
  return country ? busTaxiParks.filter((park) => park.country === country) : busTaxiParks
}

export function getBusTaxiParkById(id: string): BusTaxiPark | undefined {
  return busTaxiParks.find((park) => park.id === id)
}

export function getBusTaxiSubscriptions(): BusTaxiParkSubscription[] {
  return busTaxiSubscriptions
}

export function addBusTaxiSubscription(sub: BusTaxiParkSubscription) {
  busTaxiSubscriptions.push(sub)
}

export function updateTicketStatus(id: string, status: IssuedTicketStatus) {
  const ticket = issuedTickets.find((t) => t.id === id)
  if (ticket) ticket.status = status
}

export const SUBSCRIPTION_PRICES: Record<string, { weekly: number; monthly: number }> = {
  "pz-mz-001": { weekly: 2500, monthly: 9000 },
  "pz-mz-002": { weekly: 1500, monthly: 5000 },
  "pz-mz-003": { weekly: 2000, monthly: 7000 },
  "pz-mz-004": { weekly: 1000, monthly: 3500 },
}
