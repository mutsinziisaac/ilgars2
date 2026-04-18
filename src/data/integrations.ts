import type { CountryCode } from "@/lib/constants"
import type { Integration } from "./types"

const integrations: Integration[] = [
  { id: "int-mz-001", name: "Civil Identification Service", type: "identity", status: "active", lastSync: "2026-02-28T08:30:00", endpoint: "https://api.id.gov.mz/v1/verify", country: "MZ" },
  { id: "int-mz-002", name: "M-Pesa Mozambique Gateway", type: "payment", status: "active", lastSync: "2026-02-28T09:00:00", endpoint: "https://api.payments.gov.mz/mpesa/v1", country: "MZ" },
  { id: "int-mz-003", name: "Bank Collections API", type: "banking", status: "active", lastSync: "2026-02-27T23:00:00", endpoint: "https://api.banking.gov.mz/collections/v1", country: "MZ" },
  { id: "int-mz-004", name: "Municipal GIS Mapping Service", type: "geospatial", status: "active", lastSync: "2026-02-25T06:00:00", endpoint: "https://gis.municipios.gov.mz/arcgis/rest", country: "MZ" },
  { id: "int-mz-005", name: "Tax Authority Verification", type: "tax", status: "maintenance", lastSync: "2026-02-20T12:00:00", endpoint: "https://api.tax.gov.mz/nuit/verify", country: "MZ" },
]

export function getIntegrations(country?: CountryCode): Integration[] {
  return country ? integrations.filter((i) => i.country === country) : integrations
}

export function getIntegrationById(id: string): Integration | undefined {
  return integrations.find((i) => i.id === id)
}
