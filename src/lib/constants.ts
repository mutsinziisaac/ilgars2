export const APP_NAME = "ILGARS"
export const APP_FULL_NAME = "Integrated Local Government Administration and Revenue Mobilisation Solution"
export const APP_TAGLINE = "Digital Government Services at Your Fingertips"

export type CountryCode = "UG" | "KE" | "GH"

export interface CountryConfig {
  code: CountryCode
  name: string
  currency: string
  currencySymbol: string
  flag: string
  adminUnitLabels: string[]
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  UG: {
    code: "UG",
    name: "Uganda",
    currency: "UGX",
    currencySymbol: "USh",
    flag: "🇺🇬",
    adminUnitLabels: ["District", "Division", "Parish", "Village"],
  },
  KE: {
    code: "KE",
    name: "Kenya",
    currency: "KES",
    currencySymbol: "KSh",
    flag: "🇰🇪",
    adminUnitLabels: ["County", "Sub-County", "Ward", "Village"],
  },
  GH: {
    code: "GH",
    name: "Ghana",
    currency: "GHS",
    currencySymbol: "GH₵",
    flag: "🇬🇭",
    adminUnitLabels: ["Region", "District", "Town", "Zone"],
  },
}

export const DEFAULT_COUNTRY: CountryCode = "UG"

export const ROLES = ["admin", "citizen", "guest"] as const
export type Role = (typeof ROLES)[number]
