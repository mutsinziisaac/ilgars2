import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { getPropertyByTitle } from "@/data/properties"
import { formatCurrencyFull } from "@/lib/format"
import { PaymentForm } from "@/components/shared/payment-form"
import { SearchIcon, CheckCircleIcon, ArrowLeftIcon } from "lucide-react"
import { Link } from "@tanstack/react-router"
import type { Property } from "@/data/types"

export const Route = createFileRoute("/portal/property/garbage")({ component: GarbageFees })

function GarbageFees() {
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
      <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
          <CheckCircleIcon className="size-8 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold">Garbage Fee Payment Submitted!</h1>
        <p className="text-muted-foreground">Property: <span className="font-mono font-bold">{property?.titleNumber}</span></p>
        <Button asChild><Link to="/portal/property">Back to Property</Link></Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" asChild><Link to="/portal/property"><ArrowLeftIcon className="size-4" /></Link></Button>
        <div>
          <h1 className="text-2xl font-bold">Pay Garbage Fees</h1>
          <p className="text-muted-foreground text-sm">Pay waste collection fees for your property — no login required</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
          <div>
            <Label>Title Number</Label>
            <div className="flex gap-2 mt-1">
              <Input value={titleNumber} onChange={(e) => setTitleNumber(e.target.value)} placeholder="e.g. KLA-001-2019" onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
              <Button onClick={handleSearch}><SearchIcon className="size-4" /></Button>
            </div>
          </div>
          {searched && !property && <p className="text-center text-muted-foreground text-sm py-2">No property found</p>}
          {property && !paying && (
            <div className="rounded-lg border p-4 space-y-3">
              <div className="flex justify-between">
                <div>
                  <p className="font-bold font-mono">{property.titleNumber}</p>
                  <p className="text-muted-foreground text-xs">{property.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Monthly Garbage Fee</p>
                  <p className="text-lg font-bold">{formatCurrencyFull(property.garbageFee, country)}</p>
                </div>
              </div>
              <Button className="w-full" onClick={() => setPaying(true)}>Pay Garbage Fee</Button>
            </div>
          )}
          {property && paying && (
            <PaymentForm amount={property.garbageFee} country={country} description="Monthly Garbage Fee" onBack={() => setPaying(false)} onComplete={() => setPaid(true)} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
