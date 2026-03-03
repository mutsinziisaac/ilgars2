import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { formatCurrency } from "@/lib/format"
import { getMonthlyTargetVsActual, getRevenueByStation } from "@/data/revenue"
import { getRevenueBySource } from "@/data/payments"
import { TargetIcon, DollarSignIcon, TrendingUpIcon, BarChart3Icon, ChevronDownIcon, ChevronRightIcon } from "lucide-react"
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import type { CountryCode } from "@/lib/constants"

export const Route = createFileRoute("/admin/revenue/")({ component: RevenuePage })

const MONTH_LABELS: Record<string, string> = { "01": "Jan", "02": "Feb", "03": "Mar", "04": "Apr", "05": "May", "06": "Jun", "07": "Jul", "08": "Aug", "09": "Sep", "10": "Oct", "11": "Nov", "12": "Dec" }

function TargetVsActualChart({ data, country }: { data: { month: string; target: number; actual: number }[]; country: CountryCode }) {
  const chartData = data.map((m) => ({
    name: MONTH_LABELS[m.month.slice(5)] ?? m.month.slice(5),
    target: m.target,
    actual: m.actual,
    hit: m.actual >= m.target,
    pct: Math.round((m.actual / m.target) * 100),
  }))

  return (
    <ResponsiveContainer width="100%" height={320}>
      <ComposedChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }} barCategoryGap="25%">
        <defs>
          <linearGradient id="barHit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.17 155)" stopOpacity={0.9} />
            <stop offset="100%" stopColor="oklch(0.72 0.17 155)" stopOpacity={0.6} />
          </linearGradient>
          <linearGradient id="barMiss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.75 0.15 55)" stopOpacity={0.9} />
            <stop offset="100%" stopColor="oklch(0.75 0.15 55)" stopOpacity={0.6} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--color-border)" strokeOpacity={0.5} />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
          dy={8}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
          tickFormatter={(v) => formatCurrency(v, country)}
          width={80}
        />
        <Tooltip
          cursor={{ fill: "var(--color-muted)", opacity: 0.3, radius: 6 }}
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) return null
            const d = payload[0]?.payload as (typeof chartData)[0]
            return (
              <div className="rounded-xl border bg-card px-4 py-3 shadow-lg text-sm space-y-1.5">
                <p className="font-semibold">{label}</p>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[oklch(0.55_0.15_260)]" />
                  <span className="text-muted-foreground">Target</span>
                  <span className="ml-auto font-medium">{formatCurrency(d.target, country)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${d.hit ? "bg-emerald-500" : "bg-amber-500"}`} />
                  <span className="text-muted-foreground">Actual</span>
                  <span className="ml-auto font-medium">{formatCurrency(d.actual, country)}</span>
                </div>
                <div className="border-t pt-1.5 flex items-center justify-between">
                  <span className="text-muted-foreground text-xs">Achievement</span>
                  <span className={`text-xs font-bold ${d.hit ? "text-emerald-500" : "text-amber-500"}`}>{d.pct}%</span>
                </div>
              </div>
            )
          }}
        />
        <Bar dataKey="actual" radius={[6, 6, 0, 0]} maxBarSize={40}>
          {chartData.map((d, i) => (
            <Cell key={i} fill={d.hit ? "url(#barHit)" : "url(#barMiss)"} />
          ))}
        </Bar>
        <Line
          dataKey="target"
          type="monotone"
          stroke="oklch(0.55 0.15 260)"
          strokeWidth={2.5}
          strokeDasharray="6 4"
          dot={{ r: 4, fill: "var(--color-card)", stroke: "oklch(0.55 0.15 260)", strokeWidth: 2 }}
          activeDot={{ r: 5, fill: "oklch(0.55 0.15 260)" }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}

function RevenuePage() {
  const { country } = useAuth()
  const monthly = getMonthlyTargetVsActual(country)
  const byStation = getRevenueByStation(country)
  const bySource = getRevenueBySource(country)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const totalTarget = monthly.reduce((s, m) => s + m.target, 0)
  const totalActual = monthly.reduce((s, m) => s + m.actual, 0)
  const variance = totalActual - totalTarget
  const collectionRate = Math.round((totalActual / totalTarget) * 100)
  const totalSourceValue = bySource.reduce((s, src) => s + src.value, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="Revenue Performance" description="Track targets, collections, and performance" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Revenue" }]} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={TargetIcon} label="Total Target" value={formatCurrency(totalTarget, country)} accentColor="primary" />
        <StatCard icon={DollarSignIcon} label="Collected" value={formatCurrency(totalActual, country)} accentColor="accent" trend={8.5} />
        <StatCard icon={TrendingUpIcon} label="Variance" value={formatCurrency(Math.abs(variance), country)} accentColor={variance >= 0 ? "accent" : "destructive"} />
        <StatCard icon={BarChart3Icon} label="Collection Rate" value={`${collectionRate}%`} accentColor="primary" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Monthly Target vs Actual</CardTitle>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[oklch(0.55_0.15_260)]" /> Target</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-emerald-500" /> Hit</span>
              <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-amber-500" /> Missed</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <TargetVsActualChart data={monthly} country={country} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Revenue by Source</CardTitle></CardHeader>
          <CardContent className="space-y-1">
            {bySource.map((s) => {
              const pct = Math.round((s.value / totalSourceValue) * 100)
              const isOpen = expanded[s.name]
              return (
                <div key={s.name}>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 w-full text-left py-1.5"
                    onClick={() => s.children && setExpanded((prev) => ({ ...prev, [s.name]: !prev[s.name] }))}
                  >
                    {s.children ? (
                      isOpen ? <ChevronDownIcon className="size-3.5 text-muted-foreground shrink-0" /> : <ChevronRightIcon className="size-3.5 text-muted-foreground shrink-0" />
                    ) : (
                      <span className="w-3.5 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-muted-foreground">{formatCurrency(s.value, country)} ({pct}%)</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                  </button>
                  {isOpen && s.children && (
                    <div className="ml-5 pl-3 border-l space-y-1.5 pb-2">
                      {s.children.map((child) => {
                        const childPct = s.value > 0 ? Math.round((child.value / s.value) * 100) : 0
                        return (
                          <div key={child.name}>
                            <div className="flex items-center justify-between text-xs mb-0.5">
                              <span className="text-muted-foreground">{child.name}</span>
                              <span className="text-muted-foreground">{formatCurrency(child.value, country)} ({childPct}%)</span>
                            </div>
                            <Progress value={childPct} className="h-1.5" />
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Station Performance</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {byStation.slice(0, 5).map((s) => {
              const pct = Math.round((s.actual / s.target) * 100)
              return (
                <div key={s.stationName}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="truncate max-w-[200px]">{s.stationName}</span>
                    <span className={pct >= 100 ? "text-emerald-500" : "text-amber-500"}>{pct}%</span>
                  </div>
                  <Progress value={Math.min(pct, 100)} className="h-2" />
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
