import { createFileRoute, Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getLicenseTypes } from "@/data/licenses"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import {
  ArrowRightIcon,
  SearchIcon,
  ClockIcon,
  FileTextIcon,
  FlagIcon,
  SparklesIcon,
  LandmarkIcon,
  HardHatIcon,
  CarIcon,
  SignpostIcon,
} from "lucide-react"
import { useState } from "react"
import { BackButton } from "@/components/shared/back-button"

export const Route = createFileRoute("/portal/permits/")({ component: PermitCatalog })

const iconMap: Record<string, React.ElementType> = {
  "lt-004": FlagIcon,
  "lt-005": SparklesIcon,
  "lt-006": SignpostIcon,
  "lt-009": LandmarkIcon,
  "lt-010": HardHatIcon,
  "lt-012": CarIcon,
}

const frequencyLabel: Record<string, string> = {
  annual: "Renews yearly",
  quarterly: "Renews every 3 months",
  monthly: "Renews monthly",
  "one-time": "One-time",
  event: "Per event",
}

function PermitCatalog() {
  const { country } = useAuth()
  const types = getLicenseTypes().filter((t) => t.category === "permit")
  const [search, setSearch] = useState("")

  const filtered = types.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-2xl font-bold tracking-tight">Available Permits</h1>
          </div>
            <p className="text-sm text-muted-foreground mt-1">Browse and apply for permits — no login required</p>
          </div>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search permits..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-portal-primary/30 transition-all"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <SearchIcon className="size-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No permits match "{search}"</p>
            <p className="text-sm mt-1">Try a different search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((type) => {
              const Icon = iconMap[type.id] || FileTextIcon
              const fee = type.feeType === "fixed"
                ? formatCurrencyFull(type.fixedFee ?? 0, country)
                : "Based on project value"

              return (
                <Link
                  key={type.id}
                  to="/portal/permits/apply"
                  search={{ typeId: type.id }}
                  className="group relative flex flex-col rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:border-portal-primary/30 hover:shadow-xl hover:shadow-portal-primary/5 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-primary/30"
                >
                  <div className="h-1 bg-gradient-to-r from-portal-primary/60 via-portal-primary to-portal-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex size-12 items-center justify-center rounded-xl bg-portal-primary/10 transition-colors duration-300 group-hover:bg-portal-primary">
                        <Icon className="size-5 text-portal-primary group-hover:text-white transition-colors duration-300" />
                      </div>
                      <Badge variant="outline" className="border-portal-primary/20 text-portal-primary text-[10px] uppercase tracking-wider font-semibold">
                        {type.frequency}
                      </Badge>
                    </div>

                    <h3 className="text-base font-semibold">{type.name}</h3>
                    <p className="mt-1 text-xl font-bold text-portal-primary">{fee}</p>

                    <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                      <ClockIcon className="size-3" />
                      {frequencyLabel[type.frequency]}
                    </p>

                    <div className="mt-4 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-2">Requirements</p>
                      <div className="flex flex-wrap gap-1.5">
                        {type.attachments.slice(0, 3).map((a) => (
                          <span key={a} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{a}</span>
                        ))}
                        {type.attachments.length > 3 && (
                          <span className="rounded-md bg-portal-primary/10 px-2 py-0.5 text-[11px] font-medium text-portal-primary">+{type.attachments.length - 3} more</span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <div className="flex -space-x-1">
                        {type.processingSteps.slice(0, 4).map((_, i) => (
                          <div key={i} className="size-2 rounded-full bg-portal-primary/30 ring-1 ring-card" />
                        ))}
                      </div>
                      {type.processingSteps.length} steps to approval
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-portal-primary px-4 py-2 text-sm font-medium text-portal-primary-foreground transition-colors group-hover:bg-portal-primary-hover">
                      Apply Now <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
