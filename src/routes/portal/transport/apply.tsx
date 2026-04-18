import { createFileRoute, Link } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Stepper } from "@/components/shared/stepper"
import { BackButton } from "@/components/shared/back-button"
import { FileUpload } from "@/components/shared/file-upload"
import { PaymentForm, type PaymentResult } from "@/components/shared/payment-form"
import { LicenseCertificate } from "@/components/shared/license-certificate"
import { TransportSticker } from "@/components/shared/transport-sticker"
import { TransportRouteMap } from "@/components/shared/transport-route-map"
import { getTransportLicenseTypes, getTransportRoutes } from "@/data/transport"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import {
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  FileTextIcon,
  ClipboardCheckIcon,
  BadgeDollarSignIcon,
  BusIcon,
  UserIcon,
  PhoneIcon,
  CarFrontIcon,
  TruckIcon,
  CarTaxiFrontIcon,
  BikeIcon,
  type LucideIcon,
} from "lucide-react"

export const Route = createFileRoute("/portal/transport/apply")({
  component: TransportApply,
  validateSearch: (search: Record<string, unknown>) => ({
    typeId: (search.typeId as string) ?? "",
  }),
})

const steps = [
  { label: "License Type", description: "Choose your transport license category" },
  { label: "Route", description: "Select the operating route" },
  { label: "Vehicle", description: "Provide vehicle registration details" },
  { label: "Owner", description: "Enter owner and contact information" },
  { label: "Documents", description: "Upload required supporting files" },
  { label: "Review", description: "Confirm route, vehicle, and owner details" },
  { label: "Payment", description: "Complete the license fee payment" },
]

const TRANSPORT_ICONS: Record<string, LucideIcon> = {
  bus: BusIcon,
  "car-taxi": CarTaxiFrontIcon,
  bike: BikeIcon,
  truck: TruckIcon,
}

const STEP_SUBTITLES = [
  "Select the transport license you want to apply for",
  "Choose the route this vehicle will operate on",
  "Provide the vehicle registration and capacity details",
  "Provide owner identity and contact information",
  "Upload the required documents for this application",
  "Review your application details before payment",
  "Choose a payment method and complete your transaction",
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
  const [form, setForm] = useState({
    vehicleReg: "",
    make: "",
    year: "",
    seats: "",
    tons: "",
    name: user?.name ?? "",
    nationalId: "",
    phone: "",
    email: user?.email ?? "",
  })
  const [payment, setPayment] = useState<PaymentResult | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const selectedLicense = types.find((t) => t.id === selectedType)
  const selectedRoute = routes.find((r) => r.id === selectedRouteId)
  const tonsValue = Number(form.tons)
  const tonnageBand = selectedLicense?.tonnageRates?.find((band) => tonsValue >= band.min && (band.max === null || tonsValue <= band.max))
  const fee = tonnageBand?.fee ?? selectedLicense?.fixedFee ?? 0
  const isPsv = selectedLicense?.category === "psv"
  const requiresTonnage = Boolean(selectedLicense?.tonnageRates?.length)

  const refNumber = useMemo(() => `TL-${country}-${Date.now().toString(36).toUpperCase()}`, [country])
  const licenseNumber = useMemo(
    () => `${selectedLicense?.code ?? "TL"}-${country}-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000)}`,
    [country, selectedLicense?.code]
  )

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
            Your application is held until {new Date(payment?.payLaterExpiry!).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}. Please complete payment before then.
          </p>
          <Card className="border-portal-primary/20 shadow-sm">
            <CardContent className="p-5 space-y-3 text-sm">
              <Row label="Reference" value={refNumber} />
              <Row label="License Type" value={selectedLicense?.name ?? ""} />
              <Row label="Amount Due" value={formatCurrencyFull(fee, country)} />
              <Row label="Payment" value="Pay Later" />
              <Row label="Deadline" value={new Date(payment?.payLaterExpiry!).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} />
              <Row label="Route" value={selectedRoute?.name ?? "-"} />
              {requiresTonnage && <Row label="Payload" value={form.tons ? `${form.tons} tons` : "-"} />}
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
          <h1 className="text-xl font-bold tracking-tight">{isPsv ? "Transport Sticker Issued" : "License Issued Successfully"}</h1>
          <p className="text-muted-foreground text-sm">Your payment has been confirmed and your {isPsv ? "sticker" : "license"} is ready.</p>
        </div>

        {isPsv ? (
          <TransportSticker licenseNumber={licenseNumber} vehicleReg={form.vehicleReg || "-"} expiryDate={expiryDate} />
        ) : (
          <LicenseCertificate
            licenseNumber={licenseNumber}
            referenceNumber={refNumber}
            licenseName={selectedLicense?.name ?? ""}
            holderName={form.name || "-"}
            nationalId={form.nationalId || "-"}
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

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex items-center gap-3 mb-8">
          <BackButton />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Apply for {selectedLicense ? selectedLicense.name : "Transport License"}</h1>
            <p className="text-sm text-muted-foreground">Step {step + 1} of {steps.length}</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-56 shrink-0">
            <Card className="h-fit lg:sticky lg:top-10 bg-muted/30 border-transparent">
              <CardContent className="p-4">
                <Stepper steps={steps} currentStep={step} activeClassName={STEPPER_COLORS} />
              </CardContent>
            </Card>
          </div>

          <div className="flex-1 space-y-6">
            <Card className="border-border/60 shadow-sm">
              <CardHeader className="border-b">
                <CardTitle>{steps[step]?.label}</CardTitle>
                <CardDescription>{STEP_SUBTITLES[step]}</CardDescription>
              </CardHeader>
              <CardContent>
                {step === 0 && (
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Select License Type</FieldLabel>
                      <RadioGroup value={selectedType} onValueChange={setSelectedType} className="grid gap-3">
                        {types.map((t) => {
                          const Icon = TRANSPORT_ICONS[t.icon] ?? BusIcon
                          return (
                            <FieldLabel key={t.id} className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all duration-200 font-normal ${selectedType === t.id ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10" : "hover:bg-muted/50 hover:border-portal-primary/30"}`}>
                              <RadioGroupItem value={t.id} />
                              <Icon className="size-5 text-portal-primary shrink-0" />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{t.name}</p>
                                <p className="text-xs text-muted-foreground capitalize">
                                  {t.frequency} · {t.tonnageRates?.length ? `From ${formatCurrencyFull(t.tonnageRates[0].fee, country)}` : formatCurrencyFull(t.fixedFee, country)}
                                </p>
                              </div>
                            </FieldLabel>
                          )
                        })}
                      </RadioGroup>
                    </Field>
                  </FieldGroup>
                )}

                {step === 1 && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                      <MapPinIcon className="size-4 text-portal-primary shrink-0" />
                      <p className="text-sm text-muted-foreground">Select the route for your <span className="font-medium text-foreground">{selectedLicense?.name ?? "transport"}</span> application</p>
                    </div>
                    <FieldGroup>
                      <Field>
                        <FieldLabel>Select Your Route</FieldLabel>
                        <div className="h-[420px] rounded-xl overflow-hidden border border-border/60">
                          <TransportRouteMap routes={routes} selectedRouteId={selectedRouteId} onSelectRoute={(r) => setSelectedRouteId(r.id)} />
                        </div>
                      </Field>
                    </FieldGroup>
                    {selectedRoute && (
                      <div className="flex items-center gap-2 rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                        <MapPinIcon className="size-4 text-portal-primary shrink-0" />
                        <div>
                          <p className="text-sm font-medium">{selectedRoute.name}</p>
                          <p className="text-xs text-muted-foreground">{selectedRoute.from} to {selectedRoute.to}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <CarFrontIcon className="size-4" />
                        <span>Vehicle Information</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>Vehicle Registration</FieldLabel>
                          <Input placeholder="e.g. M-40-12-AB" value={form.vehicleReg} onChange={(e) => setForm((f) => ({ ...f, vehicleReg: e.target.value }))} />
                        </Field>
                        <Field>
                          <FieldLabel>Vehicle Make and Model</FieldLabel>
                          <Input placeholder="e.g. Toyota HiAce" value={form.make} onChange={(e) => setForm((f) => ({ ...f, make: e.target.value }))} />
                        </Field>
                        <Field>
                          <FieldLabel>Year of Manufacture</FieldLabel>
                          <Input type="number" placeholder="e.g. 2020" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))} />
                        </Field>
                        <Field>
                          <FieldLabel>Seating Capacity</FieldLabel>
                          <Input type="number" placeholder="e.g. 14" value={form.seats} onChange={(e) => setForm((f) => ({ ...f, seats: e.target.value }))} />
                        </Field>
                        {requiresTonnage && (
                          <Field>
                            <FieldLabel>Payload Tonnage</FieldLabel>
                            <Input type="number" step="0.01" placeholder="e.g. 7.5" value={form.tons} onChange={(e) => setForm((f) => ({ ...f, tons: e.target.value }))} />
                          </Field>
                        )}
                      </div>
                    </div>

                    {requiresTonnage && (
                      <>
                        <div className="border-t" />
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <TruckIcon className="size-4" />
                            <span>Goods Vehicle Pricing</span>
                          </div>
                          <div className="rounded-lg border border-portal-primary/20 bg-portal-primary/5 p-4 text-sm">
                            <div className="space-y-1 text-muted-foreground">
                              {selectedLicense?.tonnageRates?.map((band) => (
                                <div key={`${band.min}-${band.max ?? "plus"}`} className="flex justify-between gap-4">
                                  <span>{band.max === null ? `${band.min}+ tons` : `${band.min} to ${band.max} tons`}</span>
                                  <span className="font-medium text-foreground">{formatCurrencyFull(band.fee, country)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <UserIcon className="size-4" />
                        <span>Owner Identity</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>Owner Full Name</FieldLabel>
                          <Input placeholder="Enter full name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                        </Field>
                        <Field>
                          <FieldLabel>National ID</FieldLabel>
                          <Input placeholder="Enter ID number" value={form.nationalId} onChange={(e) => setForm((f) => ({ ...f, nationalId: e.target.value }))} />
                        </Field>
                      </div>
                    </div>

                    <div className="border-t" />

                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <PhoneIcon className="size-4" />
                        <span>Contact</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>Phone Number</FieldLabel>
                          <Input placeholder="+256..." value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                        </Field>
                        <Field>
                          <FieldLabel>Email</FieldLabel>
                          <Input type="email" placeholder="email@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                        </Field>
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && selectedLicense && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                      <FileTextIcon className="size-4 text-portal-primary shrink-0" />
                      <p className="text-sm text-muted-foreground">Upload the required documents for your <span className="font-medium text-foreground">{selectedLicense.name}</span> application</p>
                    </div>
                    <FieldGroup>
                      {selectedLicense.attachments.map((att) => (
                        <FileUpload key={att} label={att} accept=".pdf,.jpg,.png" />
                      ))}
                    </FieldGroup>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <ClipboardCheckIcon className="size-4" />
                        <span>Transport License</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-portal-primary/[0.03] border border-portal-primary/10 p-4">
                        <div><span className="text-muted-foreground text-xs">License Type</span><p className="font-medium">{selectedLicense?.name}</p></div>
                        <div><span className="text-muted-foreground text-xs">Frequency</span><p className="font-medium capitalize">{selectedLicense?.frequency}</p></div>
                        <div><span className="text-muted-foreground text-xs">Route</span><p className="font-medium">{selectedRoute?.name ?? "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Route Corridor</span><p className="font-medium">{selectedRoute ? `${selectedRoute.from} to ${selectedRoute.to}` : "-"}</p></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <CarFrontIcon className="size-4" />
                        <span>Vehicle Details</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-muted/50 border p-4">
                        <div><span className="text-muted-foreground text-xs">Registration</span><p className="font-medium">{form.vehicleReg || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Make and Model</span><p className="font-medium">{form.make || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Year</span><p className="font-medium">{form.year || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Seats</span><p className="font-medium">{form.seats || "-"}</p></div>
                        {requiresTonnage && <div><span className="text-muted-foreground text-xs">Payload</span><p className="font-medium">{form.tons ? `${form.tons} tons` : "-"}</p></div>}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <UserIcon className="size-4" />
                        <span>Owner Details</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-muted/50 border p-4">
                        <div><span className="text-muted-foreground text-xs">Owner</span><p className="font-medium">{form.name || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">National ID</span><p className="font-medium">{form.nationalId || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Phone</span><p className="font-medium">{form.phone || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Email</span><p className="font-medium">{form.email || "-"}</p></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <BadgeDollarSignIcon className="size-4" />
                        <span>Fee Summary</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                        <span className="text-sm text-muted-foreground">Application Fee</span>
                        <span className="text-base font-semibold text-portal-primary">{formatCurrencyFull(fee, country)}</span>
                      </div>
                      {requiresTonnage && (
                        <p className="text-xs text-muted-foreground">
                          Fee band selected from {form.tons ? `${form.tons} tons` : "entered payload tonnage"}.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {step === 6 && selectedLicense && (
                  <PaymentForm
                    amount={fee}
                    country={country}
                    description={`${selectedLicense.name} — ${selectedLicense.frequency} fee`}
                    accentClassName={BTN}
                    onBack={() => setStep(5)}
                    onComplete={(result) => { setPayment(result); setSubmitted(true) }}
                  />
                )}

                {step !== 6 && (
                  <div className="flex justify-between pt-6 border-t mt-6">
                    <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
                    {step < 5 ? (
                      <Button className={BTN} onClick={() => setStep(step + 1)} disabled={(step === 0 && !selectedType) || (step === 2 && requiresTonnage && !form.tons)}>Next</Button>
                    ) : (
                      <Button className={BTN} onClick={() => setStep(6)} disabled={requiresTonnage && !form.tons}>Proceed to Payment</Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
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
