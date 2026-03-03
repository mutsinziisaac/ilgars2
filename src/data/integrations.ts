import type { CountryCode } from "@/lib/constants"
import type { Integration } from "./types"

const integrations: Integration[] = [
  // Uganda
  { id: "int-ug-001", name: "National ID Registry", type: "identity", status: "active", lastSync: "2026-02-28T08:30:00", endpoint: "https://api.identity.go.ug/v2/verify", country: "UG" },
  { id: "int-ug-002", name: "Mobile Money Gateway", type: "payment", status: "active", lastSync: "2026-02-28T09:00:00", endpoint: "https://api.payments.go.ug/momo/v1", country: "UG" },
  { id: "int-ug-003", name: "Bank Collections API", type: "banking", status: "active", lastSync: "2026-02-27T23:00:00", endpoint: "https://api.banking.go.ug/collections/v1", country: "UG" },
  { id: "int-ug-004", name: "GIS Mapping Service", type: "geospatial", status: "active", lastSync: "2026-02-25T06:00:00", endpoint: "https://gis.mapping.go.ug/arcgis/rest", country: "UG" },
  { id: "int-ug-005", name: "Revenue Authority", type: "tax", status: "maintenance", lastSync: "2026-02-20T12:00:00", endpoint: "https://api.tax.go.ug/tin/verify", country: "UG" },
  // Kenya
  { id: "int-ke-001", name: "National ID Registry", type: "identity", status: "active", lastSync: "2026-02-28T07:45:00", endpoint: "https://api.identity.go.ke/v1/verify", country: "KE" },
  { id: "int-ke-002", name: "Mobile Money Gateway", type: "payment", status: "active", lastSync: "2026-02-28T09:15:00", endpoint: "https://api.payments.go.ke/mpesa/v1", country: "KE" },
  { id: "int-ke-003", name: "Bank Collections API", type: "banking", status: "active", lastSync: "2026-02-27T22:30:00", endpoint: "https://api.banking.go.ke/channel/v1", country: "KE" },
  { id: "int-ke-004", name: "GIS Mapping Service", type: "geospatial", status: "inactive", lastSync: "2026-01-15T10:00:00", endpoint: "https://gis.lands.go.ke/rest/services", country: "KE" },
  { id: "int-ke-005", name: "Revenue Authority", type: "tax", status: "active", lastSync: "2026-02-28T06:00:00", endpoint: "https://api.tax.go.ke/itax/v2/verify", country: "KE" },
  // Ghana
  { id: "int-gh-001", name: "National ID Registry", type: "identity", status: "active", lastSync: "2026-02-28T08:00:00", endpoint: "https://api.identity.gov.gh/v1/verify", country: "GH" },
  { id: "int-gh-002", name: "Mobile Money Gateway", type: "payment", status: "active", lastSync: "2026-02-28T09:30:00", endpoint: "https://api.payments.gov.gh/momo/v1", country: "GH" },
  { id: "int-gh-003", name: "Bank Collections API", type: "banking", status: "error", lastSync: "2026-02-26T14:00:00", endpoint: "https://api.banking.gov.gh/collections/v1", country: "GH" },
  { id: "int-gh-004", name: "GIS Mapping Service", type: "geospatial", status: "active", lastSync: "2026-02-24T05:00:00", endpoint: "https://gis.lands.gov.gh/arcgis/rest", country: "GH" },
  { id: "int-gh-005", name: "Revenue Authority", type: "tax", status: "active", lastSync: "2026-02-28T07:00:00", endpoint: "https://api.tax.gov.gh/tin/v1/verify", country: "GH" },
]

export function getIntegrations(country?: CountryCode): Integration[] {
  return country ? integrations.filter((i) => i.country === country) : integrations
}

export function getIntegrationById(id: string): Integration | undefined {
  return integrations.find((i) => i.id === id)
}
