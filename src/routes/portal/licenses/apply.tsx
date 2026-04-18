import { createFileRoute } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Stepper } from "@/components/shared/stepper"
import { BackButton } from "@/components/shared/back-button"
import { FileUpload } from "@/components/shared/file-upload"
import { PaymentForm, type PaymentResult } from "@/components/shared/payment-form"
import { LicenseCertificate } from "@/components/shared/license-certificate"
import { getLicenseTypes } from "@/data/licenses"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES } from "@/lib/constants"
import { formatCurrencyFull } from "@/lib/format"
import { getAdminUnits, getAdminUnitChildren } from "@/data/admin-units"
import {
  CheckCircleIcon,
  ClockIcon,
  StoreIcon,
  MusicIcon,
  PartyPopperIcon,
  ShoppingBagIcon,
  UtensilsIcon,
  TruckIcon,
  DropletsIcon,
  ContainerIcon,
  UserIcon,
  PhoneIcon,
  MapPinIcon,
  FileTextIcon,
  ClipboardCheckIcon,
  BadgeDollarSignIcon,
  type LucideIcon,
} from "lucide-react"
import { Link } from "@tanstack/react-router"

export const Route = createFileRoute("/portal/licenses/apply")({
  component: ApplyForLicense,
  validateSearch: (search: Record<string, unknown>) => ({
    typeId: (search.typeId as string) ?? "",
  }),
})

const LICENSE_ICONS: Record<string, LucideIcon> = {
  "lt-001": StoreIcon,
  "lt-002": MusicIcon,
  "lt-003": PartyPopperIcon,
  "lt-007": ShoppingBagIcon,
  "lt-008": UtensilsIcon,
  "lt-011": TruckIcon,
  "lt-013": DropletsIcon,
  "lt-014": ContainerIcon,
}

const steps = [
  { label: "License Type", description: "Choose your license category" },
  { label: "Your Details", description: "Personal & contact info" },
  { label: "Documents", description: "Upload required files" },
  { label: "Review", description: "Verify your application" },
  { label: "Payment", description: "Complete your payment" },
  { label: "Confirmation", description: "Application submitted" },
]

const STEP_SUBTITLES = [
  "Select the type of license you'd like to apply for",
  "Provide your personal and contact information",
  "Upload the required supporting documents",
  "Review your application details before payment",
  "Choose a payment method and complete your transaction",
  "",
]

const STEPPER_COLORS = { border: "border-portal-primary", bg: "bg-portal-primary", text: "text-portal-primary", line: "bg-portal-primary" }
const BTN_ACCENT = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

function ApplyForLicense() {
  const { typeId } = Route.useSearch()
  const { country, user } = useAuth()
  const config = COUNTRIES[country]
  const types = getLicenseTypes().filter((t) => t.category === "license")
  const topUnits = getAdminUnits(country)

  const [step, setStep] = useState(typeId ? 1 : 0)
  const [selectedType, setSelectedType] = useState(typeId)
  const [form, setForm] = useState({ name: user?.name ?? "", nationalId: "", phone: "", email: user?.email ?? "", locationLevel0: "", locationLevel1: "" })
  const [payment, setPayment] = useState<PaymentResult | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const selectedLicense = types.find((t) => t.id === selectedType)
  const feeAmount = selectedLicense?.feeType === "fixed" ? (selectedLicense.fixedFee ?? 0) : selectedLicense?.turnoverRanges?.[0]?.fee ?? 0
  const refNumber = useMemo(() => `APP-${country}-${Date.now().toString(36).toUpperCase()}`, [country])
  const licenseNumber = useMemo(() => `${selectedLicense?.code ?? "LIC"}-${country}-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 90000) + 10000)}`, [country, selectedLicense?.code])

  const level1Options = form.locationLevel0 ? getAdminUnitChildren(form.locationLevel0) : []

  if (submitted) {
    const isPaylater = payment?.method === "pay_later"
    const now = new Date()
    const issueDate = now.toISOString()
    const expiryMap: Record<string, number> = { annual: 365, quarterly: 90, monthly: 30, "one-time": 365 * 5, event: 30 }
    const expiryDate = new Date(now.getTime() + (expiryMap[selectedLicense?.frequency ?? "annual"] ?? 365) * 86400000).toISOString()

    if (!isPaylater) {
      return (
        <div className="mx-auto max-w-xl px-4 py-12 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-portal-primary/10">
              <CheckCircleIcon className="size-6 text-portal-primary" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">License Issued Successfully</h1>
            <p className="text-muted-foreground text-sm">Your payment has been confirmed and your license is ready.</p>
          </div>
          <LicenseCertificate licenseNumber={licenseNumber} referenceNumber={refNumber} licenseName={selectedLicense?.name ?? ""} holderName={form.name || "—"} nationalId={form.nationalId || "—"} issueDate={issueDate} expiryDate={expiryDate} amount={feeAmount} country={country} frequency={selectedLicense?.frequency ?? "annual"} />
          <div className="flex gap-3 justify-center pt-2">
            <Button className={BTN_ACCENT} asChild><Link to="/portal/licenses">Browse More</Link></Button>
            <Button variant="outline" asChild><Link to="/portal">Back to Services</Link></Button>
          </div>
        </div>
      )
    }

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
            <div className="flex justify-between"><span className="text-muted-foreground">Reference Number</span><span className="font-mono font-bold text-portal-primary">{refNumber}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">License Type</span><span className="font-medium">{selectedLicense?.name}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Amount Due</span><span className="font-medium">{formatCurrencyFull(feeAmount, country)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Payment</span><span className="font-medium">Pay Later</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Deadline</span><span className="font-medium text-amber-600">{new Date(payment.payLaterExpiry!).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></div>
          </CardContent>
        </Card>
        <div className="flex gap-3 justify-center">
          <Button className={BTN_ACCENT} asChild><Link to="/portal/licenses">Browse More</Link></Button>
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
            <h1 className="text-2xl font-bold tracking-tight">Apply for {selectedLicense ? selectedLicense.name : "a License"}</h1>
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
                {/* Step 0: License Type Selection */}
                {step === 0 && (
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Select License Type</FieldLabel>
                      <RadioGroup value={selectedType} onValueChange={setSelectedType} className="grid gap-3">
                        {types.map((t) => {
                          const Icon = LICENSE_ICONS[t.id] ?? StoreIcon
                          return (
                            <FieldLabel key={t.id} className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all duration-200 font-normal ${selectedType === t.id ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10" : "hover:bg-muted/50 hover:border-portal-primary/30"}`}>
                              <RadioGroupItem value={t.id} />
                              <Icon className="size-5 text-portal-primary shrink-0" />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{t.name}</p>
                                <p className="text-xs text-muted-foreground capitalize">{t.frequency} · {t.feeType === "fixed" ? formatCurrencyFull(t.fixedFee ?? 0, country) : "Turnover-based"}</p>
                              </div>
                            </FieldLabel>
                          )
                        })}
                      </RadioGroup>
                    </Field>
                  </FieldGroup>
                )}

                {/* Step 1: Personal Details */}
                {step === 1 && (
                  <div className="space-y-6">
                    {/* Identity Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <UserIcon className="size-4" />
                        <span>Identity</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel htmlFor="name">Full Name</FieldLabel>
                          <Input id="name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Enter your full name" />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="nid">National ID Number</FieldLabel>
                          <Input id="nid" value={form.nationalId} onChange={(e) => setForm((f) => ({ ...f, nationalId: e.target.value }))} placeholder="Enter your ID number" />
                        </Field>
                      </div>
                    </div>

                    <div className="border-t" />

                    {/* Contact Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <PhoneIcon className="size-4" />
                        <span>Contact</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                          <Input id="phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="+258..." />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="email">Email Address</FieldLabel>
                          <Input id="email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
                        </Field>
                      </div>
                    </div>

                    <div className="border-t" />

                    {/* Location Section */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <MapPinIcon className="size-4" />
                        <span>Location</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>{config.adminUnitLabels[0]}</FieldLabel>
                          <Select value={form.locationLevel0} onValueChange={(v) => setForm((f) => ({ ...f, locationLevel0: v, locationLevel1: "" }))}>
                            <SelectTrigger><SelectValue placeholder={`Select ${config.adminUnitLabels[0]}`} /></SelectTrigger>
                            <SelectContent>{topUnits.map((u) => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
                          </Select>
                        </Field>
                        {level1Options.length > 0 && (
                          <Field>
                            <FieldLabel>{config.adminUnitLabels[1]}</FieldLabel>
                            <Select value={form.locationLevel1} onValueChange={(v) => setForm((f) => ({ ...f, locationLevel1: v }))}>
                              <SelectTrigger><SelectValue placeholder={`Select ${config.adminUnitLabels[1]}`} /></SelectTrigger>
                              <SelectContent>{level1Options.map((u) => <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
                            </Select>
                          </Field>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Documents */}
                {step === 2 && selectedLicense && (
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

                {/* Step 3: Review */}
                {step === 3 && (
                  <div className="space-y-5">
                    {/* License Info */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <ClipboardCheckIcon className="size-4" />
                        <span>License Information</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-portal-primary/[0.03] border border-portal-primary/10 p-4">
                        <div><span className="text-muted-foreground text-xs">License Type</span><p className="font-medium">{selectedLicense?.name}</p></div>
                        <div><span className="text-muted-foreground text-xs">Frequency</span><p className="font-medium capitalize">{selectedLicense?.frequency}</p></div>
                      </div>
                    </div>

                    {/* Personal Info */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <UserIcon className="size-4" />
                        <span>Personal Details</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-muted/50 border p-4">
                        <div><span className="text-muted-foreground text-xs">Full Name</span><p className="font-medium">{form.name || "—"}</p></div>
                        <div><span className="text-muted-foreground text-xs">National ID</span><p className="font-medium">{form.nationalId || "—"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Phone</span><p className="font-medium">{form.phone || "—"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Email</span><p className="font-medium">{form.email || "—"}</p></div>
                      </div>
                    </div>

                    {/* Fee */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <BadgeDollarSignIcon className="size-4" />
                        <span>Fee Summary</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                        <span className="text-sm text-muted-foreground">Application Fee</span>
                        <span className="text-base font-semibold text-portal-primary">{formatCurrencyFull(feeAmount, country)}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Payment */}
                {step === 4 && selectedLicense && (
                  <PaymentForm
                    amount={feeAmount}
                    country={country}
                    description={`${selectedLicense.name} — ${selectedLicense.frequency} fee`}
                    accentClassName={BTN_ACCENT}
                    onBack={() => setStep(3)}
                    onComplete={(result) => { setPayment(result); setSubmitted(true) }}
                  />
                )}
              </CardContent>
            </Card>

            {step !== 4 && (
              <div className="flex justify-between">
                <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
                {step < 3 ? (
                  <Button className={BTN_ACCENT} onClick={() => setStep(step + 1)} disabled={step === 0 && !selectedType}>Next</Button>
                ) : step === 3 ? (
                  <Button className={BTN_ACCENT} onClick={() => setStep(4)}>Proceed to Payment</Button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
