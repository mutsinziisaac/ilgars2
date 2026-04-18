import "leaflet/dist/leaflet.css"
import { CircleMarker, MapContainer, Polygon, TileLayer, Tooltip, useMap } from "react-leaflet"
import { useEffect } from "react"
import type { ParkingMapProps } from "./parking-map"
import type { LatLngBoundsExpression } from "leaflet"

const ZONE_COLORS = ["#16a34a", "#2563eb", "#d97706", "#dc2626"]

function FitBounds({ zones }: { zones: ParkingMapProps["zones"] }) {
  const map = useMap()
  useEffect(() => {
    const points = zones.flatMap((zone) => zone.coordinates ?? [])
    if (points.length > 0) map.fitBounds(points as LatLngBoundsExpression, { padding: [18, 18], maxZoom: 17 })
  }, [zones, map])
  return null
}

function getZoneCenter(points: [number, number][]) {
  const [latSum, lngSum] = points.reduce(
    (acc, [lat, lng]) => [acc[0] + lat, acc[1] + lng],
    [0, 0],
  )
  return [latSum / points.length, lngSum / points.length] as [number, number]
}

export default function ParkingMapInner({ zones, selectedZoneId, onSelectZone }: ParkingMapProps) {
  return (
    <MapContainer
      center={[-25.9688, 32.5739]}
      zoom={16}
      className="h-full w-full rounded-xl"
      style={{ minHeight: 400 }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds zones={zones} />
      {zones.map((zone, i) =>
        zone.coordinates ? (
          <Polygon
            key={zone.id}
            positions={zone.coordinates}
            pathOptions={{
              color: selectedZoneId === zone.id ? "#fff" : ZONE_COLORS[i % ZONE_COLORS.length],
              fillColor: ZONE_COLORS[i % ZONE_COLORS.length],
              fillOpacity: selectedZoneId === zone.id ? 0.6 : 0.3,
              weight: selectedZoneId === zone.id ? 3 : 2,
            }}
            eventHandlers={{ click: () => onSelectZone(zone) }}
          >
            <Tooltip sticky>
              <span style={{ fontWeight: 600, fontSize: 12 }}>{zone.name}</span>
              <br />
              <span style={{ fontSize: 10, opacity: 0.7 }}>
                {zone.currency} {zone.rate.toLocaleString()}/hr · {zone.occupied}/{zone.capacity} spots
              </span>
            </Tooltip>
          </Polygon>
        ) : null,
      )}
      {zones.map((zone) =>
        zone.coordinates ? (
          <CircleMarker
            key={`${zone.id}-marker`}
            center={getZoneCenter(zone.coordinates)}
            radius={selectedZoneId === zone.id ? 8 : 6}
            pathOptions={{
              color: "#ffffff",
              fillColor: selectedZoneId === zone.id ? "#16a34a" : "#0f766e",
              fillOpacity: 1,
              weight: 2,
            }}
            eventHandlers={{ click: () => onSelectZone(zone) }}
          >
            <Tooltip permanent direction="top" offset={[0, -8]}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 11 }}>{zone.name}</div>
                <div style={{ fontSize: 10, opacity: 0.8 }}>Tap to select</div>
              </div>
            </Tooltip>
          </CircleMarker>
        ) : null,
      )}
    </MapContainer>
  )
}
