import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from "react-leaflet"
import { useEffect } from "react"
import type { EnforcementHeatMapProps } from "./enforcement-heat-map"
import type { LatLngBoundsExpression } from "leaflet"

const COUNTRY_CENTERS: Record<string, { center: [number, number]; zoom: number }> = {
  UG: { center: [0.3136, 32.5811], zoom: 12 },
  KE: { center: [-1.2864, 36.8172], zoom: 12 },
  GH: { center: [5.6037, -0.1870], zoom: 11 },
}

const PRIORITY_STYLES: Record<string, { color: string; radius: number; opacity: number }> = {
  critical: { color: "#dc2626", radius: 18, opacity: 0.7 },
  high: { color: "#ea580c", radius: 14, opacity: 0.6 },
  medium: { color: "#d97706", radius: 11, opacity: 0.5 },
  low: { color: "#2563eb", radius: 8, opacity: 0.4 },
}

function FitBounds({ cases }: Pick<EnforcementHeatMapProps, "cases">) {
  const map = useMap()
  useEffect(() => {
    const pts = cases.filter((c) => c.coordinates).map((c) => c.coordinates!)
    if (pts.length > 0) map.fitBounds(pts as LatLngBoundsExpression, { padding: [40, 40], maxZoom: 14 })
  }, [cases, map])
  return null
}

export default function EnforcementHeatMapInner({ cases, country }: EnforcementHeatMapProps) {
  const { center, zoom } = COUNTRY_CENTERS[country] ?? COUNTRY_CENTERS.UG
  const mappable = cases.filter((c) => c.coordinates)

  return (
    <MapContainer center={center} zoom={zoom} className="h-full w-full rounded-xl" style={{ minHeight: 420 }} zoomControl={false}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds cases={mappable} />
      {mappable.map((c) => {
        const s = PRIORITY_STYLES[c.priority] ?? PRIORITY_STYLES.low
        return (
          <CircleMarker
            key={c.id}
            center={c.coordinates!}
            radius={s.radius}
            pathOptions={{ color: s.color, fillColor: s.color, fillOpacity: s.opacity, weight: 1, opacity: 0.8 }}
          >
            <Tooltip>
              <div style={{ fontSize: 12 }}>
                <span style={{ fontWeight: 600 }}>{c.caseNumber}</span>
                <br />
                <span style={{ opacity: 0.8 }}>{c.type.replace(/_/g, " ")}</span>
                <br />
                <span style={{ opacity: 0.7, fontSize: 10 }}>{c.location}</span>
                <br />
                <span style={{ fontSize: 10, textTransform: "capitalize", color: s.color, fontWeight: 600 }}>{c.priority} priority</span>
              </div>
            </Tooltip>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
