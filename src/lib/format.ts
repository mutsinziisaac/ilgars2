import { format } from "date-fns"
import { COUNTRIES, type CountryCode } from "./constants"

export function formatCurrency(amount: number, country: CountryCode): string {
  const config = COUNTRIES[country]
  if (amount >= 1_000_000_000) {
    return `${config.currencySymbol} ${(amount / 1_000_000_000).toFixed(1)}B`
  }
  if (amount >= 1_000_000) {
    return `${config.currencySymbol} ${(amount / 1_000_000).toFixed(1)}M`
  }
  if (amount >= 1_000) {
    return `${config.currencySymbol} ${(amount / 1_000).toFixed(1)}K`
  }
  return `${config.currencySymbol} ${amount.toLocaleString()}`
}

export function formatCurrencyFull(amount: number, country: CountryCode): string {
  const config = COUNTRIES[country]
  return `${config.currencySymbol} ${amount.toLocaleString()}`
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), "dd MMM yyyy")
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), "dd MMM yyyy, HH:mm")
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toLocaleString()
}
