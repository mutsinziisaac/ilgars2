import type { CountryCode } from "@/lib/constants"
import type { Property } from "./types"

const properties: Property[] = [
  // Uganda (UGX values)
  { id: "prop-ug-001", titleNumber: "KLA-001-2019", ownerName: "James Ochieng", address: "Plot 15, Nakasero Hill, Kampala", type: "commercial", valuation: 850000000, rentAmount: 4200000, groundRent: 1200000, garbageFee: 150000, status: "active", country: "UG", lat: 0.3163, lng: 32.5822 },
  { id: "prop-ug-002", titleNumber: "KLA-002-2020", ownerName: "Rose Namuli", address: "Block 7, Kololo, Kampala", type: "residential", valuation: 450000000, rentAmount: 2500000, groundRent: 800000, garbageFee: 80000, status: "active", country: "UG", lat: 0.3295, lng: 32.5950 },
  { id: "prop-ug-003", titleNumber: "KLA-003-2018", ownerName: "Samuel Kato", address: "Plot 23, Industrial Area, Kampala", type: "industrial", valuation: 1200000000, rentAmount: 6000000, groundRent: 2000000, garbageFee: 300000, status: "active", country: "UG", lat: 0.3050, lng: 32.6050 },
  { id: "prop-ug-004", titleNumber: "WAK-001-2021", ownerName: "Diana Atim", address: "Plot 4, Nansana Town, Wakiso", type: "residential", valuation: 180000000, rentAmount: 1200000, groundRent: 400000, garbageFee: 50000, status: "active", country: "UG", lat: 0.3650, lng: 32.5280 },
  { id: "prop-ug-005", titleNumber: "WAK-002-2019", ownerName: "Brian Wasswa", address: "Block 12, Entebbe Road, Wakiso", type: "commercial", valuation: 620000000, rentAmount: 3500000, groundRent: 950000, garbageFee: 120000, status: "under_review", country: "UG", lat: 0.3400, lng: 32.5500 },
  { id: "prop-ug-006", titleNumber: "MUK-001-2020", ownerName: "Grace Achieng", address: "Plot 8, Mukono Town Centre", type: "mixed_use", valuation: 320000000, rentAmount: 1800000, groundRent: 600000, garbageFee: 70000, status: "active", country: "UG", lat: 0.3530, lng: 32.7550 },
  { id: "prop-ug-007", titleNumber: "JIN-001-2017", ownerName: "Peter Ssemakula", address: "Plot 2, Main Street, Jinja", type: "commercial", valuation: 480000000, rentAmount: 2800000, groundRent: 750000, garbageFee: 100000, status: "active", country: "UG", lat: 0.4244, lng: 33.2041 },
  { id: "prop-ug-008", titleNumber: "KLA-004-2022", ownerName: "Acme Investments Ltd", address: "Plot 50, Kira Road, Kampala", type: "commercial", valuation: 950000000, rentAmount: 5200000, groundRent: 1500000, garbageFee: 200000, status: "active", country: "UG", lat: 0.3380, lng: 32.5900 },
  { id: "prop-ug-009", titleNumber: "KLA-005-2021", ownerName: "Faith Namubiru", address: "Plot 31, Bugolobi, Kampala", type: "residential", valuation: 380000000, rentAmount: 2100000, groundRent: 700000, garbageFee: 80000, status: "active", country: "UG", lat: 0.3100, lng: 32.6100 },
  { id: "prop-ug-010", titleNumber: "ENT-001-2019", ownerName: "Lake View Hotels Ltd", address: "Plot 3, Airport Road, Entebbe", type: "commercial", valuation: 1500000000, rentAmount: 8000000, groundRent: 2500000, garbageFee: 350000, status: "active", country: "UG", lat: 0.0512, lng: 32.4637 },
  // Kenya (KES values)
  { id: "prop-ke-001", titleNumber: "NBI-001-2020", ownerName: "Wambui Njoroge", address: "Karen Road, Karen, Nairobi", type: "residential", valuation: 45000000, rentAmount: 250000, groundRent: 80000, garbageFee: 5000, status: "active", country: "KE", lat: -1.3180, lng: 36.7110 },
  { id: "prop-ke-002", titleNumber: "NBI-002-2019", ownerName: "Peter Otieno", address: "Moi Avenue, CBD, Nairobi", type: "commercial", valuation: 120000000, rentAmount: 650000, groundRent: 200000, garbageFee: 15000, status: "active", country: "KE", lat: -1.2864, lng: 36.8172 },
  { id: "prop-ke-003", titleNumber: "NBI-003-2021", ownerName: "Safari Holdings Ltd", address: "Westlands, Nairobi", type: "commercial", valuation: 85000000, rentAmount: 450000, groundRent: 150000, garbageFee: 12000, status: "active", country: "KE", lat: -1.2673, lng: 36.8110 },
  { id: "prop-ke-004", titleNumber: "MSA-001-2020", ownerName: "Lucy Chebet", address: "Nyali Road, Mombasa", type: "residential", valuation: 35000000, rentAmount: 180000, groundRent: 60000, garbageFee: 3000, status: "active", country: "KE", lat: -4.0435, lng: 39.6682 },
  { id: "prop-ke-005", titleNumber: "MSA-002-2018", ownerName: "Mohammed Hassan", address: "Tudor, Mombasa", type: "mixed_use", valuation: 55000000, rentAmount: 320000, groundRent: 100000, garbageFee: 8000, status: "under_review", country: "KE", lat: -4.0500, lng: 39.6700 },
  { id: "prop-ke-006", titleNumber: "KSM-001-2019", ownerName: "Catherine Mwangi", address: "Milimani, Kisumu", type: "commercial", valuation: 28000000, rentAmount: 150000, groundRent: 50000, garbageFee: 4000, status: "active", country: "KE", lat: -0.0917, lng: 34.7680 },
  { id: "prop-ke-007", titleNumber: "NKR-001-2021", ownerName: "Highlands Development Co", address: "Nakuru Town, Nakuru", type: "commercial", valuation: 42000000, rentAmount: 220000, groundRent: 70000, garbageFee: 5000, status: "active", country: "KE", lat: -0.3031, lng: 36.0800 },
  { id: "prop-ke-008", titleNumber: "NBI-004-2022", ownerName: "James Kariuki", address: "Kilimani, Nairobi", type: "residential", valuation: 62000000, rentAmount: 350000, groundRent: 110000, garbageFee: 5000, status: "active", country: "KE", lat: -1.2920, lng: 36.7860 },
  { id: "prop-ke-009", titleNumber: "NBI-005-2020", ownerName: "Eastgate Plaza Ltd", address: "Thika Road, Nairobi", type: "commercial", valuation: 180000000, rentAmount: 950000, groundRent: 300000, garbageFee: 20000, status: "active", country: "KE", lat: -1.2200, lng: 36.8880 },
  { id: "prop-ke-010", titleNumber: "ELD-001-2019", ownerName: "Daniel Kipchoge", address: "Uganda Road, Eldoret", type: "mixed_use", valuation: 22000000, rentAmount: 120000, groundRent: 40000, garbageFee: 3000, status: "active", country: "KE", lat: 0.5143, lng: 35.2698 },
  // Ghana (GHS values)
  { id: "prop-gh-001", titleNumber: "ACC-001-2020", ownerName: "Nana Akua Frimpong", address: "Airport Residential, Accra", type: "residential", valuation: 2800000, rentAmount: 15000, groundRent: 5000, garbageFee: 200, status: "active", country: "GH", lat: 5.6037, lng: -0.1710 },
  { id: "prop-gh-002", titleNumber: "ACC-002-2019", ownerName: "Emmanuel Tetteh", address: "Osu Oxford Street, Accra", type: "commercial", valuation: 5500000, rentAmount: 30000, groundRent: 10000, garbageFee: 500, status: "active", country: "GH", lat: 5.5560, lng: -0.1740 },
  { id: "prop-gh-003", titleNumber: "ACC-003-2021", ownerName: "Gold Coast Properties Ltd", address: "East Legon, Accra", type: "commercial", valuation: 8200000, rentAmount: 45000, groundRent: 15000, garbageFee: 600, status: "active", country: "GH", lat: 5.6350, lng: -0.1530 },
  { id: "prop-gh-004", titleNumber: "KUM-001-2020", ownerName: "Abigail Mensah", address: "Adum, Kumasi", type: "mixed_use", valuation: 3200000, rentAmount: 18000, groundRent: 6000, garbageFee: 250, status: "active", country: "GH", lat: 6.6885, lng: -1.6244 },
  { id: "prop-gh-005", titleNumber: "KUM-002-2018", ownerName: "Yaw Agyapong", address: "Bantama, Kumasi", type: "commercial", valuation: 4100000, rentAmount: 22000, groundRent: 7500, garbageFee: 350, status: "under_review", country: "GH", lat: 6.7000, lng: -1.6400 },
  { id: "prop-gh-006", titleNumber: "TAM-001-2019", ownerName: "Northern Star Enterprises", address: "Central Market Area, Tamale", type: "commercial", valuation: 1800000, rentAmount: 10000, groundRent: 3500, garbageFee: 150, status: "active", country: "GH", lat: 9.4008, lng: -0.8393 },
  { id: "prop-gh-007", titleNumber: "CPC-001-2020", ownerName: "Mercy Adom", address: "Cape Coast Castle Road", type: "residential", valuation: 1200000, rentAmount: 7000, groundRent: 2500, garbageFee: 100, status: "active", country: "GH", lat: 5.1036, lng: -1.2466 },
  { id: "prop-gh-008", titleNumber: "TAK-001-2021", ownerName: "Western Gold Mining Co", address: "Market Circle, Takoradi", type: "industrial", valuation: 6500000, rentAmount: 35000, groundRent: 12000, garbageFee: 800, status: "active", country: "GH", lat: 4.8985, lng: -1.7554 },
  { id: "prop-gh-009", titleNumber: "ACC-004-2022", ownerName: "Kwame Asante", address: "Cantonments, Accra", type: "residential", valuation: 4500000, rentAmount: 25000, groundRent: 8000, garbageFee: 250, status: "active", country: "GH", lat: 5.5750, lng: -0.1800 },
  { id: "prop-gh-010", titleNumber: "ACC-005-2020", ownerName: "Tema Development Corp", address: "Community 1, Tema", type: "commercial", valuation: 7800000, rentAmount: 42000, groundRent: 14000, garbageFee: 700, status: "active", country: "GH", lat: 5.6698, lng: -0.0166 },
]

export function getProperties(country: CountryCode): Property[] {
  return properties.filter((p) => p.country === country)
}

export function getAllProperties(): Property[] {
  return properties
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getPropertyByTitle(titleNumber: string): Property | undefined {
  return properties.find((p) => p.titleNumber.toLowerCase() === titleNumber.toLowerCase())
}
