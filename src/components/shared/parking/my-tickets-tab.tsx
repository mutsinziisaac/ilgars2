import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import { canAffordWithWallet, getIssuedTickets, getWalletBalance, spendWallet, updateTicketStatus } from "@/data/parking"
import { formatCurrencyFull, formatDateTime } from "@/lib/format"
import type { IssuedTicket, IssuedTicketStatus } from "@/data/types"
import { AlertCircleIcon, CheckCircleIcon, ClockIcon, CreditCardIcon, SmartphoneIcon, WalletIcon, ShieldCheckIcon, LogInIcon, CarIcon, MapPinIcon, CalendarIcon } from "lucide-react"
import { toast } from "sonner"

const statusConfig: Record<IssuedTicketStatus, { label: string; color: string; icon: typeof CheckCircleIcon }> = {
  unpaid: { label: "Unpaid", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", icon: AlertCircleIcon },
  paid: { label: "Paid", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400", icon: CheckCircleIcon },
  auto_paid: { label: "Auto-paid by Wallet", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400", icon: WalletIcon },
  overdue: { label: "Overdue", color: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400", icon: ClockIcon },
  subscription_covered: { label: "Covered by Subscription", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400", icon: ShieldCheckIcon },
}

export function MyTicketsTab() {
  const { isAuthenticated, country } = useAuth()
  const [tickets, setTickets] = useState(() => getIssuedTickets(country))
  const [payingTicket, setPayingTicket] = useState<IssuedTicket | null>(null)
  const [payMethod, setPayMethod] = useState("mobile_money")
  const [walletBalance, setWalletBalance] = useState(getWalletBalance)

  if (!isAuthenticated) {
    return (
      <Card>
        <CardContent className="py-16 text-center space-y-3">
          <LogInIcon className="mx-auto size-10 text-muted-foreground" />
          <p className="text-muted-foreground">Sign in to view tickets issued to you</p>
          <Button variant="outline" onClick={() => (window.location.href = "/login")}><LogInIcon className="mr-1.5 size-4" /> Sign In</Button>
        </CardContent>
      </Card>
    )
  }

  const handlePay = () => {
    if (!payingTicket) return
    if (payMethod === "wallet") {
      const walletPayment = spendWallet(payingTicket.amount, `Payment for ${payingTicket.ticketNumber} — ${payingTicket.zoneName}`, "ticket_payment")
      if (!walletPayment.success) {
        toast.error("Insufficient wallet balance")
        setWalletBalance(getWalletBalance())
        return
      }
      setWalletBalance(walletPayment.balance)
    }
    updateTicketStatus(payingTicket.id, "paid")
    setTickets(getIssuedTickets(country))
    setPayingTicket(null)
    toast.success("Ticket paid successfully!")
  }

  const unpaidCount = tickets.filter((t) => t.status === "unpaid" || t.status === "overdue").length

  return (
    <div className="space-y-4">
      {unpaidCount > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 dark:border-red-900/50 dark:bg-red-900/10">
          <AlertCircleIcon className="size-5 text-red-600 shrink-0" />
          <p className="text-sm"><span className="font-semibold">{unpaidCount} unpaid ticket{unpaidCount > 1 ? "s" : ""}</span> — pay now to avoid penalties</p>
        </div>
      )}

      {tickets.length === 0 ? (
        <Card><CardContent className="py-16 text-center"><p className="text-muted-foreground">No tickets issued to you</p></CardContent></Card>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => {
            const cfg = statusConfig[ticket.status]
            const canPay = ticket.status === "unpaid" || ticket.status === "overdue"
            return (
              <Card key={ticket.id} className={`transition-all ${canPay ? "border-red-200/50 dark:border-red-900/30" : ""}`}>
                <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-bold">{ticket.ticketNumber}</span>
                      <Badge className={`${cfg.color} gap-1 text-[11px]`}><cfg.icon className="size-3" />{cfg.label}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{ticket.reason}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><CarIcon className="size-3" /> {ticket.vehicleReg}</span>
                      <span className="flex items-center gap-1"><MapPinIcon className="size-3" /> {ticket.zoneName}</span>
                      <span className="flex items-center gap-1"><CalendarIcon className="size-3" /> {formatDateTime(ticket.issueDate)}</span>
                      <span>👮 {ticket.officerName}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-lg font-bold">{formatCurrencyFull(ticket.amount, country)}</span>
                    {canPay && (
                      <Button size="sm" className="bg-portal-primary hover:bg-portal-primary-hover text-white" onClick={() => setPayingTicket(ticket)}>
                        Pay Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Payment dialog */}
      <Dialog open={!!payingTicket} onOpenChange={(open) => !open && setPayingTicket(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Pay Parking Ticket</DialogTitle>
            <DialogDescription>{payingTicket?.ticketNumber} — {payingTicket?.zoneName}</DialogDescription>
          </DialogHeader>
          {payingTicket && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted p-3 text-sm">
                <div className="flex justify-between"><span>Ticket</span><span className="font-mono">{payingTicket.ticketNumber}</span></div>
                <div className="flex justify-between"><span>Vehicle</span><span>{payingTicket.vehicleReg}</span></div>
                <div className="flex justify-between font-bold mt-1"><span>Amount Due</span><span>{formatCurrencyFull(payingTicket.amount, country)}</span></div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Payment Method</p>
                <RadioGroup value={payMethod} onValueChange={setPayMethod} className="grid grid-cols-3 gap-3">
                  {[
                    { value: "mobile_money", label: "Mobile Money", icon: SmartphoneIcon },
                    { value: "card", label: "Card", icon: CreditCardIcon },
                    { value: "wallet", label: "Wallet", icon: WalletIcon },
                  ].map((m) => (
                    <label key={m.value} className={`flex flex-col items-center gap-2 rounded-lg border p-3 cursor-pointer transition-all ${payMethod === m.value ? "border-portal-primary bg-portal-primary/5" : "hover:border-portal-primary/30"}`}>
                      <RadioGroupItem value={m.value} className="sr-only" />
                      <m.icon className="size-5" /><span className="text-xs">{m.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              {payMethod === "wallet" && (
                <div className="rounded-lg border border-portal-primary/15 bg-portal-primary/[0.04] p-3 text-sm space-y-1">
                  <div className="flex justify-between"><span className="text-muted-foreground">Wallet Balance</span><span className="font-semibold">{formatCurrencyFull(walletBalance, country)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Balance After</span><span className={canAffordWithWallet(payingTicket.amount) ? "font-semibold text-portal-primary" : "font-semibold text-destructive"}>{formatCurrencyFull(Math.max(walletBalance - payingTicket.amount, 0), country)}</span></div>
                </div>
              )}
              <Button className="w-full bg-portal-primary hover:bg-portal-primary-hover text-white" disabled={payMethod === "wallet" && !canAffordWithWallet(payingTicket.amount)} onClick={handlePay}>
                Pay {formatCurrencyFull(payingTicket.amount, country)}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
