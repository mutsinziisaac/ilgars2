import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, Polyline, Tooltip, useMap } from "react-leaflet"
import { useEffect } from "react"
import type { TransportRouteMapProps } from "./transport-route-map"
import type { LatLngBoundsExpression } from "leaflet"

const COUNTRY_CENTERS: Record<string, { center: [number, number]; zoom: number }> = {
  UG: { center: [0.3136, 32.5811], zoom: 10 },
  KE: { center: [-1.2864, 36.8172], zoom: 10 },
  GH: { center: [5.6037, -0.1870], zoom: 8 },
}

function FitBounds({ routes }: { routes: TransportRouteMapProps["routes"] }) {
  const map = useMap()
  useEffect(() => {
    if (routes.length === 0) return
    const all = routes.flatMap((r) => r.coordinates)
    if (all.length > 0) map.fitBounds(all as LatLngBoundsExpression, { padding: [40, 40] })
  }, [routes, map])
  return null
}

export default function TransportRouteMapInner({ routes, selectedRouteId, onSelectRoute }: TransportRouteMapProps) {
  const country = routes[0]?.country ?? "UG"
  const { center, zoom } = COUNTRY_CENTERS[country] ?? COUNTRY_CENTERS.UG

  return (
    <MapContainer center={center} zoom={zoom} className="h-full w-full rounded-xl" style={{ minHeight: 400 }} zoomControl={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds routes={routes} />
      {routes.map((route) => {
        const selected = selectedRouteId === route.id
        return (
          <Polyline
            key={route.id}
            positions={route.coordinates}
            pathOptions={{
              color: selected ? "#16a34a" : "#22c55e",
              weight: selected ? 5 : 3,
              opacity: selected ? 1 : 0.6,
              dashArray: selected ? undefined : "8 4",
            }}
            eventHandlers={{ click: () => onSelectRoute(route) }}
          >
            <Tooltip sticky>
              <span style={{ fontWeight: 600, fontSize: 12 }}>{route.name}</span>
              <br />
              <span style={{ fontSize: 10, opacity: 0.7 }}>{route.from} → {route.to}</span>
            </Tooltip>
          </Polyline>
        )
      })}
    </MapContainer>
  )
}
