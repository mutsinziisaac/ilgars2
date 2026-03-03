import { useState, useEffect, lazy, Suspense } from "react"
import type { EnforcementCase } from "@/data/types"
import type { CountryCode } from "@/lib/constants"

export interface EnforcementHeatMapProps {
  cases: EnforcementCase[]
  country: CountryCode
}

const LazyInner = lazy(() => import("./enforcement-heat-map-inner"))

const fallback = (
  <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
    <p className="text-sm text-muted-foreground">Loading map…</p>
  </div>
)

export function EnforcementHeatMap(props: EnforcementHeatMapProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return fallback
  return <Suspense fallback={fallback}><LazyInner {...props} /></Suspense>
}
