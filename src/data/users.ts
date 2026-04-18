import type { CountryCode } from "@/lib/constants"
import type { StaffUser, Citizen } from "./types"

const staff: StaffUser[] = [
  { id: "staff-mz-001", name: "Ana Machel", email: "ana.machel@ilgars.gov.mz", role: "Admin", station: "Conselho Municipal de Maputo", lastLogin: "2026-02-28T09:15:00", status: "active", country: "MZ", permissions: ["all"] },
  { id: "staff-mz-002", name: "Fernando Guebuza", email: "fernando.guebuza@ilgars.gov.mz", role: "Supervisor", station: "Conselho Municipal de Maputo", lastLogin: "2026-02-27T14:30:00", status: "active", country: "MZ", permissions: ["applications", "licenses", "revenue"] },
  { id: "staff-mz-003", name: "Fátima Nhaca", email: "fatima.nhaca@ilgars.gov.mz", role: "Officer", station: "Posto de Receitas de KaMpfumo", lastLogin: "2026-02-28T08:00:00", status: "active", country: "MZ", permissions: ["applications", "licenses"] },
  { id: "staff-mz-004", name: "José Craveirinha", email: "jose.craveirinha@ilgars.gov.mz", role: "Inspector", station: "Centro de Receitas de Matola", lastLogin: "2026-02-26T11:20:00", status: "active", country: "MZ", permissions: ["inspections", "enforcement"] },
  { id: "staff-mz-005", name: "Graça Simbine", email: "graca.simbine@ilgars.gov.mz", role: "Officer", station: "Conselho Municipal de Beira", lastLogin: "2026-02-28T07:45:00", status: "active", country: "MZ", permissions: ["applications", "property"] },
  { id: "staff-mz-006", name: "Pedro Chissano", email: "pedro.chissano@ilgars.gov.mz", role: "Supervisor", station: "Conselho Municipal de Nampula", lastLogin: "2026-02-25T16:00:00", status: "active", country: "MZ", permissions: ["revenue", "enforcement"] },
  { id: "staff-mz-007", name: "Luísa Diogo", email: "luisa.diogo@ilgars.gov.mz", role: "Officer", station: "Centro de Receitas de Xai-Xai", lastLogin: "2026-02-27T10:00:00", status: "active", country: "MZ", permissions: ["applications"] },
]

const citizens: Citizen[] = [
  { id: "cit-mz-001", name: "Carlos Mondlane", email: "carlos.mondlane@email.com", phone: "+258841234567", nationalId: "110019876543M", country: "MZ" },
  { id: "cit-mz-002", name: "Maria Tembe", email: "maria.tembe@email.com", phone: "+258842345678", nationalId: "120028765432F", country: "MZ" },
  { id: "cit-mz-003", name: "António Sitoe", email: "antonio.sitoe@email.com", phone: "+258843456789", nationalId: "130037654321M", country: "MZ" },
  { id: "cit-mz-004", name: "Rosa Cossa", email: "rosa.cossa@email.com", phone: "+258844567890", nationalId: "140046543210F", country: "MZ" },
  { id: "cit-mz-005", name: "João Mabjaia", email: "joao.mabjaia@email.com", phone: "+258845678901", nationalId: "150055432109M", country: "MZ" },
]

export function getStaff(country: CountryCode): StaffUser[] {
  return staff.filter((s) => s.country === country)
}

export function getAllStaff(): StaffUser[] {
  return staff
}

export function getStaffById(id: string): StaffUser | undefined {
  return staff.find((s) => s.id === id)
}

export function getCitizens(country: CountryCode): Citizen[] {
  return citizens.filter((c) => c.country === country)
}
