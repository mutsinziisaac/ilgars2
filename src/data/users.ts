import type { CountryCode } from "@/lib/constants"
import type { StaffUser, Citizen } from "./types"

const staff: StaffUser[] = [
  // Uganda
  { id: "staff-ug-001", name: "Sarah Nakamya", email: "sarah.nakamya@ilgars.go.ug", role: "Admin", station: "Kampala City Hall", lastLogin: "2026-02-28T09:15:00", status: "active", country: "UG", permissions: ["all"] },
  { id: "staff-ug-002", name: "Peter Ssemakula", email: "peter.ssemakula@ilgars.go.ug", role: "Supervisor", station: "Kampala City Hall", lastLogin: "2026-02-27T14:30:00", status: "active", country: "UG", permissions: ["applications", "licenses", "revenue"] },
  { id: "staff-ug-003", name: "Grace Achieng", email: "grace.achieng@ilgars.go.ug", role: "Officer", station: "Nakasero Revenue Centre", lastLogin: "2026-02-28T08:00:00", status: "active", country: "UG", permissions: ["applications", "licenses"] },
  { id: "staff-ug-004", name: "Joseph Mugisha", email: "joseph.mugisha@ilgars.go.ug", role: "Inspector", station: "Kawempe Sub-County Office", lastLogin: "2026-02-26T11:20:00", status: "active", country: "UG", permissions: ["inspections", "enforcement"] },
  { id: "staff-ug-005", name: "Faith Namubiru", email: "faith.namubiru@ilgars.go.ug", role: "Officer", station: "Wakiso District Headquarters", lastLogin: "2026-02-28T07:45:00", status: "active", country: "UG", permissions: ["applications", "property"] },
  { id: "staff-ug-006", name: "David Okello", email: "david.okello@ilgars.go.ug", role: "Supervisor", station: "Kampala City Hall", lastLogin: "2026-02-25T16:00:00", status: "active", country: "UG", permissions: ["revenue", "enforcement"] },
  { id: "staff-ug-007", name: "Agnes Nabukeera", email: "agnes.nabukeera@ilgars.go.ug", role: "Officer", station: "Nansana Revenue Office", lastLogin: "2026-02-27T10:00:00", status: "active", country: "UG", permissions: ["applications"] },
  // Kenya
  { id: "staff-ke-001", name: "James Kariuki", email: "james.kariuki@ilgars.go.ke", role: "Admin", station: "Nairobi County Revenue Office", lastLogin: "2026-02-28T08:30:00", status: "active", country: "KE", permissions: ["all"] },
  { id: "staff-ke-002", name: "Mary Wanjiku", email: "mary.wanjiku@ilgars.go.ke", role: "Supervisor", station: "Nairobi County Revenue Office", lastLogin: "2026-02-28T09:00:00", status: "active", country: "KE", permissions: ["applications", "licenses", "revenue"] },
  { id: "staff-ke-003", name: "John Odhiambo", email: "john.odhiambo@ilgars.go.ke", role: "Officer", station: "Westlands Sub-County Office", lastLogin: "2026-02-27T15:20:00", status: "active", country: "KE", permissions: ["applications", "licenses"] },
  { id: "staff-ke-004", name: "Alice Muthoni", email: "alice.muthoni@ilgars.go.ke", role: "Inspector", station: "Nairobi CBD Revenue Centre", lastLogin: "2026-02-26T12:00:00", status: "active", country: "KE", permissions: ["inspections", "enforcement"] },
  { id: "staff-ke-005", name: "Daniel Kipchoge", email: "daniel.kipchoge@ilgars.go.ke", role: "Officer", station: "Mombasa County Hall", lastLogin: "2026-02-28T07:00:00", status: "active", country: "KE", permissions: ["applications", "property"] },
  { id: "staff-ke-006", name: "Ruth Akinyi", email: "ruth.akinyi@ilgars.go.ke", role: "Supervisor", station: "Kisumu County Office", lastLogin: "2026-02-27T09:30:00", status: "active", country: "KE", permissions: ["revenue", "enforcement"] },
  { id: "staff-ke-007", name: "Stephen Maina", email: "stephen.maina@ilgars.go.ke", role: "Officer", station: "Nakuru County Revenue", lastLogin: "2026-02-26T14:00:00", status: "inactive", country: "KE", permissions: ["applications"] },
  // Ghana
  { id: "staff-gh-001", name: "Kwame Asante", email: "kwame.asante@ilgars.gov.gh", role: "Admin", station: "Accra Metropolitan Assembly", lastLogin: "2026-02-28T08:00:00", status: "active", country: "GH", permissions: ["all"] },
  { id: "staff-gh-002", name: "Ama Mensah", email: "ama.mensah@ilgars.gov.gh", role: "Supervisor", station: "Accra Metropolitan Assembly", lastLogin: "2026-02-27T16:00:00", status: "active", country: "GH", permissions: ["applications", "licenses", "revenue"] },
  { id: "staff-gh-003", name: "Yaw Boateng", email: "yaw.boateng@ilgars.gov.gh", role: "Officer", station: "Tema Revenue Centre", lastLogin: "2026-02-28T07:30:00", status: "active", country: "GH", permissions: ["applications", "licenses"] },
  { id: "staff-gh-004", name: "Abena Osei", email: "abena.osei@ilgars.gov.gh", role: "Inspector", station: "Kumasi Metropolitan Assembly", lastLogin: "2026-02-26T13:00:00", status: "active", country: "GH", permissions: ["inspections", "enforcement"] },
  { id: "staff-gh-005", name: "Kofi Adjei", email: "kofi.adjei@ilgars.gov.gh", role: "Officer", station: "Tamale Metropolitan Assembly", lastLogin: "2026-02-27T11:00:00", status: "active", country: "GH", permissions: ["applications", "property"] },
  { id: "staff-gh-006", name: "Efua Darko", email: "efua.darko@ilgars.gov.gh", role: "Supervisor", station: "Cape Coast Metropolitan Assembly", lastLogin: "2026-02-25T10:00:00", status: "active", country: "GH", permissions: ["revenue", "enforcement"] },
]

const citizens: Citizen[] = [
  // Uganda
  { id: "cit-ug-001", name: "James Ochieng", email: "james.ochieng@email.com", phone: "+256701234567", nationalId: "CM91020345678A", country: "UG" },
  { id: "cit-ug-002", name: "Rose Namuli", email: "rose.namuli@email.com", phone: "+256702345678", nationalId: "CF85060789012B", country: "UG" },
  { id: "cit-ug-003", name: "Samuel Kato", email: "samuel.kato@email.com", phone: "+256703456789", nationalId: "CM78110567890C", country: "UG" },
  { id: "cit-ug-004", name: "Diana Atim", email: "diana.atim@email.com", phone: "+256704567890", nationalId: "CF92030234567D", country: "UG" },
  { id: "cit-ug-005", name: "Brian Wasswa", email: "brian.wasswa@email.com", phone: "+256705678901", nationalId: "CM88070890123E", country: "UG" },
  // Kenya
  { id: "cit-ke-001", name: "Wambui Njoroge", email: "wambui.njoroge@email.com", phone: "+254722345678", nationalId: "29384756", country: "KE" },
  { id: "cit-ke-002", name: "Peter Otieno", email: "peter.otieno@email.com", phone: "+254733456789", nationalId: "31456789", country: "KE" },
  { id: "cit-ke-003", name: "Lucy Chebet", email: "lucy.chebet@email.com", phone: "+254744567890", nationalId: "28567890", country: "KE" },
  { id: "cit-ke-004", name: "Mohammed Hassan", email: "mohammed.hassan@email.com", phone: "+254755678901", nationalId: "30678901", country: "KE" },
  { id: "cit-ke-005", name: "Catherine Mwangi", email: "catherine.mwangi@email.com", phone: "+254766789012", nationalId: "27789012", country: "KE" },
  // Ghana
  { id: "cit-gh-001", name: "Nana Akua Frimpong", email: "akua.frimpong@email.com", phone: "+233201234567", nationalId: "GHA-123456789-0", country: "GH" },
  { id: "cit-gh-002", name: "Emmanuel Tetteh", email: "emmanuel.tetteh@email.com", phone: "+233202345678", nationalId: "GHA-234567890-1", country: "GH" },
  { id: "cit-gh-003", name: "Abigail Mensah", email: "abigail.mensah@email.com", phone: "+233203456789", nationalId: "GHA-345678901-2", country: "GH" },
  { id: "cit-gh-004", name: "Yaw Agyapong", email: "yaw.agyapong@email.com", phone: "+233204567890", nationalId: "GHA-456789012-3", country: "GH" },
  { id: "cit-gh-005", name: "Mercy Adom", email: "mercy.adom@email.com", phone: "+233205678901", nationalId: "GHA-567890123-4", country: "GH" },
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
