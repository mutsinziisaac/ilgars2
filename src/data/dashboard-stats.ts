import type { CountryCode } from "@/lib/constants"
import type { DashboardStats } from "./types"

const dashboardStats: Record<CountryCode, DashboardStats> = {
  MZ: {
    totalRevenue: 26840000,
    activeApplications: 218,
    pendingApplications: 39,
    registeredProperties: 10,
    activeLicenses: 1635,
    complianceRate: 89,
    revenueTrend: [
      { month: "Sep 2025", amount: 3810000 },
      { month: "Oct 2025", amount: 4020000 },
      { month: "Nov 2025", amount: 4175000 },
      { month: "Dec 2025", amount: 4560000 },
      { month: "Jan 2026", amount: 4895000 },
      { month: "Feb 2026", amount: 5380000 },
    ],
    country: "MZ",
  },
}

export function getDashboardStats(country: CountryCode): DashboardStats {
  return dashboardStats[country]
}
