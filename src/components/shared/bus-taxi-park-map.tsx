import { useEffect, useState, lazy, Suspense } from "react"
import type { BusTaxiPark } from "@/data/types"

export interface BusTaxiParkMapProps {
  parks: BusTaxiPark[]
  selectedParkId: string | null
  onSelectPark: (park: BusTaxiPark) => void
}

const LazyMapInner = lazy(() => import("./bus-taxi-park-map-inner"))

function LoadingState() {
  return (
    <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
      <p className="text-sm text-muted-foreground">Loading map…</p>
    </div>
  )
}

export function BusTaxiParkMap(props: BusTaxiParkMapProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return <LoadingState />

  return (
    <Suspense fallback={<LoadingState />}>
      <LazyMapInner {...props} />
    </Suspense>
  )
}
