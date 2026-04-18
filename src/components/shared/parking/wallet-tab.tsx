import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import {
  getWalletBalance, getAutoPay, setAutoPay,
  getWalletTransactions, topUpWallet,
  getSubscriptions, addSubscription, SUBSCRIPTION_PRICES,
  spendWallet,
} from "@/data/parking"
import { formatCurrencyFull } from "@/lib/format"
import type { ParkingZone } from "@/data/types"
import {
  WalletIcon, PlusIcon, ArrowUpIcon, ArrowDownIcon,
  SmartphoneIcon, CreditCardIcon, ShieldCheckIcon,
  CalendarIcon, LogInIcon, ZapIcon,
} from "lucide-react"
import { toast } from "sonner"

export function WalletTab({ zones, refreshKey, onWalletChange }: { zones: ParkingZone[]; refreshKey?: number; onWalletChange?: (balance: number) => void }) {
  const { isAuthenticated, country } = useAuth()
  const [balance, setBalance] = useState(getWalletBalance)
  const [autoPay, setAutoPayState] = useState(getAutoPay)
  const [transactions, setTransactions] = useState(getWalletTransactions)
  const [subs, setSubs] = useState(getSubscriptions)
  const [showTopUp, setShowTopUp] = useState(false)
  const [showSubscribe, setShowSubscribe] = useState(false)
  const [topUpAmount, setTopUpAmount] = useState("")
  const [topUpMethod, setTopUpMethod] = useState("mobile_money")
  const [subZone, setSubZone] = useState("")
  const [subPlan, setSubPlan] = useState<"weekly" | "monthly">("weekly")

  useEffect(() => {
    setBalance(getWalletBalance())
    setTransactions(getWalletTransactions())
  }, [refreshKey])

  if (!isAuthenticated) {
    return (
      <Card>
        <CardContent className="py-16 text-center space-y-3">
          <LogInIcon className="mx-auto size-10 text-muted-foreground" />
          <p className="text-muted-foreground">Sign in to access your wallet and saved payment balance</p>
          <Button variant="outline" onClick={() => (window.location.href = "/login")}><LogInIcon className="mr-1.5 size-4" /> Sign In</Button>
        </CardContent>
      </Card>
    )
  }

  const handleTopUp = () => {
    const amt = parseInt(topUpAmount)
    if (!amt || amt <= 0) return
    const topUp = topUpWallet(amt, topUpMethod.replace(/_/g, " "))
    setBalance(topUp.balance)
    setTransactions(getWalletTransactions())
    onWalletChange?.(topUp.balance)
    setShowTopUp(false)
    setTopUpAmount("")
    toast.success(`${formatCurrencyFull(amt, country)} added to wallet!`)
  }

  const handleSubscribe = () => {
    const zone = zones.find((z) => z.id === subZone)
    const prices = SUBSCRIPTION_PRICES[subZone]
    if (!zone || !prices) return
    const amount = prices[subPlan]
    const start = new Date()
    const end = new Date(start)
    if (subPlan === "weekly") end.setDate(end.getDate() + 7)
    else end.setMonth(end.getMonth() + 1)

    const walletSpend = spendWallet(amount, `${subPlan} subscription — ${zone.name}`, "subscription")
    if (!walletSpend.success) { toast.error("Insufficient wallet balance"); return }
    setBalance(walletSpend.balance)
    onWalletChange?.(walletSpend.balance)

    const sub = { id: `ps-${Date.now()}`, zoneId: zone.id, zoneName: zone.name, plan: subPlan, amount, startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10), status: "active" as const }
    addSubscription(sub)
    setSubs(getSubscriptions())
    setTransactions(getWalletTransactions())

    setShowSubscribe(false)
    setSubZone("")
    toast.success(`Subscribed to ${zone.name}!`)
  }

  const toggleAutoPay = (enabled: boolean) => {
    setAutoPay(enabled)
    setAutoPayState(enabled)
    toast.success(enabled ? "Auto-pay enabled" : "Auto-pay disabled")
  }

  const activeSubs = subs.filter((s) => s.status === "active")
  const quickAmounts = [10000, 20000, 50000, 100000]

  return (
    <div className="space-y-6">
      {/* Balance card */}
      <Card className="border-portal-primary/20 bg-gradient-to-br from-portal-primary/5 to-transparent">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-portal-primary/10">
              <WalletIcon className="size-7 text-portal-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Wallet Balance</p>
              <p className="text-3xl font-bold">{formatCurrencyFull(balance, country)}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <Button className="bg-portal-primary hover:bg-portal-primary-hover text-white" onClick={() => setShowTopUp(true)}>
              <PlusIcon className="mr-1.5 size-4" /> Top Up
            </Button>
            <div className="flex items-center gap-2">
              <Switch checked={autoPay} onCheckedChange={toggleAutoPay} />
              <Label className="text-xs flex items-center gap-1"><ZapIcon className="size-3" /> Auto-pay parking tickets</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscriptions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Parking Subscriptions</h3>
          <Button variant="outline" size="sm" onClick={() => setShowSubscribe(true)}>
            <PlusIcon className="mr-1 size-3.5" /> Subscribe to Zone
          </Button>
        </div>
        {activeSubs.length === 0 ? (
          <Card><CardContent className="py-8 text-center text-sm text-muted-foreground">No active subscriptions — subscribe to a zone for flat-rate parking</CardContent></Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {activeSubs.map((sub) => (
              <Card key={sub.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900/30"><ShieldCheckIcon className="size-4 text-purple-600" /></div>
                      <div>
                        <p className="font-semibold text-sm">{sub.zoneName}</p>
                        <p className="text-xs text-muted-foreground capitalize">{sub.plan} · {formatCurrencyFull(sub.amount, country)}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-emerald-600 border-emerald-200">Active</Badge>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                    <CalendarIcon className="size-3" /> {sub.startDate} → {sub.endDate}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Transaction history */}
      <div>
        <h3 className="font-semibold mb-3">Transaction History</h3>
        {transactions.length === 0 ? (
          <Card><CardContent className="py-8 text-center text-sm text-muted-foreground">No transactions yet</CardContent></Card>
        ) : (
          <div className="space-y-2">
            {transactions.map((tx) => {
              const isCredit = tx.amount > 0
              return (
                <Card key={tx.id}>
                  <CardContent className="flex items-center gap-3 p-3">
                    <div className={`flex size-8 items-center justify-center rounded-lg ${isCredit ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-red-100 dark:bg-red-900/30"}`}>
                      {isCredit ? <ArrowDownIcon className="size-4 text-emerald-600" /> : <ArrowUpIcon className="size-4 text-red-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{tx.description}</p>
                      <p className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
                    </div>
                    <span className={`font-bold text-sm ${isCredit ? "text-emerald-600" : "text-red-600"}`}>
                      {isCredit ? "+" : ""}{formatCurrencyFull(Math.abs(tx.amount), country)}
                    </span>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Top-up dialog */}
      <Dialog open={showTopUp} onOpenChange={setShowTopUp}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Top Up Wallet</DialogTitle>
            <DialogDescription>Add funds for permits, licenses, parking, property, and other payments</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((amt) => (
                <Button key={amt} variant={topUpAmount === String(amt) ? "default" : "outline"} size="sm" onClick={() => setTopUpAmount(String(amt))}>
                  {formatCurrencyFull(amt, country)}
                </Button>
              ))}
            </div>
            <div>
              <Label>Custom Amount</Label>
              <Input type="number" placeholder="Enter amount" value={topUpAmount} onChange={(e) => setTopUpAmount(e.target.value)} />
            </div>
            <div>
              <Label>Payment Method</Label>
              <RadioGroup value={topUpMethod} onValueChange={setTopUpMethod} className="grid grid-cols-2 gap-3 mt-2">
                {[
                  { value: "mobile_money", label: "Mobile Money", icon: SmartphoneIcon },
                  { value: "card", label: "Card", icon: CreditCardIcon },
                ].map((m) => (
                  <label key={m.value} className={`flex flex-col items-center gap-2 rounded-lg border p-3 cursor-pointer transition-all ${topUpMethod === m.value ? "border-portal-primary bg-portal-primary/5" : "hover:border-portal-primary/30"}`}>
                    <RadioGroupItem value={m.value} className="sr-only" />
                    <m.icon className="size-5" /><span className="text-xs">{m.label}</span>
                  </label>
                ))}
              </RadioGroup>
            </div>
            <Button className="w-full bg-portal-primary hover:bg-portal-primary-hover text-white" disabled={!topUpAmount || parseInt(topUpAmount) <= 0} onClick={handleTopUp}>
              Top Up {topUpAmount ? formatCurrencyFull(parseInt(topUpAmount) || 0, country) : ""}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Subscribe dialog */}
      <Dialog open={showSubscribe} onOpenChange={setShowSubscribe}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Subscribe to Zone</DialogTitle>
            <DialogDescription>Get flat-rate parking — tickets in this zone are auto-covered</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Parking Zone</Label>
              <Select value={subZone} onValueChange={setSubZone}>
                <SelectTrigger><SelectValue placeholder="Select a zone" /></SelectTrigger>
                <SelectContent>
                  {zones.filter((z) => z.coordinates && SUBSCRIPTION_PRICES[z.id]).map((z) => (
                    <SelectItem key={z.id} value={z.id}>{z.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {subZone && SUBSCRIPTION_PRICES[subZone] && (
              <>
                <div>
                  <Label>Plan</Label>
                  <RadioGroup value={subPlan} onValueChange={(v) => setSubPlan(v as "weekly" | "monthly")} className="grid grid-cols-2 gap-3 mt-2">
                    {(["weekly", "monthly"] as const).map((plan) => (
                      <label key={plan} className={`flex flex-col items-center gap-1 rounded-lg border p-4 cursor-pointer transition-all ${subPlan === plan ? "border-portal-primary bg-portal-primary/5" : "hover:border-portal-primary/30"}`}>
                        <RadioGroupItem value={plan} className="sr-only" />
                        <span className="text-sm font-semibold capitalize">{plan}</span>
                        <span className="text-lg font-bold">{formatCurrencyFull(SUBSCRIPTION_PRICES[subZone][plan], country)}</span>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
                <div className="rounded-lg bg-muted p-3 text-sm space-y-1">
                  <div className="flex justify-between"><span>Zone</span><span>{zones.find((z) => z.id === subZone)?.name}</span></div>
                  <div className="flex justify-between"><span>Plan</span><span className="capitalize">{subPlan}</span></div>
                  <div className="flex justify-between font-bold"><span>Cost</span><span>{formatCurrencyFull(SUBSCRIPTION_PRICES[subZone][subPlan], country)}</span></div>
                  <div className="flex justify-between text-xs text-muted-foreground"><span>Wallet Balance</span><span>{formatCurrencyFull(balance, country)}</span></div>
                </div>
                <Button className="w-full bg-portal-primary hover:bg-portal-primary-hover text-white" onClick={handleSubscribe} disabled={balance < SUBSCRIPTION_PRICES[subZone][subPlan]}>
                  {balance < SUBSCRIPTION_PRICES[subZone][subPlan] ? "Insufficient Balance" : "Subscribe"}
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
