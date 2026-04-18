import type { CountryCode } from "@/lib/constants"
import type { EnforcementCase } from "./types"

const cases: EnforcementCase[] = [
  { id: "enf-mz-001", caseNumber: "ENF-MZ-2026-001", type: "unlicensed_business", location: "Av. 25 de Setembro, Baixa, Maputo", officer: "José Craveirinha", status: "investigating", priority: "high", date: "2026-02-15", description: "Operating retail shop without valid trade license", timeline: [{ date: "2026-02-15", action: "Case reported", officer: "Fátima Nhaca", notes: "Citizen complaint received" }, { date: "2026-02-17", action: "Site visit scheduled", officer: "José Craveirinha", notes: "Inspection planned for Feb 20" }], country: "MZ", coordinates: [-25.9688, 32.5739] },
  { id: "enf-mz-002", caseNumber: "ENF-MZ-2026-002", type: "illegal_construction", location: "Bairro de KaMaxaqueni, Maputo", officer: "José Craveirinha", status: "notice_issued", priority: "critical", date: "2026-02-10", description: "Construction without building permit in residential zone", timeline: [{ date: "2026-02-10", action: "Case reported", officer: "Fátima Nhaca", notes: "Neighbors reported unauthorized construction" }, { date: "2026-02-12", action: "Site inspection", officer: "José Craveirinha", notes: "Confirmed construction without permit" }, { date: "2026-02-14", action: "Stop-work notice issued", officer: "José Craveirinha", notes: "14-day compliance notice served" }], country: "MZ", coordinates: [-25.9465, 32.5662] },
  { id: "enf-mz-003", caseNumber: "ENF-MZ-2026-003", type: "unauthorized_parking", location: "Av. Samora Machel, Maputo", officer: "Fernando Guebuza", status: "resolved", priority: "low", date: "2026-01-28", description: "Commercial vehicles parking in no-parking zone", timeline: [{ date: "2026-01-28", action: "Reported", officer: "Fátima Nhaca", notes: "Traffic officer report" }, { date: "2026-01-30", action: "Warning issued", officer: "Fernando Guebuza", notes: "Verbal warning to operators" }, { date: "2026-02-05", action: "Resolved", officer: "Fernando Guebuza", notes: "Vehicles relocated, area cleared" }], country: "MZ", coordinates: [-25.9659, 32.5831] },
  { id: "enf-mz-004", caseNumber: "ENF-MZ-2026-004", type: "environmental", location: "Zona Industrial, Matola", officer: "Graça Simbine", status: "investigating", priority: "medium", date: "2026-02-20", description: "Factory discharging waste into drainage channel", timeline: [{ date: "2026-02-20", action: "Case reported", officer: "Graça Simbine", notes: "Environmental complaint from local council" }], country: "MZ", coordinates: [-25.9316, 32.4637] },
  { id: "enf-mz-005", caseNumber: "ENF-MZ-2026-005", type: "noise_complaint", location: "Bairro do Jardim, Maputo", officer: "José Craveirinha", status: "resolved", priority: "low", date: "2026-01-15", description: "Bar exceeding noise limits after 10pm", timeline: [{ date: "2026-01-15", action: "Complaint received", officer: "Fátima Nhaca", notes: "Multiple complaints from residents" }, { date: "2026-01-18", action: "Night inspection", officer: "José Craveirinha", notes: "Confirmed excessive noise at 11:30pm" }, { date: "2026-01-25", action: "Compliance achieved", officer: "José Craveirinha", notes: "Sound insulation installed, noise reduced" }], country: "MZ", coordinates: [-25.9442, 32.5796] },
  { id: "enf-mz-006", caseNumber: "ENF-MZ-2026-006", type: "zoning_violation", location: "Zona Industrial, Maputo", officer: "Fernando Guebuza", status: "escalated", priority: "high", date: "2026-02-01", description: "Residential structure in industrial zone", timeline: [{ date: "2026-02-01", action: "Case opened", officer: "Fernando Guebuza", notes: "Routine patrol discovery" }, { date: "2026-02-08", action: "Legal review", officer: "Fernando Guebuza", notes: "Escalated to legal department" }], country: "MZ", coordinates: [-25.9310, 32.4872] },
  { id: "enf-mz-007", caseNumber: "ENF-MZ-2026-007", type: "tax_evasion", location: "Mercado Central, Maputo", officer: "Fátima Nhaca", status: "investigating", priority: "medium", date: "2026-02-22", description: "Market vendor suspected of under-declaring turnover", timeline: [{ date: "2026-02-22", action: "Case opened", officer: "Fátima Nhaca", notes: "Revenue audit flag" }], country: "MZ", coordinates: [-25.9671, 32.5791] },
  { id: "enf-mz-008", caseNumber: "ENF-MZ-2026-008", type: "unlicensed_business", location: "Mercado de Beira, Beira", officer: "Graça Simbine", status: "notice_issued", priority: "medium", date: "2026-02-18", description: "Food vendor operating without food hygiene license", timeline: [{ date: "2026-02-18", action: "Inspection", officer: "Graça Simbine", notes: "No food handling certificate" }, { date: "2026-02-20", action: "Compliance notice", officer: "Graça Simbine", notes: "7-day notice to obtain license" }], country: "MZ", coordinates: [-19.8337, 34.8496] },
]

export function getEnforcementCases(filters?: { country?: CountryCode; status?: string; priority?: string }): EnforcementCase[] {
  let result = cases
  if (filters?.country) result = result.filter((c) => c.country === filters.country)
  if (filters?.status) result = result.filter((c) => c.status === filters.status)
  if (filters?.priority) result = result.filter((c) => c.priority === filters.priority)
  return result
}

export function getEnforcementCaseById(id: string): EnforcementCase | undefined {
  return cases.find((c) => c.id === id)
}

export function getEnforcementCaseByNumber(caseNumber: string): EnforcementCase | undefined {
  return cases.find((c) => c.caseNumber === caseNumber)
}
