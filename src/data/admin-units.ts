import type { CountryCode } from "@/lib/constants"
import type { AdminUnit } from "./types"

// ── Uganda Admin Units ──────────────────────────────────────────────
const ugandaUnits: AdminUnit[] = [
  // Level 0 — Districts
  { id: "ug-d-001", name: "Kampala Capital City", code: "KLA", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "UG", childrenCount: 5 },
  { id: "ug-d-002", name: "Wakiso", code: "WAK", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "UG", childrenCount: 4 },
  { id: "ug-d-003", name: "Mukono", code: "MUK", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "UG", childrenCount: 3 },
  { id: "ug-d-004", name: "Jinja", code: "JIN", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "UG", childrenCount: 3 },
  { id: "ug-d-005", name: "Entebbe Municipality", code: "ENT", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "UG", childrenCount: 3 },

  // Level 1 — Divisions (Kampala)
  { id: "ug-dv-001", name: "Central Division", code: "KLA-CEN", parentId: "ug-d-001", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 3 },
  { id: "ug-dv-002", name: "Kawempe Division", code: "KLA-KAW", parentId: "ug-d-001", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 3 },
  { id: "ug-dv-003", name: "Makindye Division", code: "KLA-MAK", parentId: "ug-d-001", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 3 },
  { id: "ug-dv-004", name: "Nakawa Division", code: "KLA-NAK", parentId: "ug-d-001", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-005", name: "Rubaga Division", code: "KLA-RUB", parentId: "ug-d-001", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  // Divisions (Wakiso)
  { id: "ug-dv-006", name: "Kira Municipality", code: "WAK-KIR", parentId: "ug-d-002", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-007", name: "Nansana Municipality", code: "WAK-NAN", parentId: "ug-d-002", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-008", name: "Makindye-Ssabagabo", code: "WAK-MSS", parentId: "ug-d-002", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-009", name: "Busiro County", code: "WAK-BUS", parentId: "ug-d-002", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  // Divisions (Mukono)
  { id: "ug-dv-010", name: "Mukono Municipality", code: "MUK-MUN", parentId: "ug-d-003", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-011", name: "Goma Sub-County", code: "MUK-GOM", parentId: "ug-d-003", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-012", name: "Nama Sub-County", code: "MUK-NAM", parentId: "ug-d-003", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  // Divisions (Jinja)
  { id: "ug-dv-013", name: "Jinja Central", code: "JIN-CEN", parentId: "ug-d-004", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-014", name: "Walukuba-Masese", code: "JIN-WAL", parentId: "ug-d-004", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-015", name: "Bugembe Town Council", code: "JIN-BUG", parentId: "ug-d-004", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  // Divisions (Entebbe)
  { id: "ug-dv-016", name: "Division A", code: "ENT-DVA", parentId: "ug-d-005", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-017", name: "Division B", code: "ENT-DVB", parentId: "ug-d-005", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },
  { id: "ug-dv-018", name: "Katabi Town Council", code: "ENT-KAT", parentId: "ug-d-005", level: 1, effectiveDate: "2020-01-01", country: "UG", childrenCount: 2 },

  // Level 2 — Parishes (Kampala Central)
  { id: "ug-p-001", name: "Nakasero", code: "KLA-CEN-NAK", parentId: "ug-dv-001", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-002", name: "Kololo", code: "KLA-CEN-KOL", parentId: "ug-dv-001", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-003", name: "Old Kampala", code: "KLA-CEN-OLD", parentId: "ug-dv-001", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Kawempe)
  { id: "ug-p-004", name: "Kawempe I", code: "KLA-KAW-KW1", parentId: "ug-dv-002", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-005", name: "Bwaise", code: "KLA-KAW-BWA", parentId: "ug-dv-002", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-006", name: "Mpererwe", code: "KLA-KAW-MPE", parentId: "ug-dv-002", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Makindye)
  { id: "ug-p-007", name: "Kibuli", code: "KLA-MAK-KIB", parentId: "ug-dv-003", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-008", name: "Kabalagala", code: "KLA-MAK-KAB", parentId: "ug-dv-003", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-009", name: "Lukuli", code: "KLA-MAK-LUK", parentId: "ug-dv-003", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Nakawa)
  { id: "ug-p-010", name: "Naguru", code: "KLA-NAK-NAG", parentId: "ug-dv-004", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-011", name: "Bugolobi", code: "KLA-NAK-BUG", parentId: "ug-dv-004", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Rubaga)
  { id: "ug-p-012", name: "Ndeeba", code: "KLA-RUB-NDE", parentId: "ug-dv-005", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-013", name: "Namirembe", code: "KLA-RUB-NAM", parentId: "ug-dv-005", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Kira)
  { id: "ug-p-014", name: "Kira Town", code: "WAK-KIR-KIR", parentId: "ug-dv-006", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-015", name: "Namugongo", code: "WAK-KIR-NAM", parentId: "ug-dv-006", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Nansana)
  { id: "ug-p-016", name: "Nansana Central", code: "WAK-NAN-CEN", parentId: "ug-dv-007", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-017", name: "Nabweru", code: "WAK-NAN-NAB", parentId: "ug-dv-007", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Makindye-Ssabagabo)
  { id: "ug-p-018", name: "Ssabagabo", code: "WAK-MSS-SSA", parentId: "ug-dv-008", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-019", name: "Kajjansi", code: "WAK-MSS-KAJ", parentId: "ug-dv-008", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  // Parishes (Busiro)
  { id: "ug-p-020", name: "Kasanje", code: "WAK-BUS-KAS", parentId: "ug-dv-009", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
  { id: "ug-p-021", name: "Kakiri", code: "WAK-BUS-KAK", parentId: "ug-dv-009", level: 2, effectiveDate: "2020-01-01", country: "UG", childrenCount: 0 },
]

// ── Kenya Admin Units ───────────────────────────────────────────────
const kenyaUnits: AdminUnit[] = [
  // Level 0 — Counties
  { id: "ke-c-001", name: "Nairobi", code: "NBI", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "KE", childrenCount: 5 },
  { id: "ke-c-002", name: "Mombasa", code: "MSA", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "KE", childrenCount: 3 },
  { id: "ke-c-003", name: "Kisumu", code: "KSM", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "KE", childrenCount: 3 },
  { id: "ke-c-004", name: "Nakuru", code: "NKR", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "KE", childrenCount: 3 },
  { id: "ke-c-005", name: "Uasin Gishu", code: "UGS", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "KE", childrenCount: 3 },

  // Level 1 — Sub-Counties (Nairobi)
  { id: "ke-sc-001", name: "Westlands", code: "NBI-WES", parentId: "ke-c-001", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 3 },
  { id: "ke-sc-002", name: "Langata", code: "NBI-LAN", parentId: "ke-c-001", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-003", name: "Kibra", code: "NBI-KIB", parentId: "ke-c-001", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-004", name: "Starehe", code: "NBI-STA", parentId: "ke-c-001", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-005", name: "Dagoretti South", code: "NBI-DGS", parentId: "ke-c-001", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  // Sub-Counties (Mombasa)
  { id: "ke-sc-006", name: "Mvita", code: "MSA-MVI", parentId: "ke-c-002", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-007", name: "Nyali", code: "MSA-NYA", parentId: "ke-c-002", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-008", name: "Kisauni", code: "MSA-KIS", parentId: "ke-c-002", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  // Sub-Counties (Kisumu)
  { id: "ke-sc-009", name: "Kisumu Central", code: "KSM-CEN", parentId: "ke-c-003", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-010", name: "Kisumu East", code: "KSM-EST", parentId: "ke-c-003", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-011", name: "Kisumu West", code: "KSM-WST", parentId: "ke-c-003", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  // Sub-Counties (Nakuru)
  { id: "ke-sc-012", name: "Nakuru Town East", code: "NKR-EST", parentId: "ke-c-004", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-013", name: "Nakuru Town West", code: "NKR-WST", parentId: "ke-c-004", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-014", name: "Naivasha", code: "NKR-NAI", parentId: "ke-c-004", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  // Sub-Counties (Uasin Gishu / Eldoret)
  { id: "ke-sc-015", name: "Ainabkoi", code: "UGS-AIN", parentId: "ke-c-005", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-016", name: "Kapseret", code: "UGS-KAP", parentId: "ke-c-005", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },
  { id: "ke-sc-017", name: "Moiben", code: "UGS-MOI", parentId: "ke-c-005", level: 1, effectiveDate: "2020-01-01", country: "KE", childrenCount: 2 },

  // Level 2 — Wards (Westlands)
  { id: "ke-w-001", name: "Parklands/Highridge", code: "NBI-WES-PAR", parentId: "ke-sc-001", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-002", name: "Karura", code: "NBI-WES-KAR", parentId: "ke-sc-001", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-003", name: "Kitisuru", code: "NBI-WES-KIT", parentId: "ke-sc-001", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Langata)
  { id: "ke-w-004", name: "Karen", code: "NBI-LAN-KAR", parentId: "ke-sc-002", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-005", name: "South C", code: "NBI-LAN-SOC", parentId: "ke-sc-002", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Kibra)
  { id: "ke-w-006", name: "Woodley/Kenyatta", code: "NBI-KIB-WOO", parentId: "ke-sc-003", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-007", name: "Laini Saba", code: "NBI-KIB-LAI", parentId: "ke-sc-003", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Starehe)
  { id: "ke-w-008", name: "Ngara", code: "NBI-STA-NGA", parentId: "ke-sc-004", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-009", name: "Nairobi Central", code: "NBI-STA-CEN", parentId: "ke-sc-004", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Dagoretti South)
  { id: "ke-w-010", name: "Mutuini", code: "NBI-DGS-MUT", parentId: "ke-sc-005", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-011", name: "Ngando", code: "NBI-DGS-NGA", parentId: "ke-sc-005", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Mvita)
  { id: "ke-w-012", name: "Mji Wa Kale", code: "MSA-MVI-MJI", parentId: "ke-sc-006", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-013", name: "Tudor", code: "MSA-MVI-TUD", parentId: "ke-sc-006", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Nyali)
  { id: "ke-w-014", name: "Frere Town", code: "MSA-NYA-FRE", parentId: "ke-sc-007", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-015", name: "Ziwa la Ngombe", code: "MSA-NYA-ZIW", parentId: "ke-sc-007", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Kisauni)
  { id: "ke-w-016", name: "Mjambere", code: "MSA-KIS-MJA", parentId: "ke-sc-008", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-017", name: "Bamburi", code: "MSA-KIS-BAM", parentId: "ke-sc-008", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Kisumu Central)
  { id: "ke-w-018", name: "Kondele", code: "KSM-CEN-KON", parentId: "ke-sc-009", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-019", name: "Milimani", code: "KSM-CEN-MIL", parentId: "ke-sc-009", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  // Wards (Kisumu East)
  { id: "ke-w-020", name: "Kolwa East", code: "KSM-EST-KOL", parentId: "ke-sc-010", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
  { id: "ke-w-021", name: "Manyatta B", code: "KSM-EST-MAN", parentId: "ke-sc-010", level: 2, effectiveDate: "2020-01-01", country: "KE", childrenCount: 0 },
]

// ── Ghana Admin Units ───────────────────────────────────────────────
const ghanaUnits: AdminUnit[] = [
  // Level 0 — Regions
  { id: "gh-r-001", name: "Greater Accra", code: "GAR", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "GH", childrenCount: 4 },
  { id: "gh-r-002", name: "Ashanti", code: "ASH", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-r-003", name: "Northern", code: "NOR", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-r-004", name: "Central", code: "CEN", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-r-005", name: "Western", code: "WES", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },

  // Level 1 — Districts (Greater Accra)
  { id: "gh-d-001", name: "Accra Metropolitan", code: "GAR-AMA", parentId: "gh-r-001", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-d-002", name: "Tema Metropolitan", code: "GAR-TMA", parentId: "gh-r-001", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-003", name: "Ga East Municipal", code: "GAR-GEM", parentId: "gh-r-001", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-004", name: "La Dade-Kotopon Municipal", code: "GAR-LDK", parentId: "gh-r-001", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  // Districts (Ashanti)
  { id: "gh-d-005", name: "Kumasi Metropolitan", code: "ASH-KMA", parentId: "gh-r-002", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-d-006", name: "Oforikrom Municipal", code: "ASH-OFO", parentId: "gh-r-002", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-007", name: "Asokwa Municipal", code: "ASH-ASO", parentId: "gh-r-002", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  // Districts (Northern)
  { id: "gh-d-008", name: "Tamale Metropolitan", code: "NOR-TAM", parentId: "gh-r-003", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-d-009", name: "Sagnarigu Municipal", code: "NOR-SAG", parentId: "gh-r-003", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-010", name: "Yendi Municipal", code: "NOR-YEN", parentId: "gh-r-003", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  // Districts (Central)
  { id: "gh-d-011", name: "Cape Coast Metropolitan", code: "CEN-CCM", parentId: "gh-r-004", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-012", name: "Komenda-Edina-Eguafo-Abirem", code: "CEN-KEE", parentId: "gh-r-004", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-013", name: "Mfantseman Municipal", code: "CEN-MFA", parentId: "gh-r-004", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  // Districts (Western)
  { id: "gh-d-014", name: "Sekondi-Takoradi Metropolitan", code: "WES-STM", parentId: "gh-r-005", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 3 },
  { id: "gh-d-015", name: "Effia-Kwesimintsim Municipal", code: "WES-EKM", parentId: "gh-r-005", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },
  { id: "gh-d-016", name: "Ahanta West", code: "WES-AHW", parentId: "gh-r-005", level: 1, effectiveDate: "2020-01-01", country: "GH", childrenCount: 2 },

  // Level 2 — Towns/Areas (Accra)
  { id: "gh-t-001", name: "Osu", code: "GAR-AMA-OSU", parentId: "gh-d-001", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-002", name: "James Town", code: "GAR-AMA-JAM", parentId: "gh-d-001", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-003", name: "Adabraka", code: "GAR-AMA-ADA", parentId: "gh-d-001", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Tema)
  { id: "gh-t-004", name: "Tema New Town", code: "GAR-TMA-TNT", parentId: "gh-d-002", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-005", name: "Community One", code: "GAR-TMA-CM1", parentId: "gh-d-002", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Ga East)
  { id: "gh-t-006", name: "Madina", code: "GAR-GEM-MAD", parentId: "gh-d-003", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-007", name: "Abokobi", code: "GAR-GEM-ABO", parentId: "gh-d-003", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (La Dade-Kotopon)
  { id: "gh-t-008", name: "La", code: "GAR-LDK-LAA", parentId: "gh-d-004", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-009", name: "Teshie", code: "GAR-LDK-TES", parentId: "gh-d-004", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Kumasi)
  { id: "gh-t-010", name: "Adum", code: "ASH-KMA-ADU", parentId: "gh-d-005", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-011", name: "Bantama", code: "ASH-KMA-BAN", parentId: "gh-d-005", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-012", name: "Suame", code: "ASH-KMA-SUA", parentId: "gh-d-005", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Oforikrom)
  { id: "gh-t-013", name: "KNUST", code: "ASH-OFO-KNU", parentId: "gh-d-006", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-014", name: "Ayigya", code: "ASH-OFO-AYI", parentId: "gh-d-006", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Asokwa)
  { id: "gh-t-015", name: "Asokwa", code: "ASH-ASO-ASO", parentId: "gh-d-007", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-016", name: "Ahinsan", code: "ASH-ASO-AHI", parentId: "gh-d-007", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Tamale)
  { id: "gh-t-017", name: "Tamale Central", code: "NOR-TAM-CEN", parentId: "gh-d-008", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-018", name: "Lamashegu", code: "NOR-TAM-LAM", parentId: "gh-d-008", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-019", name: "Vittin", code: "NOR-TAM-VIT", parentId: "gh-d-008", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Sekondi-Takoradi)
  { id: "gh-t-020", name: "Takoradi Market Circle", code: "WES-STM-TMC", parentId: "gh-d-014", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-021", name: "Sekondi", code: "WES-STM-SEK", parentId: "gh-d-014", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-022", name: "New Takoradi", code: "WES-STM-NTK", parentId: "gh-d-014", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  // Towns (Cape Coast)
  { id: "gh-t-023", name: "Cape Coast Town", code: "CEN-CCM-CCT", parentId: "gh-d-011", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
  { id: "gh-t-024", name: "UCC Area", code: "CEN-CCM-UCC", parentId: "gh-d-011", level: 2, effectiveDate: "2020-01-01", country: "GH", childrenCount: 0 },
]

const allUnits: AdminUnit[] = [...ugandaUnits, ...kenyaUnits, ...ghanaUnits]

// ── Helper Functions ────────────────────────────────────────────────

export function getAdminUnits(country: CountryCode): AdminUnit[] {
  return allUnits.filter((u) => u.country === country && u.level === 0)
}

export function getUnitChildren(parentId: string): AdminUnit[] {
  return allUnits.filter((u) => u.parentId === parentId)
}

export function getUnitById(id: string): AdminUnit | undefined {
  return allUnits.find((u) => u.id === id)
}

export function getAllUnits(country: CountryCode): AdminUnit[] {
  return allUnits.filter((u) => u.country === country)
}
