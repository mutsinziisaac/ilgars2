import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, Polygon, Tooltip } from "react-leaflet"
import type { ParkingMapProps } from "./parking-map"

const ZONE_COLORS = ["#16a34a", "#2563eb", "#d97706", "#dc2626"]

export default function ParkingMapInner({ zones, selectedZoneId, onSelectZone }: ParkingMapProps) {
  return (
    <MapContainer
      center={[0.3136, 32.5811]}
      zoom={14}
      className="h-full w-full rounded-xl"
      style={{ minHeight: 400 }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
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
    </MapContainer>
  )
}
