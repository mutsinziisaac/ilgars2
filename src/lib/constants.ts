export const APP_NAME = "ILGARS"
export const APP_FULL_NAME = "Integrated Local Government Administration and Revenue Mobilisation Solution"
export const APP_TAGLINE = "Digital Government Services at Your Fingertips"

export type CountryCode = "MZ"

export interface CountryConfig {
  code: CountryCode
  name: string
  currency: string
  currencySymbol: string
  flag: string
  adminUnitLabels: string[]
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  MZ: {
    code: "MZ",
    name: "Mozambique",
    currency: "MZN",
    currencySymbol: "MT",
    flag: "🇲🇿",
    adminUnitLabels: ["Província", "Distrito", "Posto Administrativo", "Localidade"],
  },
}

export const DEFAULT_COUNTRY: CountryCode = "MZ"

export const ROLES = ["admin", "citizen", "guest"] as const
export type Role = (typeof ROLES)[number]
