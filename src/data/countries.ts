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
  UG: {
    ...COUNTRIES.UG,
    hierarchyLabels: {
      level0: "District",
      level1: "Division / Municipality",
      level2: "Parish / Ward",
      level3: "Village / Cell",
    },
    capitalCity: "Kampala",
    timezone: "Africa/Kampala",
    dateFormat: "dd/MM/yyyy",
    phonePrefix: "+256",
  },
  KE: {
    ...COUNTRIES.KE,
    hierarchyLabels: {
      level0: "County",
      level1: "Sub-County",
      level2: "Ward",
      level3: "Village / Estate",
    },
    capitalCity: "Nairobi",
    timezone: "Africa/Nairobi",
    dateFormat: "dd/MM/yyyy",
    phonePrefix: "+254",
  },
  GH: {
    ...COUNTRIES.GH,
    hierarchyLabels: {
      level0: "Region",
      level1: "Metropolitan / Municipal District",
      level2: "Town / Area Council",
      level3: "Electoral Area / Zone",
    },
    capitalCity: "Accra",
    timezone: "Africa/Accra",
    dateFormat: "dd/MM/yyyy",
    phonePrefix: "+233",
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
