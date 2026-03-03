import type { CountryCode } from "@/lib/constants"
import type { TransportLicense, TransportLicenseType, TransportRoute, ParkingZone } from "./types"

// ── Transport License Types (country-specific, no PMO) ─────────────

const transportLicenseTypes: TransportLicenseType[] = [
  // Uganda
  { id: "tlt-ug-001", code: "PSV-BUS", name: "PSV Stage Bus", description: "Long-distance and intercity bus services", category: "psv", fixedFee: 500_000, frequency: "annual", icon: "bus", attachments: ["Vehicle Logbook", "Insurance Certificate", "Fitness Certificate", "Driver License"], country: "UG" },
  { id: "tlt-ug-002", code: "PSV-TAXI", name: "PSV Taxi", description: "Metered and hired taxi services", category: "psv", fixedFee: 350_000, frequency: "annual", icon: "car-taxi", attachments: ["Vehicle Logbook", "Insurance Certificate", "Fitness Certificate", "Driver License"], country: "UG" },
  { id: "tlt-ug-003", code: "PSV-MINI", name: "PSV Minibus", description: "14-seater minibus public transport", category: "psv", fixedFee: 400_000, frequency: "annual", icon: "bus", attachments: ["Vehicle Logbook", "Insurance Certificate", "Fitness Certificate", "Driver License", "Route Proposal"], country: "UG" },
  { id: "tlt-ug-004", code: "BODA", name: "Boda Boda License", description: "Motorcycle taxi licensing", category: "other", fixedFee: 150_000, frequency: "annual", icon: "bike", attachments: ["Vehicle Logbook", "Insurance Certificate", "Driver License", "National ID"], country: "UG" },
  // Kenya
  { id: "tlt-ke-001", code: "PSV-MAT", name: "PSV Matatu", description: "Matatu public service vehicle", category: "psv", fixedFee: 45_000, frequency: "annual", icon: "bus", attachments: ["Vehicle Logbook", "Insurance Certificate", "NTSA Inspection", "Driver License"], country: "KE" },
  { id: "tlt-ke-002", code: "PSV-BUS", name: "PSV Bus", description: "Long-distance bus services", category: "psv", fixedFee: 60_000, frequency: "annual", icon: "bus", attachments: ["Vehicle Logbook", "Insurance Certificate", "NTSA Inspection", "Driver License", "Route Proposal"], country: "KE" },
  { id: "tlt-ke-003", code: "PSV-TAXI", name: "PSV Taxi", description: "Licensed taxi services", category: "psv", fixedFee: 35_000, frequency: "annual", icon: "car-taxi", attachments: ["Vehicle Logbook", "Insurance Certificate", "NTSA Inspection", "Driver License"], country: "KE" },
  { id: "tlt-ke-004", code: "TUKTUK", name: "TukTuk License", description: "Three-wheeler passenger transport", category: "other", fixedFee: 15_000, frequency: "annual", icon: "bike", attachments: ["Vehicle Logbook", "Insurance Certificate", "Driver License", "National ID"], country: "KE" },
  // Ghana
  { id: "tlt-gh-001", code: "COM-BUS", name: "Commercial Bus", description: "Intercity and long-distance bus", category: "psv", fixedFee: 800, frequency: "annual", icon: "bus", attachments: ["Vehicle Registration", "Insurance Certificate", "Roadworthy Certificate", "Driver License"], country: "GH" },
  { id: "tlt-gh-002", code: "TROTRO", name: "Trotro License", description: "Minibus shared public transport", category: "other", fixedFee: 500, frequency: "annual", icon: "bus", attachments: ["Vehicle Registration", "Insurance Certificate", "Roadworthy Certificate", "Driver License"], country: "GH" },
  { id: "tlt-gh-003", code: "TAXI", name: "Taxi License", description: "Licensed taxi services", category: "psv", fixedFee: 400, frequency: "annual", icon: "car-taxi", attachments: ["Vehicle Registration", "Insurance Certificate", "Roadworthy Certificate", "Driver License"], country: "GH" },
]

// ── Transport Routes (realistic polylines) ──────────────────────────

const transportRoutes: TransportRoute[] = [
  // Uganda
  { id: "tr-ug-001", name: "Kampala – Jinja Highway", from: "Kampala", to: "Jinja", country: "UG", coordinates: [[0.3136, 32.5811], [0.3180, 32.6000], [0.3250, 32.6250], [0.3350, 32.6500], [0.3500, 32.6800], [0.3700, 32.7100], [0.3900, 32.7400], [0.4100, 32.7700], [0.4250, 32.8000], [0.4400, 32.8500], [0.4436, 33.2026]] },
  { id: "tr-ug-002", name: "Kampala – Entebbe", from: "Kampala", to: "Entebbe", country: "UG", coordinates: [[0.3136, 32.5811], [0.2950, 32.5700], [0.2750, 32.5600], [0.2500, 32.5500], [0.2200, 32.5400], [0.1900, 32.5300], [0.1500, 32.5200], [0.0723, 32.4432]] },
  { id: "tr-ug-003", name: "Kampala – Mukono", from: "Kampala", to: "Mukono", country: "UG", coordinates: [[0.3136, 32.5811], [0.3200, 32.6000], [0.3280, 32.6200], [0.3350, 32.6400], [0.3450, 32.6600], [0.3533, 32.7554]] },
  { id: "tr-ug-004", name: "Kampala – Masaka", from: "Kampala", to: "Masaka", country: "UG", coordinates: [[0.3136, 32.5811], [0.2800, 32.5500], [0.2400, 32.5100], [0.1900, 32.4700], [0.1200, 32.4200], [0.0500, 32.3700], [-0.0200, 32.3200], [-0.3443, 31.7320]] },
  // Kenya
  { id: "tr-ke-001", name: "Nairobi CBD – Westlands", from: "Nairobi CBD", to: "Westlands", country: "KE", coordinates: [[-1.2864, 36.8172], [-1.2800, 36.8150], [-1.2720, 36.8100], [-1.2680, 36.8080], [-1.2640, 36.8050], [-1.2610, 36.8020]] },
  { id: "tr-ke-002", name: "Nairobi – Thika", from: "Nairobi", to: "Thika", country: "KE", coordinates: [[-1.2864, 36.8172], [-1.2600, 36.8300], [-1.2300, 36.8500], [-1.2000, 36.8700], [-1.1600, 36.8900], [-1.1200, 36.9100], [-1.0800, 36.9300], [-1.0396, 37.0693]] },
  { id: "tr-ke-003", name: "Nairobi – Machakos", from: "Nairobi", to: "Machakos", country: "KE", coordinates: [[-1.2864, 36.8172], [-1.3000, 36.8400], [-1.3200, 36.8700], [-1.3500, 36.9000], [-1.3800, 36.9300], [-1.4200, 36.9600], [-1.5177, 37.2634]] },
  { id: "tr-ke-004", name: "Kisumu – Kakamega", from: "Kisumu", to: "Kakamega", country: "KE", coordinates: [[-0.0917, 34.7680], [-0.0700, 34.7800], [-0.0400, 34.7900], [-0.0100, 34.8000], [0.0200, 34.8100], [0.0500, 34.8200], [0.0824, 34.7519]] },
  // Ghana
  { id: "tr-gh-001", name: "Accra – Kumasi", from: "Accra", to: "Kumasi", country: "GH", coordinates: [[5.6037, -0.1870], [5.6500, -0.3000], [5.7000, -0.5000], [5.8000, -0.7000], [5.9000, -0.9000], [6.0500, -1.1000], [6.2000, -1.3000], [6.4000, -1.5000], [6.6876, -1.6233]] },
  { id: "tr-gh-002", name: "Accra Circle – Madina", from: "Accra Circle", to: "Madina", country: "GH", coordinates: [[5.5710, -0.2060], [5.5800, -0.2100], [5.5900, -0.2050], [5.6000, -0.1950], [5.6100, -0.1850], [5.6300, -0.1700]] },
  { id: "tr-gh-003", name: "Cape Coast – Takoradi", from: "Cape Coast", to: "Takoradi", country: "GH", coordinates: [[5.1036, -1.2437], [5.0900, -1.3000], [5.0700, -1.4000], [5.0500, -1.5000], [5.0300, -1.6000], [4.9346, -1.7554]] },
  { id: "tr-gh-004", name: "Tamale – Bolgatanga", from: "Tamale", to: "Bolgatanga", country: "GH", coordinates: [[9.4034, -0.8393], [9.5000, -0.8500], [9.6000, -0.8600], [9.7000, -0.8700], [9.8000, -0.8800], [9.9500, -0.8900], [10.0000, -0.8950], [10.7863, -0.8544]] },
]

// ── Existing Transport Licenses (updated: removed PMO references) ───

const transportLicenses: TransportLicense[] = [
  // Uganda
  { id: "tl-ug-001", licenseName: "PSV Stage Bus License", vehicleReg: "UAX 123A", ownerName: "Kampala Coaches Ltd", route: "Kampala – Jinja Highway", status: "active", expiryDate: "2026-12-31", country: "UG" },
  { id: "tl-ug-002", licenseName: "PSV Taxi License", vehicleReg: "UBA 456B", ownerName: "James Ochieng", route: "Kampala – Entebbe", status: "active", expiryDate: "2026-06-30", country: "UG" },
  { id: "tl-ug-003", licenseName: "Boda Boda License", vehicleReg: "UFG 789C", ownerName: "Samuel Kato", route: "Nakasero Zone", status: "active", expiryDate: "2026-09-15", country: "UG" },
  { id: "tl-ug-004", licenseName: "PSV Minibus License", vehicleReg: "UBB 012D", ownerName: "City Link Transport", route: "Kampala – Mukono", status: "expired", expiryDate: "2025-12-31", country: "UG" },
  // Kenya
  { id: "tl-ke-001", licenseName: "PSV Matatu License", vehicleReg: "KCA 123A", ownerName: "Nairobi Express Sacco", route: "Nairobi CBD – Westlands", status: "active", expiryDate: "2026-12-31", country: "KE" },
  { id: "tl-ke-002", licenseName: "PSV Bus License", vehicleReg: "KDB 456B", ownerName: "Peter Otieno", route: "Nairobi – Thika", status: "active", expiryDate: "2026-07-15", country: "KE" },
  { id: "tl-ke-003", licenseName: "PSV Taxi License", vehicleReg: "KBZ 789C", ownerName: "City Cabs Ltd", route: "Nairobi Metro", status: "active", expiryDate: "2026-10-30", country: "KE" },
  { id: "tl-ke-004", licenseName: "TukTuk License", vehicleReg: "KTUK 012", ownerName: "Mohammed Hassan", route: "Mombasa Old Town", status: "suspended", expiryDate: "2026-04-01", country: "KE" },
  { id: "tl-ke-005", licenseName: "PSV Matatu License", vehicleReg: "KAB 567F", ownerName: "Kisumu Travelers Sacco", route: "Kisumu – Kakamega", status: "active", expiryDate: "2026-11-30", country: "KE" },
  // Ghana
  { id: "tl-gh-001", licenseName: "Commercial Bus License", vehicleReg: "GR 1234-20", ownerName: "STC Intercity", route: "Accra – Kumasi", status: "active", expiryDate: "2026-12-31", country: "GH" },
  { id: "tl-gh-002", licenseName: "Trotro License", vehicleReg: "GT 5678-21", ownerName: "Emmanuel Tetteh", route: "Accra Circle – Madina", status: "active", expiryDate: "2026-08-31", country: "GH" },
  { id: "tl-gh-003", licenseName: "Taxi License", vehicleReg: "GW 9012-22", ownerName: "Yaw Agyapong", route: "Kumasi Metro", status: "active", expiryDate: "2026-06-15", country: "GH" },
  { id: "tl-gh-004", licenseName: "Trotro License", vehicleReg: "GN 3456-19", ownerName: "Northern Express Ltd", route: "Tamale – Bolgatanga", status: "expired", expiryDate: "2025-11-30", country: "GH" },
  { id: "tl-gh-005", licenseName: "Commercial Bus License", vehicleReg: "GC 7890-20", ownerName: "Cape Riders Transport", route: "Cape Coast – Takoradi", status: "active", expiryDate: "2026-10-31", country: "GH" },
]

// ── Parking Zones (unchanged) ───────────────────────────────────────

const parkingZones: ParkingZone[] = [
  { id: "pz-ug-001", name: "Kampala CBD Zone A", code: "KLA-A", rate: 5000, currency: "UGX", capacity: 200, occupied: 156, country: "UG", coordinates: [[0.3155, 32.5780], [0.3155, 32.5850], [0.3110, 32.5850], [0.3110, 32.5780]] },
  { id: "pz-ug-002", name: "Nakasero Hill Zone", code: "KLA-B", rate: 3000, currency: "UGX", capacity: 150, occupied: 89, country: "UG", coordinates: [[0.3200, 32.5790], [0.3200, 32.5840], [0.3160, 32.5840], [0.3160, 32.5790]] },
  { id: "pz-ug-003", name: "Kololo Parking Area", code: "KLA-C", rate: 4000, currency: "UGX", capacity: 100, occupied: 72, country: "UG", coordinates: [[0.3280, 32.5880], [0.3280, 32.5940], [0.3240, 32.5940], [0.3240, 32.5880]] },
  { id: "pz-ug-004", name: "Industrial Area Zone", code: "KLA-D", rate: 2000, currency: "UGX", capacity: 300, occupied: 180, country: "UG", coordinates: [[0.3050, 32.5900], [0.3050, 32.5970], [0.3000, 32.5970], [0.3000, 32.5900]] },
  { id: "pz-ke-001", name: "Nairobi CBD Zone 1", code: "NBI-1", rate: 300, currency: "KES", capacity: 500, occupied: 420, country: "KE" },
  { id: "pz-ke-002", name: "Westlands Parking", code: "NBI-2", rate: 200, currency: "KES", capacity: 200, occupied: 145, country: "KE" },
  { id: "pz-ke-003", name: "Kilimani Zone", code: "NBI-3", rate: 250, currency: "KES", capacity: 150, occupied: 98, country: "KE" },
  { id: "pz-ke-004", name: "Mombasa Old Town", code: "MSA-1", rate: 150, currency: "KES", capacity: 100, occupied: 67, country: "KE" },
  { id: "pz-gh-001", name: "Accra Central Zone", code: "ACC-1", rate: 10, currency: "GHS", capacity: 300, occupied: 234, country: "GH" },
  { id: "pz-gh-002", name: "Osu Oxford Street", code: "ACC-2", rate: 8, currency: "GHS", capacity: 120, occupied: 95, country: "GH" },
  { id: "pz-gh-003", name: "Kumasi Central Market", code: "KUM-1", rate: 5, currency: "GHS", capacity: 250, occupied: 180, country: "GH" },
  { id: "pz-gh-004", name: "Tema Harbour Area", code: "TEM-1", rate: 12, currency: "GHS", capacity: 400, occupied: 310, country: "GH" },
]

// ── Accessors ───────────────────────────────────────────────────────

export function getTransportLicenseTypes(country?: CountryCode): TransportLicenseType[] {
  return country ? transportLicenseTypes.filter((t) => t.country === country) : transportLicenseTypes
}

export function getTransportLicenseTypeById(id: string): TransportLicenseType | undefined {
  return transportLicenseTypes.find((t) => t.id === id)
}

export function getTransportRoutes(country?: CountryCode): TransportRoute[] {
  return country ? transportRoutes.filter((r) => r.country === country) : transportRoutes
}

export function getTransportRouteById(id: string): TransportRoute | undefined {
  return transportRoutes.find((r) => r.id === id)
}

export function getTransportLicenses(country?: CountryCode): TransportLicense[] {
  return country ? transportLicenses.filter((t) => t.country === country) : transportLicenses
}

export function getTransportLicenseById(id: string): TransportLicense | undefined {
  return transportLicenses.find((t) => t.id === id)
}

export function getParkingZones(country?: CountryCode): ParkingZone[] {
  return country ? parkingZones.filter((z) => z.country === country) : parkingZones
}

export function getParkingZoneById(id: string): ParkingZone | undefined {
  return parkingZones.find((z) => z.id === id)
}
