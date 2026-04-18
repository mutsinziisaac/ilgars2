import { createFileRoute, Link } from "@tanstack/react-router"
import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getApplications } from "@/data/licenses"
import { formatDate } from "@/lib/format"
import { BackButton } from "@/components/shared/back-button"
import { cn } from "@/lib/utils"
import { FileTextIcon, SearchIcon, ArrowRightIcon, InboxIcon, UserIcon } from "lucide-react"

export const Route = createFileRoute("/portal/applications/")({ component: MyApplications })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

const filters = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
]

function statusGroup(status: string) {
  if (["submitted", "under_review", "inspection_scheduled", "inspection_complete", "payment_pending", "draft"].includes(status)) return "pending"
  if (["approved", "issued"].includes(status)) return "approved"
  if (["rejected", "revoked", "expired"].includes(status)) return "rejected"
  return "pending"
}

function MyApplications() {
  const { isAuthenticated, country } = useAuth()
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-muted/40">
        <div className="mx-auto max-w-md px-4 py-20 text-center space-y-6">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-portal-primary/10">
            <UserIcon className="size-8 text-portal-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">Sign in to view applications</h1>
            <p className="text-muted-foreground text-sm">You need to be signed in to see your application history.</p>
          </div>
          <Button className={`gap-2 rounded-xl ${BTN}`} asChild>
            <Link to="/login">Sign In <ArrowRightIcon className="size-4" /></Link>
          </Button>
        </div>
      </div>
    )
  }

  const apps = getApplications({ country })

  const filtered = useMemo(() => {
    let list = apps
    if (filter !== "all") list = list.filter((a) => statusGroup(a.status) === filter)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((a) => a.referenceNumber.toLowerCase().includes(q) || a.typeName.toLowerCase().includes(q))
    }
    return list
  }, [apps, filter, search])

  const counts = useMemo(() => ({
    all: apps.length,
    pending: apps.filter((a) => statusGroup(a.status) === "pending").length,
    approved: apps.filter((a) => statusGroup(a.status) === "approved").length,
    rejected: apps.filter((a) => statusGroup(a.status) === "rejected").length,
  }), [apps])

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <BackButton />
              <h1 className="text-2xl font-bold tracking-tight">My Applications</h1>
            </div>
            <p className="text-sm text-muted-foreground mt-1">Track and manage all your submitted applications</p>
          </div>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by reference or type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-portal-primary/30 transition-all"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all",
                filter === f.value
                  ? "bg-portal-primary text-white shadow-sm"
                  : "bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-portal-primary/30"
              )}
            >
              {f.label}
              <Badge variant="outline" className={cn(
                "ml-0.5 h-4 min-w-4 px-1 text-[10px] border-0",
                filter === f.value ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
              )}>
                {counts[f.value as keyof typeof counts]}
              </Badge>
            </button>
          ))}
        </div>

        {/* Applications */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <InboxIcon className="size-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">{search ? `No results for "${search}"` : "No applications found"}</p>
            <p className="text-sm mt-1">{search ? "Try a different search term" : "Start by browsing available services"}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((app) => (
              <Link key={app.id} to={`/portal/licenses/${app.id}`}>
                <Card className="group border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-portal-primary/25">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-portal-primary/10 transition-colors group-hover:bg-portal-primary">
                      <FileTextIcon className="size-4 text-portal-primary group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{app.typeName}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        <span className="font-mono">{app.referenceNumber}</span>
                        <span className="mx-1.5">·</span>
                        {formatDate(app.submittedDate)}
                      </p>
                    </div>
                    <StatusBadge status={app.status} />
                    <ArrowRightIcon className="size-4 text-muted-foreground/40 group-hover:text-portal-primary transition-colors shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
