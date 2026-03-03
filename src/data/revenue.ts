import type { CountryCode } from "@/lib/constants"
import type { RevenueTarget, PaymentType } from "./types"

const months = ["2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02"]
const sources: PaymentType[] = ["license", "property_rent", "ground_rent", "parking", "transport"]

function makeTargets(): RevenueTarget[] {
  const result: RevenueTarget[] = []
  let id = 1

  const stationConfigs: { country: CountryCode; stations: { id: string; name: string }[]; baseTarget: number }[] = [
    {
      country: "UG",
      baseTarget: 25000000,
      stations: [
        { id: "st-ug-001", name: "Kampala City Hall" },
        { id: "st-ug-002", name: "Nakasero Revenue Centre" },
        { id: "st-ug-003", name: "Kawempe Sub-County Office" },
        { id: "st-ug-004", name: "Wakiso District Headquarters" },
        { id: "st-ug-006", name: "Mukono Municipal Council" },
      ],
    },
    {
      country: "KE",
      baseTarget: 800000,
      stations: [
        { id: "st-ke-001", name: "Nairobi County Revenue Office" },
        { id: "st-ke-002", name: "Westlands Sub-County Office" },
        { id: "st-ke-004", name: "Mombasa County Hall" },
        { id: "st-ke-005", name: "Kisumu County Office" },
        { id: "st-ke-006", name: "Nakuru County Revenue" },
      ],
    },
    {
      country: "GH",
      baseTarget: 45000,
      stations: [
        { id: "st-gh-001", name: "Accra Metropolitan Assembly" },
        { id: "st-gh-002", name: "Tema Revenue Centre" },
        { id: "st-gh-003", name: "Kumasi Metropolitan Assembly" },
        { id: "st-gh-004", name: "Tamale Metropolitan Assembly" },
        { id: "st-gh-005", name: "Cape Coast Metropolitan Assembly" },
      ],
    },
  ]

  for (const config of stationConfigs) {
    for (const station of config.stations) {
      for (const month of months) {
        for (const source of sources) {
          const sourceMultiplier = source === "license" ? 1.5 : source === "property_rent" ? 1.2 : source === "ground_rent" ? 0.8 : source === "parking" ? 0.5 : 0.4
          const target = Math.round(config.baseTarget * sourceMultiplier * (0.8 + Math.random() * 0.4))
          const actual = Math.round(target * (0.6 + Math.random() * 0.6))
          result.push({
            id: `rt-${String(id++).padStart(4, "0")}`,
            stationId: station.id,
            stationName: station.name,
            source,
            targetAmount: target,
            actualAmount: actual,
            month,
            country: config.country,
          })
        }
      }
    }
  }

  return result
}

const revenueTargets = makeTargets()

export function getRevenuePerformance(country: CountryCode): RevenueTarget[] {
  return revenueTargets.filter((r) => r.country === country)
}

export function getRevenueByStation(country: CountryCode): { stationName: string; target: number; actual: number }[] {
  const byStation: Record<string, { target: number; actual: number }> = {}
  for (const r of revenueTargets) {
    if (r.country !== country) continue
    if (!byStation[r.stationName]) byStation[r.stationName] = { target: 0, actual: 0 }
    byStation[r.stationName].target += r.targetAmount
    byStation[r.stationName].actual += r.actualAmount
  }
  return Object.entries(byStation).map(([stationName, data]) => ({ stationName, ...data }))
}

export function getMonthlyTargetVsActual(country: CountryCode): { month: string; target: number; actual: number }[] {
  const byMonth: Record<string, { target: number; actual: number }> = {}
  for (const r of revenueTargets) {
    if (r.country !== country) continue
    if (!byMonth[r.month]) byMonth[r.month] = { target: 0, actual: 0 }
    byMonth[r.month].target += r.targetAmount
    byMonth[r.month].actual += r.actualAmount
  }

  // Target scaling per month (budget curve)
  const targetScale: Record<string, number> = {
    "2025-03": 0.88, "2025-04": 0.92, "2025-05": 0.95, "2025-06": 1.00,
    "2025-07": 1.02, "2025-08": 0.98, "2025-09": 0.95, "2025-10": 1.00,
    "2025-11": 1.05, "2025-12": 1.10, "2026-01": 0.90, "2026-02": 0.95,
  }
  // Achievement ratio: actual as % of that month's target
  const achievement: Record<string, number> = {
    "2025-03": 0.78,  // missed
    "2025-04": 0.88,  // missed
    "2025-05": 0.96,  // just missed
    "2025-06": 1.06,  // exceeded
    "2025-07": 1.12,  // exceeded
    "2025-08": 0.91,  // missed
    "2025-09": 0.85,  // missed
    "2025-10": 1.02,  // hit
    "2025-11": 1.09,  // exceeded
    "2025-12": 1.15,  // exceeded
    "2026-01": 0.65,  // missed — new year dip
    "2026-02": 0.82,  // missed
  }

  const sorted = Object.entries(byMonth).sort(([a], [b]) => a.localeCompare(b))
  const avgTarget = sorted.reduce((s, [, d]) => s + d.target, 0) / sorted.length

  return sorted.map(([month]) => {
    const target = Math.round(avgTarget * (targetScale[month] ?? 1))
    return {
      month,
      target,
      actual: Math.round(target * (achievement[month] ?? 0.9)),
    }
  })
}

// ── Uganda Local Government Revenue Performance ─────────────────────
export interface LGRevenuePerformance {
  id: string
  name: string
  coordinates: [number, number]
  target: number
  actual: number
  ratio: number // actual / target
}

const ugandaLGData: { id: string; name: string; coordinates: [number, number]; baseTarget: number; achievement: number }[] = [
  { id: "ug-d-001", name: "Kampala Capital City", coordinates: [0.3136, 32.5811], baseTarget: 48_000_000, achievement: 1.08 },
  { id: "ug-d-002", name: "Wakiso", coordinates: [0.2630, 32.4467], baseTarget: 22_000_000, achievement: 0.87 },
  { id: "ug-d-003", name: "Mukono", coordinates: [0.3533, 32.7554], baseTarget: 12_000_000, achievement: 0.72 },
  { id: "ug-d-004", name: "Jinja", coordinates: [0.4244, 33.2041], baseTarget: 9_500_000, achievement: 0.91 },
  { id: "ug-d-005", name: "Entebbe Municipality", coordinates: [0.0512, 32.4637], baseTarget: 8_200_000, achievement: 0.95 },
  { id: "ug-lg-006", name: "Mbarara", coordinates: [-0.6132, 30.6545], baseTarget: 7_800_000, achievement: 0.68 },
  { id: "ug-lg-007", name: "Gulu", coordinates: [2.7746, 32.2990], baseTarget: 5_200_000, achievement: 0.55 },
  { id: "ug-lg-008", name: "Lira", coordinates: [2.2499, 32.5339], baseTarget: 4_800_000, achievement: 0.62 },
  { id: "ug-lg-009", name: "Mbale", coordinates: [1.0647, 34.1754], baseTarget: 6_100_000, achievement: 0.78 },
  { id: "ug-lg-010", name: "Fort Portal", coordinates: [0.6710, 30.2750], baseTarget: 4_500_000, achievement: 0.83 },
  { id: "ug-lg-011", name: "Masaka", coordinates: [-0.3136, 31.7350], baseTarget: 5_600_000, achievement: 0.74 },
  { id: "ug-lg-012", name: "Soroti", coordinates: [1.7150, 33.6111], baseTarget: 3_900_000, achievement: 0.59 },
  { id: "ug-lg-013", name: "Arua", coordinates: [3.0200, 30.9110], baseTarget: 4_100_000, achievement: 0.51 },
  { id: "ug-lg-014", name: "Hoima", coordinates: [1.4314, 31.3522], baseTarget: 5_000_000, achievement: 0.88 },
  { id: "ug-lg-015", name: "Kabale", coordinates: [-1.2490, 29.9900], baseTarget: 3_400_000, achievement: 0.65 },
  { id: "ug-lg-016", name: "Tororo", coordinates: [0.6930, 34.1810], baseTarget: 3_200_000, achievement: 0.71 },
  { id: "ug-lg-017", name: "Kasese", coordinates: [0.1870, 30.0886], baseTarget: 4_300_000, achievement: 0.76 },
  { id: "ug-lg-018", name: "Mityana", coordinates: [0.4175, 32.0233], baseTarget: 3_000_000, achievement: 0.82 },
  { id: "ug-lg-019", name: "Iganga", coordinates: [0.6092, 33.4686], baseTarget: 3_500_000, achievement: 0.63 },
  { id: "ug-lg-020", name: "Ntungamo", coordinates: [-0.8800, 30.2644], baseTarget: 2_800_000, achievement: 0.58 },
]

export function getUgandaLGRevenue(): LGRevenuePerformance[] {
  return ugandaLGData.map((lg) => ({
    id: lg.id,
    name: lg.name,
    coordinates: lg.coordinates,
    target: lg.baseTarget,
    actual: Math.round(lg.baseTarget * lg.achievement),
    ratio: lg.achievement,
  }))
}
