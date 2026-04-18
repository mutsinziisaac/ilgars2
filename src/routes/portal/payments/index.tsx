import { createFileRoute } from "@tanstack/react-router"
import { useMemo, useState } from "react"
import { BackButton } from "@/components/shared/back-button"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull, formatDate } from "@/lib/format"
import { getPayments } from "@/data/payments"
import { getWalletBalance, getWalletTransactions, topUpWallet } from "@/data/parking"
import type { Payment, WalletTransaction } from "@/data/types"
import { CreditCardIcon, HistoryIcon, LandmarkIcon, SmartphoneIcon, WalletIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/portal/payments/")({ component: PaymentsPage })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

const topUpMethods = [
  { id: "mpesa", label: "M-Pesa", logo: "/mpesa.png", icon: SmartphoneIcon },
  { id: "emola", label: "e-Mola", logo: "/emola.png", icon: SmartphoneIcon },
  { id: "mkesh", label: "mKesh", logo: "/mkesh.png", icon: SmartphoneIcon },
  { id: "stanbic", label: "Stanbic Bank", logo: "/bank.jpeg", icon: LandmarkIcon },
  { id: "card", label: "Card", logo: null, icon: CreditCardIcon },
] as const

const quickAmounts = [10000, 50000, 100000, 300000]

function PaymentsPage() {
  const { isAuthenticated, country } = useAuth()
  const [walletBalance, setWalletBalance] = useState(getWalletBalance)
  const [walletTransactions, setWalletTransactions] = useState(getWalletTransactions)
  const [topUpAmount, setTopUpAmount] = useState("300000")
  const [topUpMethod, setTopUpMethod] = useState<(typeof topUpMethods)[number]["id"]>("mpesa")

  const payments = getPayments({ country })
  const combinedHistory = useMemo(() => {
    const walletHistory = walletTransactions.map((tx) => ({
      id: tx.id,
      reference: tx.id.toUpperCase(),
      title: tx.description,
      amount: tx.amount,
      method: getWalletMethodLabel(tx),
      status: tx.amount > 0 ? "completed" : "completed",
      date: tx.date,
      source: "wallet" as const,
    }))

    const paymentHistory = payments.slice(0, 20).map((payment) => ({
      id: payment.id,
      reference: payment.referenceNumber,
      title: payment.payerName,
      amount: payment.amount,
      method: payment.method.replace(/_/g, " "),
      status: payment.status,
      date: payment.date,
      source: "payment" as const,
    }))

    return [...walletHistory, ...paymentHistory].sort((a, b) => b.date.localeCompare(a.date))
  }, [payments, walletTransactions])

  const columns: Column<(typeof combinedHistory)[number]>[] = [
    { key: "reference", header: "Reference", cell: (row) => <span className="font-mono text-xs">{row.reference}</span>, sortable: true },
    { key: "title", header: "Description", sortable: true },
    {
      key: "amount",
      header: "Amount",
      cell: (row) => (
        <span className={row.amount >= 0 ? "font-semibold text-emerald-600" : "font-semibold text-foreground"}>
          {row.amount >= 0 ? "+" : "-"}{formatCurrencyFull(Math.abs(row.amount), country)}
        </span>
      ),
      sortable: true,
    },
    { key: "method", header: "Method", cell: (row) => <span className="capitalize">{row.method}</span> },
    { key: "date", header: "Date", cell: (row) => formatDate(row.date), sortable: true },
    { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status === "completed" ? "paid" : row.status} /> },
  ]

  const selectedMethod = topUpMethods.find((method) => method.id === topUpMethod) ?? topUpMethods[0]
  const amountValue = Number.parseInt(topUpAmount || "0", 10) || 0

  const handleTopUp = () => {
    if (!amountValue || amountValue <= 0) return
    const result = topUpWallet(amountValue, selectedMethod.label)
    setWalletBalance(result.balance)
    setWalletTransactions(getWalletTransactions())
    toast.success(`${formatCurrencyFull(amountValue, country)} added to wallet`)
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <Card className="border-border/60 border-dashed">
          <CardContent className="space-y-4 p-10 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-portal-primary/10">
              <WalletIcon className="size-6 text-portal-primary" />
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
              <p className="text-sm text-muted-foreground">Sign in to access your wallet and payment history.</p>
            </div>
            <Button className={BTN} onClick={() => (window.location.href = "/login")}>Sign In</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
          </div>
          <p className="text-sm text-muted-foreground">Top up your wallet and review payment history.</p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.45fr]">
          <Card className="overflow-hidden border-border/60 shadow-sm">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <WalletIcon className="size-5 text-portal-primary" />
                Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="rounded-2xl border border-portal-primary/15 bg-gradient-to-br from-portal-primary/[0.08] via-background to-background p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Available Balance</p>
                <p className="mt-3 text-4xl font-bold tracking-tight">{formatCurrencyFull(walletBalance, country)}</p>
                <p className="mt-2 text-sm text-muted-foreground">Ready for permits, transport, parking, property, and other portal payments.</p>
              </div>

              <div className="space-y-3">
                <Label>Top up amount</Label>
                <div className="flex flex-wrap gap-2">
                  {quickAmounts.map((amount) => (
                    <Button
                      key={amount}
                      type="button"
                      size="sm"
                      variant={topUpAmount === String(amount) ? "default" : "outline"}
                      className={topUpAmount === String(amount) ? BTN : ""}
                      onClick={() => setTopUpAmount(String(amount))}
                    >
                      {formatCurrencyFull(amount, country)}
                    </Button>
                  ))}
                </div>
                <Input
                  type="number"
                  value={topUpAmount}
                  onChange={(event) => setTopUpAmount(event.target.value)}
                  placeholder="Enter top-up amount"
                />
              </div>

              <div className="space-y-3">
                <Label>Top up method</Label>
                <div className="grid gap-3">
                  {topUpMethods.map((method) => {
                    const active = topUpMethod === method.id
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setTopUpMethod(method.id)}
                        className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all ${active ? "border-portal-primary bg-portal-primary/5 shadow-sm shadow-portal-primary/10" : "hover:border-portal-primary/30 hover:bg-muted/40"}`}
                      >
                        <div className="flex h-11 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white px-2 py-1">
                          {method.logo ? <img src={method.logo} alt={method.label} className="max-h-full max-w-full object-contain" /> : <method.icon className="size-5 text-muted-foreground" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">{method.label}</p>
                          <p className="text-xs text-muted-foreground">{method.id === "stanbic" ? "Direct bank top-up" : method.id === "card" ? "Visa or Mastercard" : "Instant mobile wallet top-up"}</p>
                        </div>
                        <div className={`size-4 rounded-full border-2 ${active ? "border-portal-primary bg-portal-primary" : "border-muted-foreground/30"}`}>
                          {active && <span className="block size-full rounded-full ring-2 ring-white ring-inset" />}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <Button className={`w-full ${BTN}`} onClick={handleTopUp} disabled={amountValue <= 0}>
                Top Up {amountValue > 0 ? formatCurrencyFull(amountValue, country) : ""}
              </Button>
            </CardContent>
          </Card>

          <Card className="overflow-hidden border-border/60 shadow-sm">
            <CardHeader className="border-b pb-4">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <HistoryIcon className="size-5 text-portal-primary" />
                Payment History
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <DataTable
                data={combinedHistory}
                columns={columns}
                searchable
                searchPlaceholder="Search by reference, description, or method..."
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function getWalletMethodLabel(transaction: WalletTransaction) {
  const match = transaction.description.match(/via (.+)$/i)
  return match?.[1] ?? "wallet"
}
