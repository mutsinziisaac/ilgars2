import { useState, useEffect, lazy, Suspense } from "react"
import type { PropertyMapProps } from "./property-map.types"

const LazyMapInner = lazy(() => import("./property-map-inner"))

export function PropertyMap(props: PropertyMapProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const fallback = (
    <div className="flex h-full min-h-[350px] w-full items-center justify-center rounded-xl bg-muted animate-pulse">
      <p className="text-sm text-muted-foreground">Loading map…</p>
    </div>
  )

  if (!mounted) return fallback

  return (
    <Suspense fallback={fallback}>
      <LazyMapInner {...props} />
    </Suspense>
  )
}
