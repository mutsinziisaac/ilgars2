import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { CountryCode } from "@/lib/constants"
import { formatCurrencyFull } from "@/lib/format"
import { SmartphoneIcon, LandmarkIcon, ClockIcon, ShieldCheckIcon, AlertTriangleIcon } from "lucide-react"

// ── Provider config per country ─────────────────────────────────────

const MOBILE_PROVIDERS: Record<CountryCode, { id: string; name: string; icon: string }[]> = {
  UG: [
    { id: "mtn", name: "MTN Mobile Money", icon: "🟡" },
    { id: "airtel", name: "Airtel Money", icon: "🔴" },
  ],
  KE: [
    { id: "mpesa", name: "M-Pesa", icon: "🟢" },
    { id: "airtel", name: "Airtel Money", icon: "🔴" },
  ],
  GH: [
    { id: "mtn", name: "MTN MoMo", icon: "🟡" },
    { id: "vodafone", name: "Vodafone Cash", icon: "🔴" },
    { id: "airteltigo", name: "AirtelTigo Money", icon: "🔵" },
  ],
}

const BANKS: Record<CountryCode, string[]> = {
  UG: ["Stanbic Bank", "DFCU Bank", "Centenary Bank", "Bank of Africa"],
  KE: ["Equity Bank", "KCB Bank", "Co-operative Bank", "NCBA Bank"],
  GH: ["GCB Bank", "Ecobank", "Fidelity Bank", "Stanbic Bank"],
}

// ── Types ───────────────────────────────────────────────────────────

export type PaymentMethod = "mobile_money" | "bank" | "pay_later"

export interface PaymentResult {
  method: PaymentMethod
  provider?: string
  phone?: string
  bank?: string
  accountName?: string
  payLaterExpiry?: string
}

export interface PaymentFormProps {
  amount: number
  country: CountryCode
  onComplete: (result: PaymentResult) => void
  onBack?: () => void
  accentClassName?: string
  description?: string
}

// ── Component ───────────────────────────────────────────────────────

export function PaymentForm({ amount, country, onComplete, onBack, accentClassName, description }: PaymentFormProps) {
  const accent = accentClassName ?? "bg-primary text-primary-foreground hover:!bg-primary/90"
  const providers = MOBILE_PROVIDERS[country]
  const banks = BANKS[country]

  const [method, setMethod] = useState<PaymentMethod | null>(null)
  const [provider, setProvider] = useState("")
  const [phone, setPhone] = useState("")
  const [bank, setBank] = useState("")
  const [accountName, setAccountName] = useState("")
  const [confirmed, setConfirmed] = useState(false)

  const expiryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
  const expiryStr = expiryDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

  const canSubmit =
    (method === "mobile_money" && provider && phone.length >= 9) ||
    (method === "bank" && bank && accountName) ||
    (method === "pay_later" && confirmed)

  function handleSubmit() {
    if (!method || !canSubmit) return
    const result: PaymentResult = { method }
    if (method === "mobile_money") { result.provider = provider; result.phone = phone }
    if (method === "bank") { result.bank = bank; result.accountName = accountName }
    if (method === "pay_later") { result.payLaterExpiry = expiryDate.toISOString() }
    onComplete(result)
  }

  const methods: { id: PaymentMethod; label: string; desc: string; icon: React.ReactNode }[] = [
    { id: "mobile_money", label: "Mobile Money", desc: "Pay instantly via your phone", icon: <SmartphoneIcon className="size-5" /> },
    { id: "bank", label: "Bank Transfer", desc: "Pay via bank deposit", icon: <LandmarkIcon className="size-5" /> },
    { id: "pay_later", label: "Pay Later", desc: `Pay within 3 days (by ${expiryStr})`, icon: <ClockIcon className="size-5" /> },
  ]

  return (
    <div className="space-y-5">
      {/* Amount summary */}
      <div className="flex items-center justify-between rounded-lg border border-portal-primary/20 bg-portal-primary/[0.04] px-4 py-3">
        <div>
          <p className="text-xs text-muted-foreground">{description ?? "Amount Due"}</p>
          <p className="text-lg font-bold tracking-tight">{formatCurrencyFull(amount, country)}</p>
        </div>
        <ShieldCheckIcon className="size-5 text-portal-primary opacity-60" />
      </div>

      {/* Method selection */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground uppercase tracking-wider">Payment Method</Label>
        <div className="grid gap-2.5">
          {methods.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => { setMethod(m.id); setConfirmed(false) }}
              className={cn(
                "flex items-center gap-3 rounded-lg border p-3.5 text-left transition-all duration-200",
                method === m.id
                  ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10"
                  : "hover:bg-muted/50 hover:border-portal-primary/30"
              )}
            >
              <div className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                method === m.id ? "bg-portal-primary/15 text-portal-primary" : "bg-muted text-muted-foreground"
              )}>
                {m.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium">{m.label}</p>
                <p className="text-xs text-muted-foreground">{m.desc}</p>
              </div>
              <div className={cn(
                "ml-auto size-4 shrink-0 rounded-full border-2 transition-colors",
                method === m.id ? "border-portal-primary bg-portal-primary" : "border-muted-foreground/30"
              )}>
                {method === m.id && <span className="block size-full rounded-full ring-2 ring-white dark:ring-card ring-inset" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Money details */}
      {method === "mobile_money" && (
        <div className="space-y-3 rounded-lg border border-dashed border-border/80 p-4 animate-in fade-in-0 slide-in-from-top-1 duration-200">
          <Label className="text-xs text-muted-foreground uppercase tracking-wider">Mobile Money Details</Label>
          <div className="grid gap-2.5">
            {providers.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProvider(p.id)}
                className={cn(
                  "flex items-center gap-3 rounded-md border px-3 py-2.5 text-left text-sm transition-all",
                  provider === p.id ? "border-portal-primary bg-portal-primary/5" : "hover:bg-muted/50"
                )}
              >
                <span className="text-lg leading-none">{p.icon}</span>
                <span className="font-medium">{p.name}</span>
                {provider === p.id && <ShieldCheckIcon className="ml-auto size-3.5 text-portal-primary" />}
              </button>
            ))}
          </div>
          {provider && (
            <div className="space-y-1.5 animate-in fade-in-0 duration-150">
              <Label htmlFor="mm-phone">Phone Number</Label>
              <Input
                id="mm-phone"
                placeholder="e.g. 0771234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d+]/g, ""))}
                className="focus-visible:ring-portal-primary/40"
              />
            </div>
          )}
        </div>
      )}

      {/* Bank details */}
      {method === "bank" && (
        <div className="space-y-3 rounded-lg border border-dashed border-border/80 p-4 animate-in fade-in-0 slide-in-from-top-1 duration-200">
          <Label className="text-xs text-muted-foreground uppercase tracking-wider">Bank Transfer Details</Label>
          <div className="space-y-1.5">
            <Label>Select Bank</Label>
            <Select value={bank} onValueChange={setBank}>
              <SelectTrigger><SelectValue placeholder="Choose your bank" /></SelectTrigger>
              <SelectContent>{banks.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          {bank && (
            <div className="space-y-1.5 animate-in fade-in-0 duration-150">
              <Label htmlFor="acc-name">Account Holder Name</Label>
              <Input
                id="acc-name"
                placeholder="Name on bank account"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                className="focus-visible:ring-portal-primary/40"
              />
            </div>
          )}
        </div>
      )}

      {/* Pay Later warning */}
      {method === "pay_later" && (
        <div className="space-y-3 rounded-lg border border-dashed border-amber-400/40 bg-amber-50/50 dark:bg-amber-950/10 p-4 animate-in fade-in-0 slide-in-from-top-1 duration-200">
          <div className="flex gap-2.5">
            <AlertTriangleIcon className="size-4 shrink-0 text-amber-600 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-medium text-amber-800 dark:text-amber-400">Payment required by {expiryStr}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Your application will be held for 3 days. If payment is not received by the deadline, the application will expire and you will need to re-apply.
              </p>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="accent-[var(--portal-primary)] size-3.5"
            />
            <span className="text-xs font-medium">I understand and agree to pay within 3 days</span>
          </label>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between pt-4 border-t">
        {onBack && <Button variant="outline" onClick={onBack}>Previous</Button>}
        <Button
          className={cn("ml-auto", accent)}
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          {method === "pay_later" ? "Submit & Pay Later" : method === "bank" ? "Confirm & Generate Invoice" : "Pay Now"}
        </Button>
      </div>
    </div>
  )
}
