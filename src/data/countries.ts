import { COUNTRIES, type CountryCode, type CountryConfig } from "@/lib/constants"

export interface CountryDisplayConfig extends CountryConfig {
  hierarchyLabels: {
    level0: string
    level1: string
    level2: string
    level3: string
  }
  capitalCity: string
  timezone: string
  dateFormat: string
  phonePrefix: string
}

export const COUNTRY_CONFIGS: Record<CountryCode, CountryDisplayConfig> = {
  MZ: {
    ...COUNTRIES.MZ,
    hierarchyLabels: {
      level0: "Província",
      level1: "Distrito",
      level2: "Posto Administrativo",
      level3: "Localidade",
    },
    capitalCity: "Maputo",
    timezone: "Africa/Maputo",
    dateFormat: "dd/MM/yyyy",
    phonePrefix: "+258",
  },
}

export function getCountryConfig(country: CountryCode): CountryDisplayConfig {
  return COUNTRY_CONFIGS[country]
}

export function getCurrencyForCountry(country: CountryCode): string {
  return COUNTRIES[country].currency
}

export function getCurrencySymbolForCountry(country: CountryCode): string {
  return COUNTRIES[country].currencySymbol
}
