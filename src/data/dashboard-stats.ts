import type { CountryCode } from "@/lib/constants"
import type { DashboardStats } from "./types"

const dashboardStats: Record<CountryCode, DashboardStats> = {
  UG: {
    totalRevenue: 847200000,
    activeApplications: 156,
    pendingApplications: 43,
    registeredProperties: 10,
    activeLicenses: 1240,
    complianceRate: 87,
    revenueTrend: [
      { month: "Sep 2025", amount: 120000000 },
      { month: "Oct 2025", amount: 135000000 },
      { month: "Nov 2025", amount: 128000000 },
      { month: "Dec 2025", amount: 142000000 },
      { month: "Jan 2026", amount: 158000000 },
      { month: "Feb 2026", amount: 164200000 },
    ],
    country: "UG",
  },
  KE: {
    totalRevenue: 12300000,
    activeApplications: 234,
    pendingApplications: 67,
    registeredProperties: 10,
    activeLicenses: 1850,
    complianceRate: 91,
    revenueTrend: [
      { month: "Sep 2025", amount: 1800000 },
      { month: "Oct 2025", amount: 1950000 },
      { month: "Nov 2025", amount: 2100000 },
      { month: "Dec 2025", amount: 1900000 },
      { month: "Jan 2026", amount: 2250000 },
      { month: "Feb 2026", amount: 2300000 },
    ],
    country: "KE",
  },
  GH: {
    totalRevenue: 680000,
    activeApplications: 189,
    pendingApplications: 52,
    registeredProperties: 10,
    activeLicenses: 1120,
    complianceRate: 84,
    revenueTrend: [
      { month: "Sep 2025", amount: 95000 },
      { month: "Oct 2025", amount: 105000 },
      { month: "Nov 2025", amount: 98000 },
      { month: "Dec 2025", amount: 112000 },
      { month: "Jan 2026", amount: 125000 },
      { month: "Feb 2026", amount: 145000 },
    ],
    country: "GH",
  },
}

export function getDashboardStats(country: CountryCode): DashboardStats {
  return dashboardStats[country]
}
