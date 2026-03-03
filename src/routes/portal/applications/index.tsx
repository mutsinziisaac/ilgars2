import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getApplications } from "@/data/licenses"
import { getIssuedDocuments } from "@/data/documents"
import { formatDate, formatCurrencyFull } from "@/lib/format"
import { EmptyState } from "@/components/shared/empty-state"
import { FileTextIcon, AlertTriangleIcon, ShieldAlertIcon, ClockIcon } from "lucide-react"

export const Route = createFileRoute("/portal/applications/")({ component: MyApplications })

const LATE_FEE_RATE = 0.5 // 50% late compliance fee
const LATE_FEE_THRESHOLD_DAYS = 60 // 2 months

// Rough renewal fee by description keyword
function estimateRenewalFee(description: string): number {
  const d = description.toLowerCase()
  if (d.includes("trade")) return 500_000
  if (d.includes("concert")) return 500_000
  if (d.includes("food")) return 250_000
  if (d.includes("market")) return 80_000
  if (d.includes("transport") || d.includes("psv")) return 350_000
  if (d.includes("business") || d.includes("operating") || d.includes("permit")) return 450_000
  return 300_000
}

function MyApplications() {
  const { isAuthenticated, country } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <EmptyState
          icon={FileTextIcon}
          title="Sign in to view your applications"
          description="You need to be signed in to see your application history"
          actionLabel="Sign In"
          onAction={() => window.location.href = "/login"}
        />
      </div>
    )
  }

  const apps = getApplications({ country })
  const docs = getIssuedDocuments(country)
  const now = new Date()

  // Categorize documents
  const expiringSoon = docs.filter((d) => {
    if (!d.expiryDate || d.status === "revoked") return false
    const diff = (new Date(d.expiryDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    return diff > 0 && diff <= 60
  })

  const expiredWithFee = docs.filter((d) => {
    if (!d.expiryDate || d.type !== "license" || d.status === "revoked") return false
    const diff = (now.getTime() - new Date(d.expiryDate).getTime()) / (1000 * 60 * 60 * 24)
    return diff >= LATE_FEE_THRESHOLD_DAYS
  }).slice(0, 2)

  const expiredRecent = docs.filter((d) => {
    if (!d.expiryDate || d.status === "revoked") return false
    const diff = (now.getTime() - new Date(d.expiryDate).getTime()) / (1000 * 60 * 60 * 24)
    return diff > 0 && diff < LATE_FEE_THRESHOLD_DAYS
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-8">
      <h1 className="text-2xl font-bold">My Applications & Documents</h1>

      {/* Late compliance fee alerts */}
      {expiredWithFee.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <ShieldAlertIcon className="size-5" />
            <h2 className="font-semibold text-sm">Late Compliance Fee — 50% Surcharge</h2>
          </div>
          {expiredWithFee.map((doc) => {
            const renewalFee = estimateRenewalFee(doc.description)
            const lateFee = Math.round(renewalFee * LATE_FEE_RATE)
            const daysExpired = Math.floor((now.getTime() - new Date(doc.expiryDate!).getTime()) / (1000 * 60 * 60 * 24))
            return (
              <Card key={doc.id} className="border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-sm">{doc.description}</p>
                      <p className="text-xs text-muted-foreground">{doc.documentNumber} · Expired {formatDate(doc.expiryDate!)} ({daysExpired} days ago)</p>
                    </div>
                    <Badge variant="outline" className="border-0 bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400 shrink-0">Expired</Badge>
                  </div>
                  <div className="rounded-md bg-red-100/80 dark:bg-red-900/30 p-2.5 text-xs space-y-1">
                    <div className="flex justify-between"><span className="text-muted-foreground">Renewal fee</span><span>{formatCurrencyFull(renewalFee, country)}</span></div>
                    <div className="flex justify-between text-red-700 dark:text-red-400 font-medium"><span>Late compliance fee (50%)</span><span>+ {formatCurrencyFull(lateFee, country)}</span></div>
                    <div className="border-t border-red-200 dark:border-red-800 pt-1 flex justify-between font-semibold"><span>Total due</span><span>{formatCurrencyFull(renewalFee + lateFee, country)}</span></div>
                  </div>
                  <Button size="sm" className="w-full bg-red-600 hover:bg-red-700 text-white">Renew & Pay Now</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Recently expired (under 2 months — no late fee yet) */}
      {expiredRecent.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
            <ClockIcon className="size-5" />
            <h2 className="font-semibold text-sm">Recently Expired — Renew Before Late Fee Applies</h2>
          </div>
          {expiredRecent.map((doc) => {
            const daysExpired = Math.floor((now.getTime() - new Date(doc.expiryDate!).getTime()) / (1000 * 60 * 60 * 24))
            const daysUntilFee = LATE_FEE_THRESHOLD_DAYS - daysExpired
            return (
              <Card key={doc.id} className="border-orange-200 dark:border-orange-900/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{doc.description}</p>
                    <p className="text-xs text-muted-foreground">{doc.documentNumber} · Expired {formatDate(doc.expiryDate!)}</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400 mt-0.5 font-medium">50% late fee applies in {daysUntilFee} days</p>
                  </div>
                  <Button size="sm" variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-800 dark:text-orange-400">Renew Now</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Expiring soon */}
      {expiringSoon.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <AlertTriangleIcon className="size-5" />
            <h2 className="font-semibold text-sm">Expiring Soon</h2>
          </div>
          {expiringSoon.map((doc) => {
            const daysLeft = Math.ceil((new Date(doc.expiryDate!).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
            return (
              <Card key={doc.id} className="border-amber-200 dark:border-amber-900/50">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{doc.description}</p>
                    <p className="text-xs text-muted-foreground">{doc.documentNumber} · Expires {formatDate(doc.expiryDate!)}</p>
                  </div>
                  <Badge variant="outline" className="border-0 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-400 shrink-0">{daysLeft}d left</Badge>
                  <Button size="sm" variant="outline">Renew</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Applications */}
      <div className="space-y-3">
        <h2 className="font-semibold text-sm text-muted-foreground">Applications</h2>
        {apps.length === 0 ? (
          <EmptyState title="No applications yet" description="Start by browsing available services" actionLabel="Browse Services" onAction={() => window.location.href = "/portal"} />
        ) : (
          apps.map((app) => (
            <Card key={app.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex-1">
                  <p className="font-medium text-sm">{app.typeName}</p>
                  <p className="text-muted-foreground text-xs">{app.referenceNumber} &middot; Submitted {formatDate(app.submittedDate)}</p>
                </div>
                <StatusBadge status={app.status} />
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/portal/licenses/${app.id}`}>View</Link>
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
