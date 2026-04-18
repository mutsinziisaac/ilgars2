import { Fragment } from "react"
import "leaflet/dist/leaflet.css"
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip, useMap } from "react-leaflet"
import { useEffect } from "react"
import type { TransportRouteMapProps } from "./transport-route-map"
import type { LatLngBoundsExpression } from "leaflet"

const COUNTRY_CENTERS: Record<string, { center: [number, number]; zoom: number }> = {
  MZ: { center: [-25.9688, 32.5739], zoom: 13 },
}

function FitBounds({ routes }: { routes: TransportRouteMapProps["routes"] }) {
  const map = useMap()
  useEffect(() => {
    if (routes.length === 0) return
    const all = routes.flatMap((r) => r.coordinates)
    if (all.length > 0) map.fitBounds(all as LatLngBoundsExpression, { padding: [18, 18], maxZoom: 15 })
  }, [routes, map])
  return null
}

export default function TransportRouteMapInner({ routes, selectedRouteId, onSelectRoute }: TransportRouteMapProps) {
  const country = routes[0]?.country ?? "MZ"
  const { center, zoom } = COUNTRY_CENTERS[country] ?? COUNTRY_CENTERS.MZ

  return (
    <MapContainer center={center} zoom={zoom} className="h-full w-full rounded-xl" style={{ minHeight: 400 }} zoomControl={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds routes={routes} />
      {routes.map((route) => {
        const selected = selectedRouteId === route.id
        const start = route.coordinates[0]
        const end = route.coordinates[route.coordinates.length - 1]
        return (
          <Fragment key={route.id}>
            <Polyline
              positions={route.coordinates}
              pathOptions={{
                color: selected ? "#16a34a" : "#22c55e",
                weight: selected ? 6 : 4,
                opacity: selected ? 1 : 0.75,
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
            <CircleMarker
              center={start}
              radius={selected ? 7 : 5}
              pathOptions={{ color: "#ffffff", fillColor: "#16a34a", fillOpacity: 1, weight: 2 }}
              eventHandlers={{ click: () => onSelectRoute(route) }}
            >
              <Tooltip permanent direction="top" offset={[0, -8]}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 11 }}>{route.name}</div>
                  <div style={{ fontSize: 10, opacity: 0.8 }}>Tap route to select</div>
                </div>
              </Tooltip>
            </CircleMarker>
            <CircleMarker
              center={end}
              radius={selected ? 6 : 4}
              pathOptions={{ color: "#ffffff", fillColor: "#f59e0b", fillOpacity: 1, weight: 2 }}
              eventHandlers={{ click: () => onSelectRoute(route) }}
            />
          </Fragment>
        )
      })}
    </MapContainer>
  )
}
