import "leaflet/dist/leaflet.css"
import { CircleMarker, MapContainer, Polygon, TileLayer, Tooltip, useMap } from "react-leaflet"
import { useEffect } from "react"
import type { LatLngBoundsExpression } from "leaflet"
import type { BusTaxiParkMapProps } from "./bus-taxi-park-map"

const PARK_COLORS = {
  bus: "#1d4ed8",
  taxi: "#ca8a04",
  mixed: "#0f766e",
} as const

function FitBounds({ parks }: { parks: BusTaxiParkMapProps["parks"] }) {
  const map = useMap()

  useEffect(() => {
    const points = parks.flatMap((park) => park.coordinates ?? [])
    if (points.length > 0) map.fitBounds(points as LatLngBoundsExpression, { padding: [18, 18], maxZoom: 14 })
  }, [parks, map])

  return null
}

function getParkCenter(points: [number, number][]) {
  const [latSum, lngSum] = points.reduce(
    (acc, [lat, lng]) => [acc[0] + lat, acc[1] + lng],
    [0, 0],
  )
  return [latSum / points.length, lngSum / points.length] as [number, number]
}

export default function BusTaxiParkMapInner({ parks, selectedParkId, onSelectPark }: BusTaxiParkMapProps) {
  return (
    <MapContainer
      center={[-25.9688, 32.5739]}
      zoom={12}
      className="h-full w-full rounded-xl"
      style={{ minHeight: 400 }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds parks={parks} />
      {parks.map((park) =>
        park.coordinates ? (
          <Polygon
            key={park.id}
            positions={park.coordinates}
            pathOptions={{
              color: selectedParkId === park.id ? "#ffffff" : PARK_COLORS[park.type],
              fillColor: PARK_COLORS[park.type],
              fillOpacity: selectedParkId === park.id ? 0.55 : 0.28,
              weight: selectedParkId === park.id ? 3 : 2,
            }}
            eventHandlers={{ click: () => onSelectPark(park) }}
          >
            <Tooltip sticky>
              <span style={{ fontWeight: 600, fontSize: 12 }}>{park.name}</span>
              <br />
              <span style={{ fontSize: 10, opacity: 0.7 }}>
                {park.monthlyRate.toLocaleString()} {park.currency}/month · {park.occupied}/{park.capacity} bays
              </span>
            </Tooltip>
          </Polygon>
        ) : null,
      )}
      {parks.map((park) =>
        park.coordinates ? (
          <CircleMarker
            key={`${park.id}-marker`}
            center={getParkCenter(park.coordinates)}
            radius={selectedParkId === park.id ? 8 : 6}
            pathOptions={{
              color: "#ffffff",
              fillColor: PARK_COLORS[park.type],
              fillOpacity: 1,
              weight: 2,
            }}
            eventHandlers={{ click: () => onSelectPark(park) }}
          >
            <Tooltip permanent direction="top" offset={[0, -8]}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 700, fontSize: 11 }}>{park.code}</div>
                <div style={{ fontSize: 10, opacity: 0.8 }}>Tap to select</div>
              </div>
            </Tooltip>
          </CircleMarker>
        ) : null,
      )}
    </MapContainer>
  )
}
