import type { CountryCode } from "@/lib/constants"
import type { RevenueStation } from "./types"

const stations: RevenueStation[] = [
  // ── Uganda Stations ─────────────────────────────────────────────
  { id: "st-ug-001", code: "KLA-HQ", name: "Kampala City Hall", effectiveDate: "2020-01-01", adminUnitIds: ["ug-d-001"], staffIds: ["staff-ug-001", "staff-ug-002", "staff-ug-006"], country: "UG" },
  { id: "st-ug-002", code: "KLA-NAK", name: "Nakasero Revenue Centre", effectiveDate: "2020-01-01", adminUnitIds: ["ug-dv-001", "ug-p-001"], staffIds: ["staff-ug-003"], country: "UG" },
  { id: "st-ug-003", code: "KLA-KAW", name: "Kawempe Sub-County Office", effectiveDate: "2020-03-15", adminUnitIds: ["ug-dv-002"], staffIds: ["staff-ug-004"], country: "UG" },
  { id: "st-ug-004", code: "WAK-HQ", name: "Wakiso District Headquarters", effectiveDate: "2020-01-01", adminUnitIds: ["ug-d-002"], staffIds: ["staff-ug-005"], country: "UG" },
  { id: "st-ug-005", code: "WAK-NAN", name: "Nansana Revenue Office", effectiveDate: "2020-06-01", adminUnitIds: ["ug-dv-007"], staffIds: ["staff-ug-007"], country: "UG" },
  { id: "st-ug-006", code: "MUK-HQ", name: "Mukono Municipal Council", effectiveDate: "2020-01-01", adminUnitIds: ["ug-d-003"], staffIds: ["staff-ug-008"], country: "UG" },
  { id: "st-ug-007", code: "JIN-HQ", name: "Jinja City Council", effectiveDate: "2020-01-01", adminUnitIds: ["ug-d-004"], staffIds: ["staff-ug-009"], country: "UG" },
  { id: "st-ug-008", code: "ENT-HQ", name: "Entebbe Municipal Council", effectiveDate: "2020-01-01", adminUnitIds: ["ug-d-005"], staffIds: ["staff-ug-010"], country: "UG" },
  { id: "st-ug-009", code: "KLA-MAK", name: "Makindye Division Office", effectiveDate: "2021-02-01", adminUnitIds: ["ug-dv-003"], staffIds: ["staff-ug-011"], country: "UG" },

  // ── Kenya Stations ──────────────────────────────────────────────
  { id: "st-ke-001", code: "NBI-HQ", name: "Nairobi County Revenue Office", effectiveDate: "2020-01-01", adminUnitIds: ["ke-c-001"], staffIds: ["staff-ke-001", "staff-ke-002"], country: "KE" },
  { id: "st-ke-002", code: "NBI-WES", name: "Westlands Sub-County Office", effectiveDate: "2020-01-01", adminUnitIds: ["ke-sc-001"], staffIds: ["staff-ke-003"], country: "KE" },
  { id: "st-ke-003", code: "NBI-CBD", name: "Nairobi CBD Revenue Centre", effectiveDate: "2020-04-01", adminUnitIds: ["ke-sc-004"], staffIds: ["staff-ke-004"], country: "KE" },
  { id: "st-ke-004", code: "MSA-HQ", name: "Mombasa County Hall", effectiveDate: "2020-01-01", adminUnitIds: ["ke-c-002"], staffIds: ["staff-ke-005"], country: "KE" },
  { id: "st-ke-005", code: "KSM-HQ", name: "Kisumu County Office", effectiveDate: "2020-01-01", adminUnitIds: ["ke-c-003"], staffIds: ["staff-ke-006"], country: "KE" },
  { id: "st-ke-006", code: "NKR-HQ", name: "Nakuru County Revenue", effectiveDate: "2020-01-01", adminUnitIds: ["ke-c-004"], staffIds: ["staff-ke-007"], country: "KE" },
  { id: "st-ke-007", code: "ELD-HQ", name: "Eldoret Revenue Office", effectiveDate: "2020-01-01", adminUnitIds: ["ke-c-005"], staffIds: ["staff-ke-008"], country: "KE" },
  { id: "st-ke-008", code: "MSA-NYA", name: "Nyali Sub-County Office", effectiveDate: "2021-01-15", adminUnitIds: ["ke-sc-007"], staffIds: ["staff-ke-009"], country: "KE" },
  { id: "st-ke-009", code: "NBI-LAN", name: "Langata Revenue Point", effectiveDate: "2021-06-01", adminUnitIds: ["ke-sc-002"], staffIds: ["staff-ke-010"], country: "KE" },
  { id: "st-ke-010", code: "KSM-CEN", name: "Kisumu Central Office", effectiveDate: "2021-03-01", adminUnitIds: ["ke-sc-009"], staffIds: ["staff-ke-011"], country: "KE" },

  // ── Ghana Stations ──────────────────────────────────────────────
  { id: "st-gh-001", code: "ACC-HQ", name: "Accra Metropolitan Assembly", effectiveDate: "2020-01-01", adminUnitIds: ["gh-r-001", "gh-d-001"], staffIds: ["staff-gh-001", "staff-gh-002"], country: "GH" },
  { id: "st-gh-002", code: "ACC-TEM", name: "Tema Revenue Centre", effectiveDate: "2020-01-01", adminUnitIds: ["gh-d-002"], staffIds: ["staff-gh-003"], country: "GH" },
  { id: "st-gh-003", code: "KUM-HQ", name: "Kumasi Metropolitan Assembly", effectiveDate: "2020-01-01", adminUnitIds: ["gh-r-002", "gh-d-005"], staffIds: ["staff-gh-004"], country: "GH" },
  { id: "st-gh-004", code: "TAM-HQ", name: "Tamale Metropolitan Assembly", effectiveDate: "2020-01-01", adminUnitIds: ["gh-r-003", "gh-d-008"], staffIds: ["staff-gh-005"], country: "GH" },
  { id: "st-gh-005", code: "CPC-HQ", name: "Cape Coast Metropolitan Assembly", effectiveDate: "2020-01-01", adminUnitIds: ["gh-r-004", "gh-d-011"], staffIds: ["staff-gh-006"], country: "GH" },
  { id: "st-gh-006", code: "TAK-HQ", name: "Sekondi-Takoradi Metropolitan Assembly", effectiveDate: "2020-01-01", adminUnitIds: ["gh-r-005", "gh-d-014"], staffIds: ["staff-gh-007"], country: "GH" },
  { id: "st-gh-007", code: "ACC-MAD", name: "Madina Revenue Office", effectiveDate: "2020-09-01", adminUnitIds: ["gh-d-003"], staffIds: ["staff-gh-008"], country: "GH" },
  { id: "st-gh-008", code: "KUM-OFO", name: "Oforikrom District Office", effectiveDate: "2021-01-01", adminUnitIds: ["gh-d-006"], staffIds: ["staff-gh-009"], country: "GH" },
  { id: "st-gh-009", code: "ACC-OSU", name: "Osu Revenue Point", effectiveDate: "2021-04-01", adminUnitIds: ["gh-t-001"], staffIds: ["staff-gh-010"], country: "GH" },
]

export function getStations(country: CountryCode): RevenueStation[] {
  return stations.filter((s) => s.country === country)
}

export function getStationById(id: string): RevenueStation | undefined {
  return stations.find((s) => s.id === id)
}

export function getAllStations(): RevenueStation[] {
  return stations
}
