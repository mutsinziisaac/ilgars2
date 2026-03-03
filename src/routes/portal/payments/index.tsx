import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getPayments } from "@/data/payments"
import { formatCurrencyFull, formatDate } from "@/lib/format"
import type { Payment } from "@/data/types"
import { CheckCircleIcon, CreditCardIcon, SmartphoneIcon, BuildingIcon, WalletIcon, ReceiptTextIcon, HistoryIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/portal/payments/")({ component: PaymentsPage })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

function PaymentsPage() {
  const { isAuthenticated, country } = useAuth()
  const [payRef, setPayRef] = useState("")
  const [payMethod, setPayMethod] = useState("mobile_money")
  const [paid, setPaid] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  const payments = getPayments({ country })
  const paymentAmount = 150000

  const columns: Column<Payment>[] = [
    { key: "referenceNumber", header: "Reference", cell: (r) => <span className="font-mono text-xs">{r.referenceNumber}</span>, sortable: true },
    { key: "payerName", header: "Payer", sortable: true },
    { key: "amount", header: "Amount", cell: (r) => formatCurrencyFull(r.amount, country), sortable: true },
    { key: "type", header: "Type", cell: (r) => <span className="capitalize">{r.type.replace(/_/g, " ")}</span> },
    { key: "method", header: "Method", cell: (r) => <span className="capitalize">{r.method.replace(/_/g, " ")}</span> },
    { key: "date", header: "Date", cell: (r) => formatDate(r.date), sortable: true },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status === "completed" ? "paid" : r.status} /> },
  ]

  if (paid) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-portal-primary/10">
          <CheckCircleIcon className="size-7 text-portal-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Payment Successful!</h1>
        <p className="text-muted-foreground text-sm">Your transaction has been processed and a receipt is available below.</p>
        <Card className="border-border/60 shadow-sm overflow-hidden">
          <div className="h-0.5 bg-portal-primary" />
          <CardContent className="p-5 text-sm text-left space-y-3">
            <div className="flex justify-between"><span className="text-muted-foreground">Receipt</span><span className="font-mono font-bold text-portal-primary">RCP-{Date.now().toString(36).toUpperCase()}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Reference</span><span className="font-medium">{payRef}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Amount</span><span className="font-bold">{formatCurrencyFull(paymentAmount, country)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Method</span><span className="capitalize font-medium">{payMethod.replace(/_/g, " ")}</span></div>
          </CardContent>
        </Card>
        <Button className={BTN} onClick={() => { setPaid(false); setPayRef("") }}>Make Another Payment</Button>
      </div>
    )
  }

  const methods = [
    { value: "mobile_money", label: "Mobile Money", icon: SmartphoneIcon },
    { value: "bank_transfer", label: "Bank Transfer", icon: BuildingIcon },
    { value: "card", label: "Card", icon: CreditCardIcon },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-portal-primary/10">
            <WalletIcon className="size-5 text-portal-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
            <p className="text-muted-foreground text-sm">Pay bills, view receipts, and track payment history</p>
          </div>
        </div>
      </div>

      {/* Quick stats for authenticated users */}
      {isAuthenticated && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Paid", value: formatCurrencyFull(payments.filter(p => p.status === "completed").reduce((s, p) => s + p.amount, 0), country), icon: ReceiptTextIcon },
            { label: "Pending", value: formatCurrencyFull(payments.filter(p => p.status === "pending").reduce((s, p) => s + p.amount, 0), country), icon: HistoryIcon },
            { label: "Transactions", value: String(payments.length), icon: CreditCardIcon },
          ].map((stat) => (
            <Card key={stat.label} className="border-border/60">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-portal-primary/10">
                  <stat.icon className="size-5 text-portal-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-bold tracking-tight">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="group relative overflow-hidden border-border/60 shadow-sm">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-portal-primary" />
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Pay Now</CardTitle>
          <p className="text-muted-foreground text-sm">Enter a reference or bill number to make a payment — no login required</p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-1.5">
            <Label>Reference / Bill Number</Label>
            <Input value={payRef} onChange={(e) => setPayRef(e.target.value)} placeholder="Enter reference number" className="focus-visible:ring-portal-primary/40" />
          </div>
          {payRef && (
            <>
              <div className="rounded-lg bg-portal-primary/[0.03] border border-portal-primary/10 p-4 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Amount Due</span><span className="font-bold text-portal-primary">{formatCurrencyFull(paymentAmount, country)}</span></div>
              </div>
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <RadioGroup value={payMethod} onValueChange={setPayMethod} className="grid grid-cols-3 gap-3">
                  {methods.map((m) => (
                    <label key={m.value} className={`flex flex-col items-center gap-2 rounded-lg border p-4 cursor-pointer transition-all duration-200 ${payMethod === m.value ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10" : "hover:bg-muted/50 hover:border-portal-primary/30"}`}>
                      <RadioGroupItem value={m.value} className="sr-only" />
                      <m.icon className={`size-5 ${payMethod === m.value ? "text-portal-primary" : "text-muted-foreground"}`} />
                      <span className="text-xs font-medium">{m.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              <Button className={`w-full ${BTN}`} onClick={() => { toast.success("Processing payment..."); setTimeout(() => setPaid(true), 500) }}>
                Pay {formatCurrencyFull(paymentAmount, country)}
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {isAuthenticated && (
        <Card className="border-border/60 shadow-sm overflow-hidden">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Payment History</CardTitle>
              <Button variant="outline" size="sm" className="border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5" onClick={() => setShowHistory(!showHistory)}>
                {showHistory ? "Hide" : "Show"} History
              </Button>
            </div>
          </CardHeader>
          {showHistory && (
            <CardContent>
              <DataTable data={payments.slice(0, 20)} columns={columns} searchable searchPlaceholder="Search payments..." />
            </CardContent>
          )}
        </Card>
      )}

      {!isAuthenticated && (
        <Card className="border-border/60 border-dashed">
          <CardContent className="p-8 text-center space-y-3">
            <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-portal-primary/10">
              <HistoryIcon className="size-5 text-portal-primary" />
            </div>
            <p className="text-muted-foreground text-sm">Sign in to view your payment history and transaction records</p>
            <Button variant="outline" className="border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5" onClick={() => window.location.href = "/login"}>Sign In</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
