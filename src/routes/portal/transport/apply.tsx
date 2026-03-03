import { createFileRoute, Link } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Stepper } from "@/components/shared/stepper"
import { FileUpload } from "@/components/shared/file-upload"
import { PaymentForm, type PaymentResult } from "@/components/shared/payment-form"
import { LicenseCertificate } from "@/components/shared/license-certificate"
import { TransportSticker } from "@/components/shared/transport-sticker"
import { TransportRouteMap } from "@/components/shared/transport-route-map"
import { getTransportLicenseTypes, getTransportRoutes } from "@/data/transport"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import { CheckCircleIcon, ClockIcon, MapPinIcon } from "lucide-react"

export const Route = createFileRoute("/portal/transport/apply")({
  component: TransportApply,
  validateSearch: (search: Record<string, unknown>) => ({
    typeId: (search.typeId as string) ?? "",
  }),
})

const steps = [
  { label: "License Type" },
  { label: "Route" },
  { label: "Vehicle" },
  { label: "Owner" },
  { label: "Documents" },
  { label: "Review" },
  { label: "Payment" },
]

const STEPPER_COLORS = { border: "border-portal-primary", bg: "bg-portal-primary", text: "text-portal-primary", line: "bg-portal-primary" }
const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

function TransportApply() {
  const { typeId } = Route.useSearch()
  const { country, user } = useAuth()
  const types = getTransportLicenseTypes(country)
  const routes = getTransportRoutes(country)

  const [step, setStep] = useState(typeId ? 1 : 0)
  const [selectedType, setSelectedType] = useState(typeId)
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null)
  const [form, setForm] = useState({ vehicleReg: "", make: "", year: "", seats: "", name: user?.name ?? "", nationalId: "", phone: "", email: user?.email ?? "" })
  const [payment, setPayment] = useState<PaymentResult | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const selectedLicense = types.find((t) => t.id === selectedType)
  const selectedRoute = routes.find((r) => r.id === selectedRouteId)
  const fee = selectedLicense?.fixedFee ?? 0
  const isPsv = selectedLicense?.category === "psv"

  const refNumber = useMemo(() => `TL-${country}-${Date.now().toString(36).toUpperCase()}`, [country])
  const licenseNumber = useMemo(() => `${selectedLicense?.code ?? "TL"}-${country}-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000)}`, [country, selectedLicense?.code])

  // ── Confirmation screen ───────────────────────────────────────────
  if (submitted) {
    const isPaylater = payment?.method === "pay_later"
    const now = new Date()
    const issueDate = now.toISOString()
    const expiryDate = new Date(now.getTime() + 365 * 86400000).toISOString()

    if (isPaylater) {
      return (
        <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/20">
            <ClockIcon className="size-8 text-amber-600" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Application Pending Payment</h1>
          <p className="text-muted-foreground">
            Your application is held until {new Date(payment.payLaterExpiry!).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}. Please complete payment before then.
          </p>
          <Card className="border-portal-primary/20 shadow-sm">
            <CardContent className="p-5 space-y-3 text-sm">
              <Row label="Reference" value={refNumber} />
              <Row label="License Type" value={selectedLicense?.name ?? ""} />
              <Row label="Amount Due" value={formatCurrencyFull(fee, country)} />
              <Row label="Route" value={selectedRoute?.name ?? "—"} />
            </CardContent>
          </Card>
          <div className="flex gap-3 justify-center">
            <Button className={BTN} asChild><Link to="/portal/transport">Browse More</Link></Button>
            <Button variant="outline" asChild><Link to="/portal">Back to Services</Link></Button>
          </div>
        </div>
      )
    }

    return (
      <div className="mx-auto max-w-xl px-4 py-12 space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-portal-primary/10">
            <CheckCircleIcon className="size-6 text-portal-primary" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">{isPsv ? "PSV Sticker Issued" : "License Issued Successfully"}</h1>
          <p className="text-muted-foreground text-sm">Your payment has been confirmed and your {isPsv ? "sticker" : "license"} is ready.</p>
        </div>

        {isPsv ? (
          <TransportSticker licenseNumber={licenseNumber} vehicleReg={form.vehicleReg || "—"} expiryDate={expiryDate} />
        ) : (
          <LicenseCertificate
            licenseNumber={licenseNumber}
            referenceNumber={refNumber}
            licenseName={selectedLicense?.name ?? ""}
            holderName={form.name || "—"}
            nationalId={form.nationalId || "—"}
            issueDate={issueDate}
            expiryDate={expiryDate}
            amount={fee}
            country={country}
            frequency="annual"
          />
        )}

        <div className="flex gap-3 justify-center pt-2">
          <Button className={BTN} asChild><Link to="/portal/transport">Browse More</Link></Button>
          <Button variant="outline" asChild><Link to="/portal">Back to Services</Link></Button>
        </div>
      </div>
    )
  }

  // ── Multi-step form ───────────────────────────────────────────────
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8">
      <h1 className="text-2xl font-bold tracking-tight">
        Apply for {selectedLicense ? selectedLicense.name : "Transport License"}
      </h1>
      <Stepper steps={steps} currentStep={step} activeClassName={STEPPER_COLORS} />

      <Card className="border-border/60 shadow-sm">
        <CardContent className="pt-6">
          {/* Step 0: License Type */}
          {step === 0 && (
            <div className="space-y-4">
              <Label>Select License Type</Label>
              <div className="grid gap-3">
                {types.map((t) => (
                  <label
                    key={t.id}
                    className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all duration-200 ${selectedType === t.id ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10" : "hover:bg-muted/50 hover:border-portal-primary/30"}`}
                  >
                    <input type="radio" name="type" checked={selectedType === t.id} onChange={() => setSelectedType(t.id)} className="accent-[var(--portal-primary)]" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.description}</p>
                    </div>
                    <span className="text-sm font-semibold text-portal-primary">{formatCurrencyFull(t.fixedFee, country)}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Route Selection (Map) */}
          {step === 1 && (
            <div className="space-y-4">
              <Label>Select Your Route</Label>
              <p className="text-xs text-muted-foreground">Click a route on the map to select it</p>
              <div className="h-[420px] rounded-xl overflow-hidden border border-border/60">
                <TransportRouteMap
                  routes={routes}
                  selectedRouteId={selectedRouteId}
                  onSelectRoute={(r) => setSelectedRouteId(r.id)}
                />
              </div>
              {selectedRoute && (
                <div className="flex items-center gap-2 rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                  <MapPinIcon className="size-4 text-portal-primary shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{selectedRoute.name}</p>
                    <p className="text-xs text-muted-foreground">{selectedRoute.from} → {selectedRoute.to}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Vehicle Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-1.5"><Label>Vehicle Registration</Label><Input placeholder="e.g. UAX 123A" value={form.vehicleReg} onChange={(e) => setForm((f) => ({ ...f, vehicleReg: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
              <div className="space-y-1.5"><Label>Vehicle Make & Model</Label><Input placeholder="e.g. Toyota HiAce" value={form.make} onChange={(e) => setForm((f) => ({ ...f, make: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
              <div className="space-y-1.5"><Label>Year of Manufacture</Label><Input type="number" placeholder="e.g. 2020" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
              <div className="space-y-1.5"><Label>Seating Capacity</Label><Input type="number" placeholder="e.g. 14" value={form.seats} onChange={(e) => setForm((f) => ({ ...f, seats: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
            </div>
          )}

          {/* Step 3: Owner Info */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-1.5"><Label>Owner Full Name</Label><Input placeholder="Enter full name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
              <div className="space-y-1.5"><Label>National ID</Label><Input placeholder="Enter ID number" value={form.nationalId} onChange={(e) => setForm((f) => ({ ...f, nationalId: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
              <div className="space-y-1.5"><Label>Phone Number</Label><Input placeholder="+256..." value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
              <div className="space-y-1.5"><Label>Email</Label><Input type="email" placeholder="email@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="focus-visible:ring-portal-primary/40" /></div>
            </div>
          )}

          {/* Step 4: Documents */}
          {step === 4 && selectedLicense && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Upload the required documents for your {selectedLicense.name} application</p>
              {selectedLicense.attachments.map((att) => (
                <FileUpload key={att} label={att} accept=".pdf,.jpg,.png" />
              ))}
            </div>
          )}

          {/* Step 5: Review */}
          {step === 5 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Review Your Application</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-portal-primary/[0.03] border border-portal-primary/10 p-4">
                <div><span className="text-muted-foreground text-xs">License Type</span><p className="font-medium">{selectedLicense?.name}</p></div>
                <div><span className="text-muted-foreground text-xs">Route</span><p className="font-medium">{selectedRoute?.name ?? "—"}</p></div>
                <div><span className="text-muted-foreground text-xs">Vehicle</span><p className="font-medium">{form.vehicleReg || "—"}</p></div>
                <div><span className="text-muted-foreground text-xs">Owner</span><p className="font-medium">{form.name || "—"}</p></div>
                <div><span className="text-muted-foreground text-xs">Phone</span><p className="font-medium">{form.phone || "—"}</p></div>
                <div><span className="text-muted-foreground text-xs">Fee</span><p className="font-medium text-portal-primary font-semibold">{formatCurrencyFull(fee, country)}</p></div>
              </div>
            </div>
          )}

          {/* Step 6: Payment */}
          {step === 6 && selectedLicense && (
            <PaymentForm
              amount={fee}
              country={country}
              description={`${selectedLicense.name} — annual fee`}
              accentClassName={BTN}
              onBack={() => setStep(5)}
              onComplete={(result) => { setPayment(result); setSubmitted(true) }}
            />
          )}

          {/* Navigation */}
          {step !== 6 && (
            <div className="flex justify-between pt-6 border-t mt-6">
              <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
              {step < 5 ? (
                <Button className={BTN} onClick={() => setStep(step + 1)} disabled={step === 0 && !selectedType}>Next</Button>
              ) : (
                <Button className={BTN} onClick={() => setStep(6)}>Proceed to Payment</Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}
