import { useState, useEffect, lazy, Suspense } from "react"
import type { LGRevenuePerformance } from "@/data/revenue"
import type { CountryCode } from "@/lib/constants"

export interface RevenueHeatMapProps {
  data: LGRevenuePerformance[]
  country: CountryCode
  formatValue: (v: number) => string
}

const LazyInner = lazy(() => import("./revenue-heat-map-inner"))

const fallback = (
  <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
    <p className="text-sm text-muted-foreground">Loading map…</p>
  </div>
)

export function RevenueHeatMap(props: RevenueHeatMapProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return fallback
  return <Suspense fallback={fallback}><LazyInner {...props} /></Suspense>
}
