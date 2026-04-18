import type { CountryCode } from '@/lib/constants'
import type { TransportLicense, TransportLicenseType, TransportRoute, ParkingZone } from './types'

const transportLicenseTypes: TransportLicenseType[] = [
  {
    id: 'tlt-mz-001',
    code: 'PSV-MCH',
    name: 'Machimbombo',
    description: 'Intercity and long-distance bus services',
    category: 'psv',
    fixedFee: 25000,
    frequency: 'annual',
    icon: 'bus',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'Fitness Certificate', 'Driver License'],
    country: 'MZ',
  },
  {
    id: 'tlt-mz-002',
    code: 'PSV-CHP',
    name: 'Chapa',
    description: 'Minibus shared public transport',
    category: 'psv',
    fixedFee: 15000,
    frequency: 'annual',
    icon: 'bus',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'Fitness Certificate', 'Driver License', 'Route Proposal'],
    country: 'MZ',
  },
  {
    id: 'tlt-mz-003',
    code: 'PSV-TAX',
    name: 'Táxi',
    description: 'Licensed taxi services',
    category: 'psv',
    fixedFee: 10000,
    frequency: 'annual',
    icon: 'car-taxi',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'Fitness Certificate', 'Driver License'],
    country: 'MZ',
  },
  {
    id: 'tlt-mz-004',
    code: 'MOT',
    name: 'Motorizada',
    description: 'Motorcycle taxi licensing',
    category: 'other',
    fixedFee: 5000,
    frequency: 'annual',
    icon: 'bike',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'Driver License', 'National ID'],
    country: 'MZ',
  },
  {
    id: 'tlt-mz-005',
    code: 'GCV',
    name: 'Goods Carrying Vehicle',
    description: 'Commercial goods transport licensed by payload tonnage',
    category: 'other',
    fixedFee: 0,
    tonnageRates: [
      { min: 0, max: 3, fee: 12000 },
      { min: 3.01, max: 7, fee: 22000 },
      { min: 7.01, max: 15, fee: 35000 },
      { min: 15.01, max: null, fee: 50000 },
    ],
    frequency: 'annual',
    icon: 'truck',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'Fitness Certificate', 'Weighbridge Certificate', 'National ID'],
    country: 'MZ',
  },
  {
    id: 'tlt-mz-006',
    code: 'RTF',
    name: 'Road Toll Fees',
    description: 'Annual road toll authorization and payment compliance for commercial operators',
    category: 'other',
    fixedFee: 8000,
    frequency: 'annual',
    icon: 'truck',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'National ID', 'Previous Toll Clearance'],
    country: 'MZ',
  },
  {
    id: 'tlt-mz-007',
    code: 'RUC',
    name: 'Road User Charge',
    description: 'Road user levy for vehicles operating on municipal and intercity routes',
    category: 'other',
    fixedFee: 12000,
    frequency: 'annual',
    icon: 'truck',
    attachments: ['Vehicle Logbook', 'Insurance Certificate', 'Fitness Certificate', 'National ID'],
    country: 'MZ',
  },
]

const transportRoutes: TransportRoute[] = [
  {
    id: 'tr-mz-001',
    name: 'Maputo – Matola',
    from: 'Maputo',
    to: 'Matola',
    coordinates: [[-25.9688, 32.5739], [-25.9686, 32.5538], [-25.9589, 32.5205], [-25.9449, 32.4897], [-25.9316, 32.4637]],
    country: 'MZ',
  },
  {
    id: 'tr-mz-002',
    name: 'Maputo – Xai-Xai (EN1)',
    from: 'Maputo',
    to: 'Xai-Xai',
    coordinates: [[-25.9688, 32.5739], [-25.9080, 32.6310], [-25.7500, 32.8120], [-25.5140, 33.0720], [-25.2520, 33.3370], [-25.0514, 33.6456]],
    country: 'MZ',
  },
  {
    id: 'tr-mz-003',
    name: 'Beira – Chimoio (EN6)',
    from: 'Beira',
    to: 'Chimoio',
    coordinates: [[-19.8359, 34.8506], [-19.7700, 34.6790], [-19.6400, 34.3460], [-19.4620, 33.9940], [-19.2780, 33.6900], [-19.1140, 33.4660]],
    country: 'MZ',
  },
  {
    id: 'tr-mz-004',
    name: 'Nampula – Nacala (EN8)',
    from: 'Nampula',
    to: 'Nacala',
    coordinates: [[-15.1148, 39.2772], [-15.0700, 39.4910], [-15.0130, 39.7680], [-14.8420, 40.1580], [-14.5428, 40.6728]],
    country: 'MZ',
  },
]

const transportLicenses: TransportLicense[] = [
  {
    id: 'tl-mz-001',
    licenseName: 'Machimbombo License',
    vehicleReg: 'M-40-12-AB',
    ownerName: 'Transportes Maputo Lda',
    route: 'Maputo – Xai-Xai (EN1)',
    status: 'active',
    expiryDate: '2026-12-31',
    country: 'MZ',
  },
  {
    id: 'tl-mz-002',
    licenseName: 'Chapa License',
    vehicleReg: 'M-41-34-CD',
    ownerName: 'Carlos Mondlane',
    route: 'Maputo – Matola',
    status: 'active',
    expiryDate: '2026-06-30',
    country: 'MZ',
  },
  {
    id: 'tl-mz-003',
    licenseName: 'Motorizada License',
    vehicleReg: 'M-42-56-EF',
    ownerName: 'António Sitoe',
    route: 'KaMpfumo Zone',
    status: 'active',
    expiryDate: '2026-09-15',
    country: 'MZ',
  },
  {
    id: 'tl-mz-004',
    licenseName: 'Chapa License',
    vehicleReg: 'M-43-78-GH',
    ownerName: 'Chapas Beira Lda',
    route: 'Beira – Chimoio (EN6)',
    status: 'expired',
    expiryDate: '2025-12-31',
    country: 'MZ',
  },
  {
    id: 'tl-mz-005',
    licenseName: 'Táxi License',
    vehicleReg: 'M-44-90-IJ',
    ownerName: 'João Mabjaia',
    route: 'Maputo Metro',
    status: 'active',
    expiryDate: '2026-10-30',
    country: 'MZ',
  },
]

const parkingZones: ParkingZone[] = [
  {
    id: 'pz-mz-001',
    name: 'Baixa Zone A',
    code: 'BXA',
    rate: 50,
    currency: 'MZN',
    capacity: 200,
    occupied: 145,
    country: 'MZ',
    coordinates: [[-25.9678, 32.5714], [-25.9677, 32.5762], [-25.9712, 32.5761], [-25.9713, 32.5715]],
  },
  {
    id: 'pz-mz-002',
    name: 'Polana Zone',
    code: 'POL',
    rate: 75,
    currency: 'MZN',
    capacity: 120,
    occupied: 89,
    country: 'MZ',
    coordinates: [[-25.9619, 32.5878], [-25.9618, 32.5924], [-25.9655, 32.5925], [-25.9657, 32.5879]],
  },
  {
    id: 'pz-mz-003',
    name: 'KaMpfumo Central',
    code: 'KPF',
    rate: 60,
    currency: 'MZN',
    capacity: 150,
    occupied: 112,
    country: 'MZ',
    coordinates: [[-25.9588, 32.5683], [-25.9587, 32.5728], [-25.9621, 32.5729], [-25.9622, 32.5684]],
  },
  {
    id: 'pz-mz-004',
    name: 'Matola Industrial Zone',
    code: 'MTI',
    rate: 30,
    currency: 'MZN',
    capacity: 300,
    occupied: 178,
    country: 'MZ',
    coordinates: [[-25.9338, 32.4599], [-25.9337, 32.4655], [-25.9377, 32.4656], [-25.9378, 32.4600]],
  },
]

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
  return country ? transportLicenses.filter((l) => l.country === country) : transportLicenses
}

export function getTransportLicenseById(id: string): TransportLicense | undefined {
  return transportLicenses.find((l) => l.id === id)
}

export function getParkingZones(country?: CountryCode): ParkingZone[] {
  return country ? parkingZones.filter((z) => z.country === country) : parkingZones
}

export function getParkingZoneById(id: string): ParkingZone | undefined {
  return parkingZones.find((z) => z.id === id)
}
