import { useMemo, useState } from "react"
import { BusFrontIcon, CarFrontIcon, CalendarIcon, MapPinnedIcon, PrinterIcon, ShieldCheckIcon } from "lucide-react"
import { toast } from "sonner"
import { BusTaxiParkMap } from "@/components/shared/bus-taxi-park-map"
import { PaymentForm, type PaymentResult } from "@/components/shared/payment-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import {
  addBusTaxiSubscription,
  getBusTaxiSubscriptions,
  getWalletBalance,
  spendWallet,
} from "@/data/parking"
import type { BusTaxiPark } from "@/data/types"

const MONTH_PRESETS = [1, 3, 6, 12]

const parkTypeMeta = {
  bus: { label: "Bus Park", icon: BusFrontIcon, accent: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
  taxi: { label: "Taxi Park", icon: CarFrontIcon, accent: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
  mixed: { label: "Bus & Taxi Park", icon: MapPinnedIcon, accent: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300" },
} as const

function addMonths(start: Date, months: number) {
  const end = new Date(start)
  end.setMonth(end.getMonth() + months)
  end.setDate(end.getDate() - 1)
  return end
}

export function BusTaxiSubscriptionSection({ parks }: { parks: BusTaxiPark[] }) {
  const { country, isAuthenticated } = useAuth()
  const [selectedPark, setSelectedPark] = useState<BusTaxiPark | null>(parks[0] ?? null)
  const [months, setMonths] = useState("1")
  const [walletBalance, setWalletBalance] = useState(getWalletBalance)
  const [subscriptions, setSubscriptions] = useState(getBusTaxiSubscriptions)
  const [receipt, setReceipt] = useState<{
    subscriptionNumber: string
    startDate: string
    endDate: string
    purchasedAtDate: string
    purchasedAtTime: string
    payment: PaymentResult
    park: BusTaxiPark
    months: number
    total: number
  } | null>(null)

  const monthCount = Math.max(1, Number.parseInt(months || "1", 10) || 1)
  const total = selectedPark ? selectedPark.monthlyRate * monthCount : 0
  const activeSubscriptions = useMemo(
    () => subscriptions.filter((subscription) => subscription.status === "active"),
    [subscriptions],
  )

  const handleSubscribe = (payment: PaymentResult) => {
    if (!selectedPark) return
    if (!isAuthenticated) {
      toast.error("Sign in to subscribe to a park")
      return
    }

    const start = new Date()
    const end = addMonths(start, monthCount)
    const subscriptionNumber = `BTP-${Date.now().toString(36).toUpperCase()}`
    addBusTaxiSubscription({
      id: `btps-${Date.now()}`,
      parkId: selectedPark.id,
      parkName: selectedPark.name,
      parkType: selectedPark.type,
      months: monthCount,
      amount: total,
      startDate: start.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
      status: "active",
    })

    setWalletBalance(payment.walletBalanceAfter ?? getWalletBalance())
    setSubscriptions(getBusTaxiSubscriptions())
    setReceipt({
      subscriptionNumber,
      startDate: start.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
      purchasedAtDate: start.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      purchasedAtTime: start.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
      payment,
      park: selectedPark,
      months: monthCount,
      total,
    })
    toast.success(`Subscription activated for ${selectedPark.name}`)
  }

  if (!parks.length) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          No bus or taxi parks are configured for this country.
        </CardContent>
      </Card>
    )
  }

  if (receipt) {
    return (
      <div className="mx-auto max-w-xs py-8 space-y-3">
        <div className="relative overflow-hidden rounded-sm bg-white text-gray-900 shadow-xl" style={{ fontFamily: "'Courier New', Courier, monospace" }}>
          <div className="h-3 bg-[repeating-conic-gradient(oklch(0.92_0.01_0)_0%_25%,transparent_0%_50%)_0_0/8px_8px]" />
          <div className="space-y-3 px-5 py-4">
            <div className="space-y-1 text-center">
              <img src="/mozambique.png" alt="" className="mx-auto size-12 object-contain" />
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gray-500">Local Government Authority</p>
              <p className="text-sm font-extrabold uppercase tracking-wider">Park Subscription Receipt</p>
              <div className="flex items-center justify-center gap-1.5">
                <div className="h-px flex-1 bg-gray-300" />
                <div className="size-1 rotate-45 bg-[oklch(0.52_0.17_155)]" />
                <div className="h-px flex-1 bg-gray-300" />
              </div>
            </div>

            <div className="rounded border border-dashed border-gray-300 py-1.5 text-center">
              <p className="text-[0.5rem] uppercase tracking-wider text-gray-400">Subscription No.</p>
              <p className="text-sm font-extrabold tracking-widest text-[oklch(0.52_0.17_155)]">{receipt.subscriptionNumber}</p>
            </div>

            <div className="space-y-1.5 text-[0.7rem]">
              <ReceiptRow label="PARK" value={receipt.park.name} />
              <ReceiptRow label="PARK CODE" value={receipt.park.code} />
              <ReceiptRow label="TYPE" value={parkTypeMeta[receipt.park.type].label} bold />
              <ReceiptRow label="DISTRICT" value={receipt.park.district} />
              <ReceiptRow label="DURATION" value={`${receipt.months} month(s)`} />
              <ReceiptRow label="RATE" value={`${formatCurrencyFull(receipt.park.monthlyRate, country)}/month`} />
              <div className="my-1 border-t border-dashed border-gray-300" />
              <ReceiptRow label="DATE" value={receipt.purchasedAtDate} />
              <ReceiptRow label="TIME" value={receipt.purchasedAtTime} />
              <ReceiptRow label="VALID FROM" value={receipt.startDate} />
              <ReceiptRow label="VALID UNTIL" value={receipt.endDate} bold />
              <ReceiptRow label="PAYMENT" value={formatPaymentMethod(receipt.payment)} />
              <div className="my-1 border-t border-dashed border-gray-300" />
              <div className="flex items-baseline justify-between">
                <span className="uppercase tracking-wider text-gray-500">TOTAL PAID</span>
                <span className="text-base font-extrabold">{formatCurrencyFull(receipt.total, country)}</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 pt-1">
              <DummyQR seed={receipt.subscriptionNumber} size={64} />
              <p className="text-[0.5rem] text-gray-400">Scan for verification</p>
            </div>

            <div className="space-y-0.5 pt-1 text-center">
              <div className="flex items-center justify-center gap-1.5">
                <div className="h-px flex-1 bg-gray-300" />
                <div className="size-1 rotate-45 bg-[oklch(0.52_0.17_155)]" />
                <div className="h-px flex-1 bg-gray-300" />
              </div>
              <p className="text-[0.5rem] uppercase tracking-wider text-gray-400">Display on dashboard</p>
              <p className="text-[0.5rem] text-gray-400">Powered by ILGARS</p>
            </div>
          </div>
          <div className="h-3 rotate-180 bg-[repeating-conic-gradient(oklch(0.92_0.01_0)_0%_25%,transparent_0%_50%)_0_0/8px_8px]" />
        </div>

        <div className="flex justify-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 border-portal-primary/25 text-xs text-portal-primary hover:bg-portal-primary/5">
            <PrinterIcon className="size-3" /> Print
          </Button>
          <Button
            className="gap-1.5 bg-portal-primary text-xs text-portal-primary-foreground hover:!bg-portal-primary-hover"
            size="sm"
            onClick={() => setReceipt(null)}
          >
            Buy Another
          </Button>
        </div>
      </div>
    )
  }

  const meta = selectedPark ? parkTypeMeta[selectedPark.type] : null
  const availableBays = selectedPark ? selectedPark.capacity - selectedPark.occupied : 0

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Maputo Park Selection</CardTitle>
              <CardDescription>Select a taxi or bus park directly from the map to subscribe by month.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-[440px] overflow-hidden rounded-xl border">
                <BusTaxiParkMap parks={parks} selectedParkId={selectedPark?.id ?? null} onSelectPark={setSelectedPark} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {parks.map((park) => {
                  const active = selectedPark?.id === park.id
                  const itemMeta = parkTypeMeta[park.type]
                  const Icon = itemMeta.icon
                  return (
                    <button
                      key={park.id}
                      type="button"
                      onClick={() => setSelectedPark(park)}
                      className={`rounded-xl border p-3 text-left transition-all ${active ? "border-portal-primary bg-portal-primary/5 shadow-sm" : "hover:border-portal-primary/30"}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className={`rounded-lg p-2 ${itemMeta.accent}`}>
                          <Icon className="size-4" />
                        </div>
                        <Badge variant="outline">{park.code}</Badge>
                      </div>
                      <p className="mt-3 text-sm font-semibold">{park.name}</p>
                      <p className="text-xs text-muted-foreground">{park.district}, Maputo</p>
                      <p className="mt-2 text-xs font-medium">{formatCurrencyFull(park.monthlyRate, country)}/month</p>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Active Park Subscriptions</h3>
              <Badge variant="secondary">{activeSubscriptions.length} active</Badge>
            </div>
            {activeSubscriptions.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-sm text-muted-foreground">
                  No active bus or taxi park subscriptions yet.
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {activeSubscriptions.map((subscription) => {
                  const itemMeta = parkTypeMeta[subscription.parkType]
                  const Icon = itemMeta.icon
                  return (
                    <Card key={subscription.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className={`rounded-lg p-2 ${itemMeta.accent}`}>
                              <Icon className="size-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold">{subscription.parkName}</p>
                              <p className="text-xs text-muted-foreground">{subscription.months} month subscription</p>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-emerald-200 text-emerald-600">Active</Badge>
                        </div>
                        <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                          <CalendarIcon className="size-3" />
                          {subscription.startDate} to {subscription.endDate}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div>
          <Card className={`transition-all ${selectedPark ? "border-portal-primary/30 shadow-md" : ""}`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Bus/Taxi Park Subscription</CardTitle>
              <CardDescription>
                {selectedPark ? selectedPark.name : "Choose a park on the map to continue"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedPark && meta && (
                <>
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-muted/70 p-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge className={meta.accent}>{meta.label}</Badge>
                        <span className="text-xs text-muted-foreground">{selectedPark.code}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{selectedPark.district}, Maputo</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Monthly rate</p>
                      <p className="font-semibold">{formatCurrencyFull(selectedPark.monthlyRate, country)}</p>
                    </div>
                  </div>

              <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span>Park occupancy</span>
                      <span>{selectedPark.occupied}/{selectedPark.capacity}</span>
                    </div>
                    <Progress value={(selectedPark.occupied / selectedPark.capacity) * 100} className="h-2 [&>div]:bg-green-600" />
                    <p className="mt-1 text-xs text-muted-foreground">{availableBays} bays currently available</p>
                  </div>
                </>
              )}

              <div>
                <p className="text-sm font-medium">Months to subscribe</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MONTH_PRESETS.map((preset) => (
                    <Button
                      key={preset}
                      type="button"
                      size="sm"
                      variant={monthCount === preset ? "default" : "outline"}
                      className={monthCount === preset ? "bg-portal-primary text-white hover:bg-portal-primary-hover" : ""}
                      onClick={() => setMonths(String(preset))}
                    >
                      {preset} {preset === 1 ? "month" : "months"}
                    </Button>
                  ))}
                </div>
              </div>

              {selectedPark && (
                <div className="rounded-xl bg-muted p-4 text-sm space-y-2">
                  <div className="flex justify-between">
                    <span>Park</span>
                    <span className="font-medium">{selectedPark.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly charge</span>
                    <span>{formatCurrencyFull(selectedPark.monthlyRate, country)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration</span>
                    <span>{monthCount} {monthCount === 1 ? "month" : "months"}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span>{formatCurrencyFull(total, country)}</span>
                  </div>
                </div>
              )}

              {!isAuthenticated && (
                <div className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
                  Sign in to activate a subscription.
                </div>
              )}

              {selectedPark && isAuthenticated && (
                <PaymentForm
                  amount={total}
                  country={country}
                  description={`${monthCount} month subscription — ${selectedPark.name}`}
                  accentClassName="bg-portal-primary text-white hover:!bg-portal-primary-hover"
                  onComplete={handleSubscribe}
                />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function formatPaymentMethod(payment: PaymentResult) {
  if (payment.method === "wallet") return "Wallet"
  if (payment.method === "mobile_money") return payment.provider ? `Mobile Money (${payment.provider})` : "Mobile Money"
  if (payment.method === "bank") return payment.bank ? `Bank Transfer (${payment.bank})` : "Bank Transfer"
  if (payment.method === "pay_later") return "Pay Later"
  return payment.method
}

function ReceiptRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="uppercase tracking-wider text-gray-500">{label}</span>
      <span className={`text-right ${bold ? "font-extrabold" : "font-bold"}`}>{value}</span>
    </div>
  )
}

function DummyQR({ seed, size = 48 }: { seed: string; size?: number }) {
  const grid = 21
  const cell = size / grid
  let h = 0
  for (let i = 0; i < seed.length; i++) h = ((h << 5) - h + seed.charCodeAt(i)) | 0
  const cells: { x: number; y: number }[] = []
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const inFinder = (r < 7 && c < 7) || (r < 7 && c >= grid - 7) || (r >= grid - 7 && c < 7)
      if (inFinder) {
        const or2 = r < 7 ? 0 : grid - 7
        const oc = c < 7 ? 0 : grid - 7
        const lr = r - or2
        const lc = c - oc
        if (lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4)) cells.push({ x: c, y: r })
      } else {
        h = ((h << 5) - h + r * grid + c) | 0
        if ((h >>> 0) % 3 !== 0) cells.push({ x: c, y: r })
      }
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-sm bg-white p-1">
      <rect width={size} height={size} fill="white" />
      {cells.map((square, index) => (
        <rect
          key={`${square.x}-${square.y}-${index}`}
          x={square.x * cell}
          y={square.y * cell}
          width={cell}
          height={cell}
          fill="#111827"
        />
      ))}
    </svg>
  )
}
