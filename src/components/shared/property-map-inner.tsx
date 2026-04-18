import { Fragment } from "react"
import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, Marker, Popup, Tooltip, CircleMarker, useMap } from "react-leaflet"
import L from "leaflet"
import { useEffect } from "react"
import type { PropertyMapProps } from "./property-map.types"

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})

function FitBounds({ properties }: { properties: PropertyMapProps["properties"] }) {
  const map = useMap()
  useEffect(() => {
    if (properties.length === 0) return
    const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]))
    map.fitBounds(bounds, { padding: [18, 18], maxZoom: 17 })
  }, [properties, map])
  return null
}

export default function PropertyMapInner({ properties, selectedId, onSelect }: PropertyMapProps) {
  const center = properties.length > 0 ? [properties[0].lat, properties[0].lng] as [number, number] : [-25.9688, 32.5739] as [number, number]

  return (
    <MapContainer center={center} zoom={15} className="h-full w-full rounded-xl" style={{ minHeight: 350 }} zoomControl={false}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <FitBounds properties={properties} />
      {properties.map((p) => {
        const selected = selectedId === p.id
        return (
          <Fragment key={p.id}>
            <CircleMarker
              center={[p.lat, p.lng]}
              radius={selected ? 16 : 12}
              pathOptions={{
                color: selected ? "#0f766e" : "#ffffff",
                fillColor: selected ? "#14b8a6" : "#0f766e",
                fillOpacity: selected ? 0.28 : 0.18,
                weight: 2,
              }}
              eventHandlers={{ click: () => onSelect(p) }}
            >
              <Tooltip permanent direction="top" offset={[0, -8]}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 11 }}>{p.titleNumber}</div>
                  <div style={{ fontSize: 10, opacity: 0.8 }}>Tap to select</div>
                </div>
              </Tooltip>
            </CircleMarker>
            <Marker position={[p.lat, p.lng]} icon={icon} eventHandlers={{ click: () => onSelect(p) }}>
              <Popup>
                <strong>{p.titleNumber}</strong><br />
                <span style={{ fontSize: 11 }}>{p.address}</span>
              </Popup>
            </Marker>
          </Fragment>
        )
      })}
    </MapContainer>
  )
}
