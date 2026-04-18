import { createFileRoute, Link } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Stepper } from "@/components/shared/stepper"
import { BackButton } from "@/components/shared/back-button"
import { FileUpload } from "@/components/shared/file-upload"
import { PaymentForm, type PaymentResult } from "@/components/shared/payment-form"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES } from "@/lib/constants"
import { formatCurrencyFull } from "@/lib/format"
import { getAdminUnits, getAdminUnitChildren } from "@/data/admin-units"
import {
  CheckCircleIcon,
  ClockIcon,
  MountainIcon,
  TreesIcon,
  DropletIcon,
  FishIcon,
  PawPrintIcon,
  FlowerIcon,
  FileTextIcon,
  ClipboardCheckIcon,
  BadgeDollarSignIcon,
  UserIcon,
  PhoneIcon,
  MapPinIcon,
  PickaxeIcon,
} from "lucide-react"

export const Route = createFileRoute("/portal/natural-resources/apply")({
  component: ApplyNaturalResource,
  validateSearch: (search: Record<string, unknown>) => ({ type: (search.type as string) ?? "" }),
})

const resourceTypes = [
  { id: "mining", name: "Mining & Quarrying", description: "Sand, stone, clay, and mineral extraction", fee: 500_000, frequency: "annual" as const, icon: MountainIcon, attachments: ["Environmental Impact Assessment", "Site Map", "National ID Copy"] },
  { id: "forestry", name: "Forestry", description: "Timber harvesting and forest products", fee: 350_000, frequency: "annual" as const, icon: TreesIcon, attachments: ["Forestry Management Plan", "Land Ownership Proof", "National ID Copy"] },
  { id: "water", name: "Water Resources", description: "Water extraction and usage", fee: 400_000, frequency: "annual" as const, icon: DropletIcon, attachments: ["Water Usage Plan", "Environmental Assessment", "National ID Copy"] },
  { id: "fisheries", name: "Fisheries", description: "Commercial and artisanal fishing", fee: 250_000, frequency: "annual" as const, icon: FishIcon, attachments: ["Fishing Vessel Registration", "National ID Copy"] },
  { id: "wildlife", name: "Wildlife", description: "Wildlife utilisation and conservation", fee: 600_000, frequency: "annual" as const, icon: PawPrintIcon, attachments: ["Conservation Plan", "Environmental Impact Assessment", "National ID Copy"] },
  { id: "wetlands", name: "Wetlands", description: "Wetland resource access and management", fee: 450_000, frequency: "annual" as const, icon: FlowerIcon, attachments: ["Wetland Management Plan", "Environmental Assessment", "National ID Copy"] },
]

const steps = [
  { label: "Resource Type", description: "Choose the natural resource category" },
  { label: "Your Details", description: "Applicant, contact, and location info" },
  { label: "Extraction Details", description: "Describe the proposed operation" },
  { label: "Documents", description: "Upload required supporting files" },
  { label: "Review", description: "Confirm your application details" },
  { label: "Payment", description: "Complete the application fee payment" },
  { label: "Confirmation", description: "Application submitted" },
]

const STEP_SUBTITLES = [
  "Select the natural resource permit you want to apply for",
  "Provide your identity, contact, and location details",
  "Describe the proposed extraction site, quantity, and purpose",
  "Upload the required documents for this application",
  "Review your application details before payment",
  "Choose a payment method and complete your transaction",
  "",
]

const STEPPER_COLORS = { border: "border-portal-primary", bg: "bg-portal-primary", text: "text-portal-primary", line: "bg-portal-primary" }
const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

function ApplyNaturalResource() {
  const { type } = Route.useSearch()
  const { country, user } = useAuth()
  const config = COUNTRIES[country]
  const topUnits = getAdminUnits(country)

  const [step, setStep] = useState(type ? 1 : 0)
  const [selectedType, setSelectedType] = useState(type)
  const [form, setForm] = useState({
    name: user?.name ?? "",
    nationalId: "",
    phone: "",
    email: user?.email ?? "",
    locationLevel0: "",
    locationLevel1: "",
  })
  const [extraction, setExtraction] = useState({ siteName: "", volume: "", duration: "", purpose: "" })
  const [payment, setPayment] = useState<PaymentResult | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const selected = resourceTypes.find((t) => t.id === selectedType)
  const feeAmount = selected?.fee ?? 0
  const refNumber = useMemo(() => `NR-${country}-${Date.now().toString(36).toUpperCase()}`, [country])
  const level1Options = form.locationLevel0 ? getAdminUnitChildren(form.locationLevel0) : []

  if (submitted && payment) {
    const isPaylater = payment.method === "pay_later"

    if (!isPaylater) {
      return (
        <div className="mx-auto max-w-xl px-4 py-12 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-portal-primary/10">
              <CheckCircleIcon className="size-6 text-portal-primary" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Permit Application Submitted</h1>
            <p className="text-muted-foreground text-sm">Your payment has been confirmed. Your application is now under review.</p>
          </div>
          <Card className="border-portal-primary/20 shadow-sm">
            <CardContent className="p-5 space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Reference</span><span className="font-mono font-bold text-portal-primary">{refNumber}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Resource Type</span><span className="font-medium">{selected?.name}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Applicant</span><span className="font-medium">{form.name}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Amount Paid</span><span className="font-medium">{formatCurrencyFull(feeAmount, country)}</span></div>
            </CardContent>
          </Card>
          <div className="flex gap-3 justify-center">
            <Button className={BTN} asChild><Link to="/portal/natural-resources">Back to Resources</Link></Button>
            <Button variant="outline" asChild><Link to="/portal">Portal Home</Link></Button>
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
        <p className="text-muted-foreground">Your application is held until {new Date(payment.payLaterExpiry!).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}.</p>
        <Card className="border-portal-primary/20 shadow-sm">
          <CardContent className="p-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Reference</span><span className="font-mono font-bold text-portal-primary">{refNumber}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Resource Type</span><span className="font-medium">{selected?.name}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Amount Due</span><span className="font-medium">{formatCurrencyFull(feeAmount, country)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Deadline</span><span className="font-medium text-amber-600">{new Date(payment.payLaterExpiry!).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span></div>
          </CardContent>
        </Card>
        <div className="flex gap-3 justify-center">
          <Button className={BTN} asChild><Link to="/portal/natural-resources">Back to Resources</Link></Button>
          <Button variant="outline" asChild><Link to="/portal">Portal Home</Link></Button>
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
            <h1 className="text-2xl font-bold tracking-tight">Apply for {selected ? selected.name : "a Resource Permit"}</h1>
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
                      <FieldLabel>Select Resource Type</FieldLabel>
                      <RadioGroup value={selectedType} onValueChange={setSelectedType} className="grid gap-3">
                        {resourceTypes.map((t) => (
                          <FieldLabel key={t.id} className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-all duration-200 font-normal ${selectedType === t.id ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10" : "hover:bg-muted/50 hover:border-portal-primary/30"}`}>
                            <RadioGroupItem value={t.id} />
                            <t.icon className="size-5 text-portal-primary shrink-0" />
                            <div className="flex-1">
                              <p className="font-medium text-sm">{t.name}</p>
                              <p className="text-xs text-muted-foreground">{t.description} . {formatCurrencyFull(t.fee, country)}</p>
                            </div>
                          </FieldLabel>
                        ))}
                      </RadioGroup>
                    </Field>
                  </FieldGroup>
                )}

                {step === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <UserIcon className="size-4" />
                        <span>Identity</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>Full Name</FieldLabel>
                          <Input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Enter your full name" />
                        </Field>
                        <Field>
                          <FieldLabel>National ID Number</FieldLabel>
                          <Input value={form.nationalId} onChange={(e) => setForm((f) => ({ ...f, nationalId: e.target.value }))} placeholder="Enter your ID number" />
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
                          <Input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} placeholder="+258..." />
                        </Field>
                        <Field>
                          <FieldLabel>Email Address</FieldLabel>
                          <Input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="email@example.com" />
                        </Field>
                      </div>
                    </div>

                    <div className="border-t" />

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

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <PickaxeIcon className="size-4" />
                        <span>Operation Details</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel>Extraction Site Name</FieldLabel>
                          <Input value={extraction.siteName} onChange={(e) => setExtraction((f) => ({ ...f, siteName: e.target.value }))} placeholder="e.g. Lwera Sand Pit" />
                        </Field>
                        <Field>
                          <FieldLabel>Estimated Volume / Quantity</FieldLabel>
                          <Input value={extraction.volume} onChange={(e) => setExtraction((f) => ({ ...f, volume: e.target.value }))} placeholder="e.g. 500 tons" />
                        </Field>
                        <Field>
                          <FieldLabel>Proposed Duration</FieldLabel>
                          <Select value={extraction.duration} onValueChange={(v) => setExtraction((f) => ({ ...f, duration: v }))}>
                            <SelectTrigger><SelectValue placeholder="Select duration" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="6months">6 Months</SelectItem>
                              <SelectItem value="1year">1 Year</SelectItem>
                              <SelectItem value="2years">2 Years</SelectItem>
                              <SelectItem value="5years">5 Years</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field className="sm:col-span-2">
                          <FieldLabel>Purpose / Description</FieldLabel>
                          <Textarea value={extraction.purpose} onChange={(e) => setExtraction((f) => ({ ...f, purpose: e.target.value }))} placeholder="Describe the intended use of the extracted resources..." />
                        </Field>
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && selected && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 rounded-lg border border-portal-primary/20 bg-portal-primary/5 px-4 py-3">
                      <FileTextIcon className="size-4 text-portal-primary shrink-0" />
                      <p className="text-sm text-muted-foreground">Upload the required documents for your <span className="font-medium text-foreground">{selected.name}</span> application</p>
                    </div>
                    <FieldGroup>
                      {selected.attachments.map((att) => (
                        <FileUpload key={att} label={att} accept=".pdf,.jpg,.png" />
                      ))}
                    </FieldGroup>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <ClipboardCheckIcon className="size-4" />
                        <span>Permit Information</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-portal-primary/[0.03] border border-portal-primary/10 p-4">
                        <div><span className="text-muted-foreground text-xs">Resource Type</span><p className="font-medium">{selected?.name}</p></div>
                        <div><span className="text-muted-foreground text-xs">Fee</span><p className="font-medium">{formatCurrencyFull(feeAmount, country)}</p></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <UserIcon className="size-4" />
                        <span>Applicant Details</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-muted/50 border p-4">
                        <div><span className="text-muted-foreground text-xs">Full Name</span><p className="font-medium">{form.name || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">National ID</span><p className="font-medium">{form.nationalId || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Phone</span><p className="font-medium">{form.phone || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Email</span><p className="font-medium">{form.email || "-"}</p></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <MountainIcon className="size-4" />
                        <span>Extraction Details</span>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm rounded-lg bg-muted/50 border p-4">
                        <div><span className="text-muted-foreground text-xs">Site Name</span><p className="font-medium">{extraction.siteName || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Volume</span><p className="font-medium">{extraction.volume || "-"}</p></div>
                        <div><span className="text-muted-foreground text-xs">Duration</span><p className="font-medium capitalize">{extraction.duration.replace("months", " Months").replace("year", " Year").replace("years", " Years") || "-"}</p></div>
                        <div className="col-span-2"><span className="text-muted-foreground text-xs">Purpose</span><p className="font-medium">{extraction.purpose || "-"}</p></div>
                      </div>
                    </div>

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

                {step === 5 && selected && (
                  <PaymentForm
                    amount={feeAmount}
                    country={country}
                    description={`${selected.name} - annual permit fee`}
                    accentClassName={BTN}
                    onBack={() => setStep(4)}
                    onComplete={(result) => { setPayment(result); setSubmitted(true) }}
                  />
                )}
              </CardContent>
            </Card>

            {step !== 5 && (
              <div className="flex justify-between">
                <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
                {step < 4 ? (
                  <Button className={BTN} onClick={() => setStep(step + 1)} disabled={step === 0 && !selectedType}>Next</Button>
                ) : step === 4 ? (
                  <Button className={BTN} onClick={() => setStep(5)}>Proceed to Payment</Button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
