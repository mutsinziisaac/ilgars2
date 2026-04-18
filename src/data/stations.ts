import type { CountryCode } from '@/lib/constants';
import type { RevenueStation } from './types';

const stations: RevenueStation[] = [
  {
    id: 'st-mz-001',
    code: 'MPT-HQ',
    name: 'Conselho Municipal de Maputo',
    country: 'MZ',
    adminUnitIds: ['mz-p-001'],
    staffIds: ['staff-mz-001', 'staff-mz-002'],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-002',
    code: 'MAT-HQ',
    name: 'Centro de Receitas de Matola',
    country: 'MZ',
    adminUnitIds: ['mz-d-006'],
    staffIds: ['staff-mz-004'],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-003',
    code: 'MPT-KPF',
    name: 'Posto de Receitas de KaMpfumo',
    country: 'MZ',
    adminUnitIds: ['mz-d-001', 'mz-pa-001'],
    staffIds: ['staff-mz-003'],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-004',
    code: 'BEI-HQ',
    name: 'Conselho Municipal de Beira',
    country: 'MZ',
    adminUnitIds: ['mz-d-013'],
    staffIds: ['staff-mz-005'],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-005',
    code: 'NAM-HQ',
    name: 'Conselho Municipal de Nampula',
    country: 'MZ',
    adminUnitIds: ['mz-d-016'],
    staffIds: ['staff-mz-006'],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-006',
    code: 'XAI-HQ',
    name: 'Centro de Receitas de Xai-Xai',
    country: 'MZ',
    adminUnitIds: ['mz-d-010'],
    staffIds: ['staff-mz-007'],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-007',
    code: 'NAC-HQ',
    name: 'Posto de Receitas de Nacala',
    country: 'MZ',
    adminUnitIds: ['mz-d-017'],
    staffIds: [],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-008',
    code: 'DON-HQ',
    name: 'Centro de Receitas de Dondo',
    country: 'MZ',
    adminUnitIds: ['mz-d-014'],
    staffIds: [],
    effectiveDate: '2020-01-01',
  },
  {
    id: 'st-mz-009',
    code: 'MPT-KMX',
    name: 'Posto de Receitas de KaMaxaqueni',
    country: 'MZ',
    adminUnitIds: ['mz-d-002'],
    staffIds: [],
    effectiveDate: '2020-01-01',
  },
];

export function getStations(country: CountryCode): RevenueStation[] {
  return stations.filter((s) => s.country === country);
}

export function getStationById(id: string): RevenueStation | undefined {
  return stations.find((s) => s.id === id);
}

export function getAllStations(): RevenueStation[] {
  return stations;
}
