import "leaflet/dist/leaflet.css"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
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
    map.fitBounds(bounds, { padding: [40, 40] })
  }, [properties, map])
  return null
}

export default function PropertyMapInner({ properties, selectedId: _, onSelect }: PropertyMapProps) {
  const center = properties.length > 0 ? [properties[0].lat, properties[0].lng] as [number, number] : [0.3136, 32.5811] as [number, number]

  return (
    <MapContainer center={center} zoom={12} className="h-full w-full rounded-xl" style={{ minHeight: 350 }} zoomControl={false}>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <FitBounds properties={properties} />
      {properties.map((p) => (
        <Marker key={p.id} position={[p.lat, p.lng]} icon={icon} eventHandlers={{ click: () => onSelect(p) }}>
          <Popup>
            <strong>{p.titleNumber}</strong><br />
            <span style={{ fontSize: 11 }}>{p.address}</span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
