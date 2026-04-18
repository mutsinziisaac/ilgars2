import type { CountryCode } from "@/lib/constants"
import type { AdminUnit } from "./types"

const adminUnits: AdminUnit[] = [
  // Level 0 — Províncias
  { id: "mz-p-001", name: "Maputo Cidade", code: "MPC", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 5 },
  { id: "mz-p-002", name: "Maputo Província", code: "MPT", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 4 },
  { id: "mz-p-003", name: "Gaza", code: "GAZ", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 3 },
  { id: "mz-p-004", name: "Sofala", code: "SOF", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 3 },
  { id: "mz-p-005", name: "Nampula", code: "NAM", parentId: null, level: 0, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 3 },

  // Level 1 — Distritos (Maputo Cidade)
  { id: "mz-d-001", name: "KaMpfumo", code: "MPC-KPF", parentId: "mz-p-001", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-002", name: "KaMaxaqueni", code: "MPC-KMX", parentId: "mz-p-001", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-003", name: "KaMavota", code: "MPC-KMV", parentId: "mz-p-001", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-004", name: "KaMubukwana", code: "MPC-KMB", parentId: "mz-p-001", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-005", name: "KaNyaka", code: "MPC-KNY", parentId: "mz-p-001", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  // Distritos (Maputo Província)
  { id: "mz-d-006", name: "Matola", code: "MPT-MAT", parentId: "mz-p-002", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-007", name: "Boane", code: "MPT-BOA", parentId: "mz-p-002", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-008", name: "Marracuene", code: "MPT-MAR", parentId: "mz-p-002", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-009", name: "Namaacha", code: "MPT-NAM", parentId: "mz-p-002", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  // Distritos (Gaza)
  { id: "mz-d-010", name: "Xai-Xai", code: "GAZ-XAI", parentId: "mz-p-003", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-011", name: "Chókwè", code: "GAZ-CHO", parentId: "mz-p-003", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-012", name: "Chibuto", code: "GAZ-CHI", parentId: "mz-p-003", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  // Distritos (Sofala)
  { id: "mz-d-013", name: "Beira", code: "SOF-BEI", parentId: "mz-p-004", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-014", name: "Dondo", code: "SOF-DON", parentId: "mz-p-004", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-015", name: "Gorongosa", code: "SOF-GOR", parentId: "mz-p-004", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  // Distritos (Nampula)
  { id: "mz-d-016", name: "Nampula Cidade", code: "NAM-NPC", parentId: "mz-p-005", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-017", name: "Nacala", code: "NAM-NAC", parentId: "mz-p-005", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },
  { id: "mz-d-018", name: "Ilha de Moçambique", code: "NAM-ILH", parentId: "mz-p-005", level: 1, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 2 },

  // Level 2 — Postos Administrativos (KaMpfumo)
  { id: "mz-pa-001", name: "Polana Cimento A", code: "MPC-KPF-PCA", parentId: "mz-d-001", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-002", name: "Central A", code: "MPC-KPF-CTA", parentId: "mz-d-001", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // KaMaxaqueni
  { id: "mz-pa-003", name: "Aeroporto A", code: "MPC-KMX-AEA", parentId: "mz-d-002", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-004", name: "Urbanização", code: "MPC-KMX-URB", parentId: "mz-d-002", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // KaMavota
  { id: "mz-pa-005", name: "Costa do Sol", code: "MPC-KMV-CDS", parentId: "mz-d-003", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-006", name: "Laulane", code: "MPC-KMV-LAU", parentId: "mz-d-003", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // KaMubukwana
  { id: "mz-pa-007", name: "Bagamoyo", code: "MPC-KMB-BAG", parentId: "mz-d-004", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-008", name: "George Dimitrov", code: "MPC-KMB-GDM", parentId: "mz-d-004", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // KaNyaka
  { id: "mz-pa-009", name: "Inhaca", code: "MPC-KNY-INH", parentId: "mz-d-005", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-010", name: "KaTembe", code: "MPC-KNY-KTB", parentId: "mz-d-005", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Matola
  { id: "mz-pa-011", name: "Matola Sede", code: "MPT-MAT-SED", parentId: "mz-d-006", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-012", name: "Machava", code: "MPT-MAT-MCH", parentId: "mz-d-006", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Boane
  { id: "mz-pa-013", name: "Boane Sede", code: "MPT-BOA-SED", parentId: "mz-d-007", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-014", name: "Matola Rio", code: "MPT-BOA-MTR", parentId: "mz-d-007", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Marracuene
  { id: "mz-pa-015", name: "Marracuene Sede", code: "MPT-MAR-SED", parentId: "mz-d-008", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-016", name: "Machubo", code: "MPT-MAR-MCB", parentId: "mz-d-008", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Namaacha
  { id: "mz-pa-017", name: "Namaacha Sede", code: "MPT-NAM-SED", parentId: "mz-d-009", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-018", name: "Changalane", code: "MPT-NAM-CHA", parentId: "mz-d-009", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Xai-Xai
  { id: "mz-pa-019", name: "Xai-Xai Sede", code: "GAZ-XAI-SED", parentId: "mz-d-010", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-020", name: "Praia de Xai-Xai", code: "GAZ-XAI-PRX", parentId: "mz-d-010", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Chókwè
  { id: "mz-pa-021", name: "Chókwè Sede", code: "GAZ-CHO-SED", parentId: "mz-d-011", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-022", name: "Lionde", code: "GAZ-CHO-LIO", parentId: "mz-d-011", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Chibuto
  { id: "mz-pa-023", name: "Chibuto Sede", code: "GAZ-CHI-SED", parentId: "mz-d-012", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-024", name: "Chaimite", code: "GAZ-CHI-CHA", parentId: "mz-d-012", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Beira
  { id: "mz-pa-025", name: "Beira Central", code: "SOF-BEI-CEN", parentId: "mz-d-013", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-026", name: "Manga", code: "SOF-BEI-MAN", parentId: "mz-d-013", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Dondo
  { id: "mz-pa-027", name: "Dondo Sede", code: "SOF-DON-SED", parentId: "mz-d-014", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-028", name: "Mafambisse", code: "SOF-DON-MAF", parentId: "mz-d-014", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Gorongosa
  { id: "mz-pa-029", name: "Gorongosa Sede", code: "SOF-GOR-SED", parentId: "mz-d-015", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-030", name: "Vunduzi", code: "SOF-GOR-VUN", parentId: "mz-d-015", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Nampula Cidade
  { id: "mz-pa-031", name: "Nampula Central", code: "NAM-NPC-CEN", parentId: "mz-d-016", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-032", name: "Muhala", code: "NAM-NPC-MUH", parentId: "mz-d-016", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Nacala
  { id: "mz-pa-033", name: "Nacala Porto", code: "NAM-NAC-POR", parentId: "mz-d-017", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-034", name: "Nacala-a-Velha", code: "NAM-NAC-VEL", parentId: "mz-d-017", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  // Ilha de Moçambique
  { id: "mz-pa-035", name: "Ilha Sede", code: "NAM-ILH-SED", parentId: "mz-d-018", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
  { id: "mz-pa-036", name: "Lumbo", code: "NAM-ILH-LUM", parentId: "mz-d-018", level: 2, effectiveDate: "2020-01-01", country: "MZ", childrenCount: 0 },
]

export function getAdminUnits(country: CountryCode): AdminUnit[] {
  return adminUnits.filter((u) => u.country === country && u.level === 0)
}

export function getAdminUnitById(id: string): AdminUnit | undefined {
  return adminUnits.find((u) => u.id === id)
}

export function getAdminUnitChildren(parentId: string): AdminUnit[] {
  return adminUnits.filter((u) => u.parentId === parentId)
}

export function getAllAdminUnits(): AdminUnit[] {
  return adminUnits
}
