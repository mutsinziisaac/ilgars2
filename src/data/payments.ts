import type { CountryCode } from "@/lib/constants"
import type { Payment, PaymentType, PaymentMethod, PaymentStatus } from "./types"

function makePayments(): Payment[] {
  const months = ["2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02"]
  const types: PaymentType[] = ["license", "property_rent", "ground_rent", "parking", "transport"]
  const methods: PaymentMethod[] = ["mobile_money", "bank_transfer", "card", "cash"]
  const statuses: PaymentStatus[] = ["completed", "completed", "completed", "completed", "pending", "failed"]

  const ugNames = ["James Ochieng", "Rose Namuli", "Samuel Kato", "Diana Atim", "Brian Wasswa", "Kampala Traders Ltd", "Acme Investments Ltd", "Faith Namubiru", "Lake View Hotels Ltd", "David Okello"]
  const keNames = ["Wambui Njoroge", "Peter Otieno", "Lucy Chebet", "Mohammed Hassan", "Catherine Mwangi", "Safari Holdings Ltd", "Eastgate Plaza Ltd", "James Kariuki", "Daniel Kipchoge", "Ruth Akinyi"]
  const ghNames = ["Nana Akua Frimpong", "Emmanuel Tetteh", "Abigail Mensah", "Yaw Agyapong", "Mercy Adom", "Gold Coast Properties Ltd", "Western Gold Mining Co", "Kwame Asante", "Tema Development Corp", "Kofi Adjei"]

  const result: Payment[] = []
  let counter = 1

  const addPayments = (country: CountryCode, names: string[], baseAmount: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const month = months[Math.floor(Math.random() * months.length)]
      const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, "0")
      const type = types[Math.floor(Math.random() * types.length)]
      const method = methods[Math.floor(Math.random() * methods.length)]
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      const multiplier = type === "property_rent" ? 3 : type === "license" ? 2 : type === "ground_rent" ? 1.5 : 0.5
      const amount = Math.round(baseAmount * multiplier * (0.5 + Math.random()))
      const id = `pay-${country.toLowerCase()}-${String(counter++).padStart(3, "0")}`
      result.push({
        id,
        referenceNumber: `PAY-${country}-${String(counter).padStart(6, "0")}`,
        payerName: names[Math.floor(Math.random() * names.length)],
        amount,
        type,
        method,
        status,
        date: `${month}-${day}`,
        receiptNumber: status === "completed" ? `RCP-${country}-${String(counter).padStart(6, "0")}` : null,
        country,
      })
    }
  }

  addPayments("UG", ugNames, 500000, 35)
  addPayments("KE", keNames, 15000, 35)
  addPayments("GH", ghNames, 800, 30)

  return result.sort((a, b) => b.date.localeCompare(a.date))
}

const payments = makePayments()

export function getPayments(filters?: { country?: CountryCode; type?: PaymentType; status?: PaymentStatus }): Payment[] {
  let result = payments
  if (filters?.country) result = result.filter((p) => p.country === filters.country)
  if (filters?.type) result = result.filter((p) => p.type === filters.type)
  if (filters?.status) result = result.filter((p) => p.status === filters.status)
  return result
}

export function getPaymentById(id: string): Payment | undefined {
  return payments.find((p) => p.id === id)
}

export function getPaymentByReference(ref: string): Payment | undefined {
  return payments.find((p) => p.referenceNumber === ref)
}

export function getRevenueByMonth(country: CountryCode): { month: string; amount: number }[] {
  const byMonth: Record<string, number> = {}
  for (const p of payments) {
    if (p.country !== country || p.status !== "completed") continue
    const m = p.date.slice(0, 7)
    byMonth[m] = (byMonth[m] ?? 0) + p.amount
  }
  return Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, amount]) => ({ month, amount }))
}

export interface RevenueSourceItem {
  name: string
  value: number
  children?: { name: string; value: number }[]
}

export function getRevenueBySource(country: CountryCode): RevenueSourceItem[] {
  const bySource: Record<string, number> = {}
  for (const p of payments) {
    if (p.country !== country || p.status !== "completed") continue
    bySource[p.type] = (bySource[p.type] ?? 0) + p.amount
  }

  const label = (t: string) => t.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())

  const split = (total: number, parts: { name: string; pct: number }[]) =>
    parts.map((p) => ({ name: p.name, value: Math.round(total * p.pct) }))

  const subCategories: Record<string, { name: string; pct: number }[]> = {
    license: [
      { name: "Trade License", pct: 0.40 },
      { name: "Food Handling", pct: 0.18 },
      { name: "Market Stall", pct: 0.15 },
      { name: "Building Permit", pct: 0.17 },
      { name: "Other Permits", pct: 0.10 },
    ],
    transport: [
      { name: "PSV Bus", pct: 0.28 },
      { name: "PSV Taxi", pct: 0.22 },
      { name: "PSV Minibus / Matatu", pct: 0.20 },
      { name: "Boda Boda / TukTuk", pct: 0.18 },
      { name: "Route Licensing", pct: 0.12 },
    ],
    property_rent: [
      { name: "Commercial Rent", pct: 0.45 },
      { name: "Residential Rent", pct: 0.30 },
      { name: "Industrial Rent", pct: 0.15 },
      { name: "Mixed Use Rent", pct: 0.10 },
    ],
    ground_rent: [
      { name: "Freehold Ground Rent", pct: 0.55 },
      { name: "Leasehold Ground Rent", pct: 0.35 },
      { name: "Customary Land Rent", pct: 0.10 },
    ],
    parking: [
      { name: "Hourly Tickets", pct: 0.40 },
      { name: "Subscriptions", pct: 0.30 },
      { name: "Parking Fines", pct: 0.20 },
      { name: "Reserved Bays", pct: 0.10 },
    ],
  }

  return Object.entries(bySource)
    .map(([key, value]) => ({
      name: label(key),
      value,
      children: subCategories[key] ? split(value, subCategories[key]) : undefined,
    }))
    .sort((a, b) => b.value - a.value)
}
