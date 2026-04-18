import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from "react-leaflet"
import { useEffect } from "react"
import type { RevenueHeatMapProps } from "./revenue-heat-map"
import type { LatLngBoundsExpression } from "leaflet"

function getColor(ratio: number): string {
  if (ratio >= 1.0) return "#16a34a"
  if (ratio >= 0.85) return "#65a30d"
  if (ratio >= 0.7) return "#eab308"
  if (ratio >= 0.55) return "#ea580c"
  return "#dc2626"
}

function getRadius(actual: number, maxActual: number): number {
  return 10 + (actual / maxActual) * 22
}

function FitBounds({ data }: Pick<RevenueHeatMapProps, "data">) {
  const map = useMap()
  useEffect(() => {
    if (data.length > 0) {
      map.fitBounds(data.map((d) => d.coordinates) as LatLngBoundsExpression, { padding: [18, 18], maxZoom: 10 })
    }
  }, [data, map])
  return null
}

const LEGEND = [
  { label: "≥100%", color: "#16a34a" },
  { label: "85–99%", color: "#65a30d" },
  { label: "70–84%", color: "#eab308" },
  { label: "55–69%", color: "#ea580c" },
  { label: "<55%", color: "#dc2626" },
]

export default function RevenueHeatMapInner({ data, formatValue }: RevenueHeatMapProps) {
  const maxActual = Math.max(...data.map((d) => d.actual))

  return (
    <div className="relative h-full w-full">
      <MapContainer center={[-19.1164, 35.5296]} zoom={8} className="h-full w-full rounded-xl" style={{ minHeight: 460 }} zoomControl={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        <FitBounds data={data} />
        {data.map((lg) => {
          const color = getColor(lg.ratio)
          const radius = getRadius(lg.actual, maxActual)
          return (
            <CircleMarker
              key={lg.id}
              center={lg.coordinates}
              radius={radius}
              pathOptions={{ color, fillColor: color, fillOpacity: 0.55, weight: 2, opacity: 0.85 }}
            >
              <Tooltip>
                <div style={{ fontSize: 12, lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 700 }}>{lg.name}</span>
                  <br />
                  <span style={{ opacity: 0.7 }}>Target:</span> {formatValue(lg.target)}
                  <br />
                  <span style={{ opacity: 0.7 }}>Collected:</span> {formatValue(lg.actual)}
                  <br />
                  <span style={{ fontWeight: 600, color }}>{Math.round(lg.ratio * 100)}% achieved</span>
                </div>
              </Tooltip>
            </CircleMarker>
          )
        })}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] rounded-lg border bg-background/90 px-3 py-2 backdrop-blur-sm">
        <p className="mb-1.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Achievement</p>
        <div className="flex flex-col gap-1">
          {LEGEND.map((l) => (
            <div key={l.label} className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />
              <span className="text-[11px] text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
