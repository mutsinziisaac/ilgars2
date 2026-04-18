import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { getPropertyByTitle } from "@/data/properties"
import { formatCurrencyFull } from "@/lib/format"
import { PaymentForm } from "@/components/shared/payment-form"
import { BackButton } from "@/components/shared/back-button"
import { SearchIcon, CheckCircleIcon, MapPinIcon } from "lucide-react"
import { Link } from "@tanstack/react-router"
import type { Property } from "@/data/types"

const KENTE = "repeating-linear-gradient(90deg, oklch(0.55 0.20 145) 0px, oklch(0.55 0.20 145) 8px, oklch(0.55 0.22 30) 8px, oklch(0.55 0.22 30) 16px, oklch(0.72 0.16 85) 16px, oklch(0.72 0.16 85) 24px, transparent 24px, transparent 28px)"

interface PropertyPaymentPageProps {
  title: string
  subtitle: string
  feeLabel: string
  feeField: "rentAmount" | "groundRent" | "garbageFee"
  backHref: string
}

export function PropertyPaymentPage({ title, subtitle, feeLabel, feeField, backHref }: PropertyPaymentPageProps) {
  const { country } = useAuth()
  const [titleNumber, setTitleNumber] = useState("")
  const [property, setProperty] = useState<Property | null>(null)
  const [searched, setSearched] = useState(false)
  const [paying, setPaying] = useState(false)
  const [paid, setPaid] = useState(false)

  const handleSearch = () => {
    setSearched(true)
    setProperty(getPropertyByTitle(titleNumber) ?? null)
  }

  if (paid) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-portal-primary/10">
          <CheckCircleIcon className="size-10 text-portal-primary" />
        </div>
        <h1 className="text-2xl font-bold">{title} Payment Submitted!</h1>
        <p className="text-muted-foreground">Property: <span className="font-mono font-bold">{property?.titleNumber}</span></p>
        <Button className="bg-portal-primary text-white hover:bg-portal-primary-hover" asChild>
          <Link to={backHref}>Back to Property</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <BackButton />
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-muted-foreground text-sm">{subtitle}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative group">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground transition-colors group-focus-within:text-portal-primary" />
        <input
          type="text"
          value={titleNumber}
          onChange={(e) => setTitleNumber(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Enter title number, e.g. MPT-001-2019"
          className="w-full rounded-2xl border border-border bg-card py-3 pl-12 pr-24 text-sm shadow-sm transition-all duration-300 placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-portal-primary/30 focus:border-portal-primary/50 focus:shadow-lg focus:shadow-portal-primary/5"
        />
        <Button onClick={handleSearch} size="sm" className="absolute right-2 top-1/2 -translate-y-1/2 bg-portal-primary text-white hover:bg-portal-primary-hover rounded-xl">
          Search
        </Button>
      </div>

      {searched && !property && <p className="text-center text-muted-foreground text-sm py-4">No property found</p>}

      {property && !paying && (
        <Card className="relative overflow-hidden border-portal-primary/10 bg-portal-primary/[0.03]">
          <div className="absolute bottom-0 left-0 right-0 h-1.5 opacity-60" style={{ background: KENTE }} />
          <CardContent className="p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold font-mono text-lg">{property.titleNumber}</p>
                <p className="text-muted-foreground text-xs flex items-center gap-1 mt-1"><MapPinIcon className="size-3" />{property.address}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{feeLabel}</p>
                <p className="text-2xl font-bold tracking-tight text-portal-primary">{formatCurrencyFull(property[feeField], country)}</p>
              </div>
            </div>
            <Button className="w-full bg-portal-primary text-white hover:bg-portal-primary-hover" onClick={() => setPaying(true)}>
              Pay {feeLabel}
            </Button>
          </CardContent>
        </Card>
      )}

      {property && paying && (
        <Card>
          <CardContent className="pt-6">
            <PaymentForm amount={property[feeField]} country={country} description={feeLabel} onBack={() => setPaying(false)} onComplete={() => setPaid(true)} />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
