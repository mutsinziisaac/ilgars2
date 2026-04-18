import type { CountryCode } from "@/lib/constants"
import type { RevenueTarget, PaymentType } from "./types"

const months = ["2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02"]
const sources: PaymentType[] = ["license", "property_rent", "ground_rent", "parking", "transport"]

function makeTargets(): RevenueTarget[] {
  const result: RevenueTarget[] = []
  let id = 1

  const stationConfigs: { country: CountryCode; stations: { id: string; name: string }[]; baseTarget: number }[] = [
    {
      country: "MZ",
      baseTarget: 3800000,
      stations: [
        { id: "st-mz-001", name: "Conselho Municipal de Maputo" },
        { id: "st-mz-002", name: "Centro de Receitas de Matola" },
        { id: "st-mz-003", name: "Conselho Municipal da Beira" },
        { id: "st-mz-004", name: "Conselho Municipal de Nampula" },
        { id: "st-mz-005", name: "Centro de Receitas de Xai-Xai" },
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

export interface LGRevenuePerformance {
  id: string
  name: string
  coordinates: [number, number]
  target: number
  actual: number
  ratio: number // actual / target
}

const mozambiqueLGData: { id: string; name: string; coordinates: [number, number]; baseTarget: number; achievement: number }[] = [
  { id: "mz-lg-001", name: "Maputo", coordinates: [-25.9692, 32.5732], baseTarget: 6_400_000, achievement: 1.06 },
  { id: "mz-lg-002", name: "Matola", coordinates: [-25.9622, 32.4589], baseTarget: 4_900_000, achievement: 0.93 },
  { id: "mz-lg-003", name: "Beira", coordinates: [-19.8436, 34.8389], baseTarget: 3_600_000, achievement: 0.88 },
  { id: "mz-lg-004", name: "Nampula", coordinates: [-15.1165, 39.2666], baseTarget: 3_200_000, achievement: 0.91 },
  { id: "mz-lg-005", name: "Xai-Xai", coordinates: [-25.0519, 33.6443], baseTarget: 1_450_000, achievement: 0.84 },
  { id: "mz-lg-006", name: "Chimoio", coordinates: [-19.1164, 33.4833], baseTarget: 1_820_000, achievement: 0.86 },
  { id: "mz-lg-007", name: "Quelimane", coordinates: [-17.8786, 36.8883], baseTarget: 1_730_000, achievement: 0.8 },
  { id: "mz-lg-008", name: "Tete", coordinates: [-16.1564, 33.5867], baseTarget: 1_980_000, achievement: 0.83 },
  { id: "mz-lg-009", name: "Nacala", coordinates: [-14.5428, 40.6872], baseTarget: 1_560_000, achievement: 0.9 },
  { id: "mz-lg-010", name: "Inhambane", coordinates: [-23.8650, 35.3833], baseTarget: 1_240_000, achievement: 0.79 },
]

export function getMozambiqueLGRevenue(): LGRevenuePerformance[] {
  return mozambiqueLGData.map((lg) => ({
    id: lg.id,
    name: lg.name,
    coordinates: lg.coordinates,
    target: lg.baseTarget,
    actual: Math.round(lg.baseTarget * lg.achievement),
    ratio: lg.achievement,
  }))
}
