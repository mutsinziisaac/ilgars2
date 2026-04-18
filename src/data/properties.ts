import type { CountryCode } from "@/lib/constants"
import type { Property } from "./types"

const properties: Property[] = [
  { id: "prop-mz-001", titleNumber: "MPT-001-2019", ownerName: "Carlos Mondlane", address: "Av. Julius Nyerere 450, Polana, Maputo", type: "commercial", valuation: 85000000, rentAmount: 420000, groundRent: 120000, garbageFee: 15000, status: "active", country: "MZ", lat: -25.9589, lng: 32.5953 },
  { id: "prop-mz-002", titleNumber: "MPT-002-2020", ownerName: "Maria Tembe", address: "Rua da Resistência 78, Sommerschield, Maputo", type: "residential", valuation: 45000000, rentAmount: 250000, groundRent: 80000, garbageFee: 8000, status: "active", country: "MZ", lat: -25.9527, lng: 32.5898 },
  { id: "prop-mz-003", titleNumber: "MPT-003-2018", ownerName: "António Sitoe", address: "Zona Industrial, Matola", type: "industrial", valuation: 120000000, rentAmount: 600000, groundRent: 200000, garbageFee: 30000, status: "active", country: "MZ", lat: -25.9316, lng: 32.4637 },
  { id: "prop-mz-004", titleNumber: "MAT-001-2021", ownerName: "Rosa Cossa", address: "Bairro de Fomento, Matola", type: "residential", valuation: 18000000, rentAmount: 120000, groundRent: 40000, garbageFee: 5000, status: "active", country: "MZ", lat: -25.9494, lng: 32.4568 },
  { id: "prop-mz-005", titleNumber: "MPT-004-2019", ownerName: "João Mabjaia", address: "Av. 25 de Setembro, Baixa, Maputo", type: "commercial", valuation: 62000000, rentAmount: 350000, groundRent: 95000, garbageFee: 12000, status: "under_review", country: "MZ", lat: -25.9688, lng: 32.5739 },
  { id: "prop-mz-006", titleNumber: "BEI-001-2020", ownerName: "Graça Simbine", address: "Rua Major Serpa Pinto, Beira", type: "mixed_use", valuation: 32000000, rentAmount: 180000, groundRent: 60000, garbageFee: 7000, status: "active", country: "MZ", lat: -19.8359, lng: 34.8506 },
  { id: "prop-mz-007", titleNumber: "NAM-001-2017", ownerName: "Pedro Chissano", address: "Av. Eduardo Mondlane, Nampula", type: "commercial", valuation: 48000000, rentAmount: 280000, groundRent: 75000, garbageFee: 10000, status: "active", country: "MZ", lat: -15.1148, lng: 39.2772 },
  { id: "prop-mz-008", titleNumber: "MPT-005-2022", ownerName: "Maputo Investimentos Lda", address: "Av. Mao Tsé Tung, Maputo", type: "commercial", valuation: 95000000, rentAmount: 520000, groundRent: 150000, garbageFee: 20000, status: "active", country: "MZ", lat: -25.9496, lng: 32.5871 },
  { id: "prop-mz-009", titleNumber: "MPT-006-2021", ownerName: "Luísa Diogo", address: "Bairro do Jardim, Maputo", type: "residential", valuation: 38000000, rentAmount: 210000, groundRent: 70000, garbageFee: 8000, status: "active", country: "MZ", lat: -25.9442, lng: 32.5796 },
  { id: "prop-mz-010", titleNumber: "XAI-001-2019", ownerName: "Xai-Xai Empreendimentos Lda", address: "Av. Samora Machel, Xai-Xai", type: "commercial", valuation: 25000000, rentAmount: 140000, groundRent: 45000, garbageFee: 6000, status: "active", country: "MZ", lat: -25.0514, lng: 33.6456 },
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
