import { useState, useEffect, lazy, Suspense } from "react"
import type { TransportRoute } from "@/data/types"

export interface TransportRouteMapProps {
  routes: TransportRoute[]
  selectedRouteId: string | null
  onSelectRoute: (route: TransportRoute) => void
}

const LazyInner = lazy(() => import("./transport-route-map-inner"))

const Placeholder = () => (
  <div className="flex h-full min-h-[400px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
    <p className="text-sm text-muted-foreground">Loading map…</p>
  </div>
)

export function TransportRouteMap(props: TransportRouteMapProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return <Placeholder />

  return (
    <Suspense fallback={<Placeholder />}>
      <LazyInner {...props} />
    </Suspense>
  )
}
