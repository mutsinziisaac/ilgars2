import { useState, useEffect, lazy, Suspense } from "react"
import type { ParkingZone } from "@/data/types"

export interface ParkingMapProps {
  zones: ParkingZone[]
  selectedZoneId: string | null
  onSelectZone: (zone: ParkingZone) => void
}

const LazyMapInner = lazy(() => import("./parking-map-inner"))

export function ParkingMap(props: ParkingMapProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
        <p className="text-sm text-muted-foreground">Loading map…</p>
      </div>
    )
  }

  return (
    <Suspense fallback={
      <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
        <p className="text-sm text-muted-foreground">Loading map…</p>
      </div>
    }>
      <LazyMapInner {...props} />
    </Suspense>
  )
}
