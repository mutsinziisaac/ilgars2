import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Stepper } from "@/components/shared/stepper"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useAuth } from "@/lib/auth-context"
import { getCitizens } from "@/data/users"
import { getOffensesByModule, MODULE_LABELS, type OffenseModule } from "@/data/offenses"
import { formatCurrencyFull } from "@/lib/format"
import { COUNTRIES } from "@/lib/constants"
import { toast } from "sonner"
import { SearchIcon, UserPlusIcon, CheckCircleIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/admin/enforcement/new-offense")({ component: NewOffense })

const steps = [{ label: "Offense" }, { label: "Amount" }, { label: "Offender" }, { label: "Review" }]
const modules: OffenseModule[] = ["licensing", "property", "transport", "natural_resources", "sanitation"]

interface OffenderInfo {
  name: string
  tin: string
  nationalId: string
  phone: string
  email: string
}

function NewOffense() {
  const navigate = useNavigate()
  const { country } = useAuth()
  const [step, setStep] = useState(0)
  const [module, setModule] = useState<OffenseModule | "">("")
  const [offenseId, setOffenseId] = useState("")
  const [amount, setAmount] = useState("")
  const [manualEntry, setManualEntry] = useState(false)
  const [selectedCitizenId, setSelectedCitizenId] = useState("")
  const [search, setSearch] = useState("")
  const [offender, setOffender] = useState<OffenderInfo>({ name: "", tin: "", nationalId: "", phone: "", email: "" })

  const offenses = module ? getOffensesByModule(module) : []
  const selectedOffense = offenses.find((o) => o.id === offenseId)
  const citizens = getCitizens(country)
  const currencySymbol = COUNTRIES[country].currencySymbol

  const filteredCitizens = useMemo(() => {
    if (!search.trim()) return []
    const q = search.toLowerCase()
    return citizens.filter((c) => c.name.toLowerCase().includes(q) || c.nationalId.toLowerCase().includes(q) || c.phone.includes(q))
  }, [search, citizens])

  const selectedCitizen = citizens.find((c) => c.id === selectedCitizenId)

  // Resolve final offender details for review
  const resolvedOffender: OffenderInfo = manualEntry
    ? offender
    : selectedCitizen
      ? { name: selectedCitizen.name, tin: "", nationalId: selectedCitizen.nationalId, phone: selectedCitizen.phone, email: selectedCitizen.email }
      : offender

  const canNext =
    (step === 0 && module && offenseId) ||
    (step === 1 && amount) ||
    (step === 2 && (selectedCitizenId || (manualEntry && offender.name && offender.nationalId))) ||
    step === 3

  const handleSubmit = () => {
    toast.success("Offense recorded and fine issued successfully")
    navigate({ to: "/admin/enforcement" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="New Offense"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Enforcement", href: "/admin/enforcement" }, { label: "New Offense" }]}
      />
      <Stepper steps={steps} currentStep={step} className="max-w-3xl" />

      <Card className="max-w-3xl">
        <CardContent className="pt-6">
          {/* Step 0: Module + Offense */}
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-semibold">Module</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                  {modules.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => { setModule(m); setOffenseId("") }}
                      className={cn(
                        "rounded-lg border p-3 text-left text-sm transition-colors",
                        module === m ? "border-primary bg-primary/5 font-medium" : "border-border hover:border-primary/50"
                      )}
                    >
                      {MODULE_LABELS[m]}
                    </button>
                  ))}
                </div>
              </div>
              {module && (
                <div>
                  <Label className="text-sm font-semibold">Offense</Label>
                  <RadioGroup value={offenseId} onValueChange={setOffenseId} className="mt-2 space-y-2">
                    {offenses.map((o) => (
                      <label
                        key={o.id}
                        className={cn(
                          "flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors",
                          offenseId === o.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                        )}
                      >
                        <RadioGroupItem value={o.id} className="mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">{o.label}</p>
                          <p className="text-xs text-muted-foreground">{o.description}</p>
                        </div>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
              )}
            </div>
          )}

          {/* Step 1: Amount */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="amount">Fine Amount ({currencySymbol})</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter fine amount"
                  className="mt-1"
                />
              </div>
              {selectedOffense?.defaultAmount && (
                <p className="text-xs text-muted-foreground">
                  Suggested: {formatCurrencyFull(selectedOffense.defaultAmount, country)}{" "}
                  <button type="button" className="text-primary underline" onClick={() => setAmount(String(selectedOffense.defaultAmount))}>
                    Apply
                  </button>
                </p>
              )}
            </div>
          )}

          {/* Step 2: Offender */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button variant={!manualEntry ? "default" : "outline"} size="sm" onClick={() => { setManualEntry(false); setOffender({ name: "", tin: "", nationalId: "", phone: "", email: "" }) }}>
                  <SearchIcon className="mr-1 size-3" /> Search Existing
                </Button>
                <Button variant={manualEntry ? "default" : "outline"} size="sm" onClick={() => { setManualEntry(true); setSelectedCitizenId("") ; setSearch("") }}>
                  <UserPlusIcon className="mr-1 size-3" /> Manual Entry
                </Button>
              </div>

              {!manualEntry ? (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="search">Search by name, ID, or phone</Label>
                    <Input id="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Type to search..." className="mt-1" />
                  </div>
                  {filteredCitizens.length > 0 && (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {filteredCitizens.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedCitizenId(c.id)}
                          className={cn(
                            "w-full rounded-lg border p-3 text-left text-sm transition-colors flex items-center justify-between",
                            selectedCitizenId === c.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                          )}
                        >
                          <div>
                            <p className="font-medium">{c.name}</p>
                            <p className="text-xs text-muted-foreground">ID: {c.nationalId} · {c.phone}</p>
                          </div>
                          {selectedCitizenId === c.id && <CheckCircleIcon className="size-4 text-primary" />}
                        </button>
                      ))}
                    </div>
                  )}
                  {search && filteredCitizens.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No results found.{" "}
                      <button type="button" className="text-primary underline" onClick={() => { setManualEntry(true); setSearch("") }}>
                        Enter details manually
                      </button>
                    </p>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><Label htmlFor="off-name">Full Name *</Label><Input id="off-name" value={offender.name} onChange={(e) => setOffender((o) => ({ ...o, name: e.target.value }))} className="mt-1" /></div>
                  <div><Label htmlFor="off-tin">TIN</Label><Input id="off-tin" value={offender.tin} onChange={(e) => setOffender((o) => ({ ...o, tin: e.target.value }))} className="mt-1" /></div>
                  <div><Label htmlFor="off-nid">National ID *</Label><Input id="off-nid" value={offender.nationalId} onChange={(e) => setOffender((o) => ({ ...o, nationalId: e.target.value }))} className="mt-1" /></div>
                  <div><Label htmlFor="off-phone">Phone</Label><Input id="off-phone" value={offender.phone} onChange={(e) => setOffender((o) => ({ ...o, phone: e.target.value }))} className="mt-1" /></div>
                  <div className="sm:col-span-2"><Label htmlFor="off-email">Email</Label><Input id="off-email" type="email" value={offender.email} onChange={(e) => setOffender((o) => ({ ...o, email: e.target.value }))} className="mt-1" /></div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Review Offense Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">Module:</span> <span className="font-medium">{module ? MODULE_LABELS[module] : "—"}</span></div>
                <div><span className="text-muted-foreground">Offense:</span> <span className="font-medium">{selectedOffense?.label ?? "—"}</span></div>
                <div><span className="text-muted-foreground">Fine Amount:</span> <span className="font-medium">{amount ? formatCurrencyFull(Number(amount), country) : "—"}</span></div>
                <div><span className="text-muted-foreground">Offender:</span> <span className="font-medium">{resolvedOffender.name || "—"}</span></div>
                <div><span className="text-muted-foreground">National ID:</span> <span className="font-medium">{resolvedOffender.nationalId || "—"}</span></div>
                <div><span className="text-muted-foreground">TIN:</span> <span className="font-medium">{resolvedOffender.tin || "—"}</span></div>
                <div><span className="text-muted-foreground">Phone:</span> <span className="font-medium">{resolvedOffender.phone || "—"}</span></div>
                <div><span className="text-muted-foreground">Email:</span> <span className="font-medium">{resolvedOffender.email || "—"}</span></div>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-6 border-t mt-6">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
            {step < 3 ? (
              <Button disabled={!canNext} onClick={() => setStep(step + 1)}>Next</Button>
            ) : (
              <Button onClick={handleSubmit}>Issue Fine</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
