import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart } from "@/components/charts/area-chart"
import { DonutChart } from "@/components/charts/donut-chart"
import { RevenueHeatMap } from "@/components/shared/revenue-heat-map"
import { useAuth } from "@/lib/auth-context"
import { formatCurrency, formatDate } from "@/lib/format"
import { getDashboardStats } from "@/data/dashboard-stats"
import { getRevenueBySource } from "@/data/payments"
import { getMozambiqueLGRevenue } from "@/data/revenue"
import { getApplications } from "@/data/licenses"
import {
  DollarSignIcon,
  FileTextIcon,
  ClockIcon,
  BuildingIcon,
} from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
})

function AdminDashboard() {
  const { country } = useAuth()
  const stats = getDashboardStats(country)
  const revenueSources = getRevenueBySource(country)
  const lgRevenue = getMozambiqueLGRevenue()
  const recentApps = getApplications({ country }).slice(0, 10)

  const donutColors = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"]
  const donutData = revenueSources.map((s, i) => ({
    name: s.name,
    value: s.value,
    color: donutColors[i % donutColors.length],
  }))

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Overview of key metrics and activities" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={DollarSignIcon}
          label="Total Revenue (This Month)"
          value={formatCurrency(stats.revenueTrend[stats.revenueTrend.length - 1].amount, country)}
          trend={8.2}
          accentColor="accent"
        />
        <StatCard
          icon={FileTextIcon}
          label="Active Licenses"
          value={stats.activeLicenses.toLocaleString()}
          trend={5.1}
          accentColor="primary"
        />
        <StatCard
          icon={ClockIcon}
          label="Pending Applications"
          value={String(stats.pendingApplications)}
          trend={-12.3}
          accentColor="chart-1"
        />
        <StatCard
          icon={BuildingIcon}
          label="Registered Properties"
          value={String(stats.registeredProperties)}
          trend={3.7}
          accentColor="primary"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Revenue Collection Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={stats.revenueTrend.map((r) => ({ name: r.month.split(" ")[0], revenue: r.amount }))}
              dataKey="revenue"
              color="var(--color-chart-3)"
              gradientId="revTrend"
              height={260}
              formatValue={(v) => formatCurrency(v, country)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Revenue by Source</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={donutData}
              height={260}
              formatValue={(v) => formatCurrency(v, country)}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Local Government Revenue Performance — Mozambique</CardTitle>
          </CardHeader>
          <CardContent className="h-[480px]">
            <RevenueHeatMap
              data={lgRevenue}
              country="MZ"
              formatValue={(v) => formatCurrency(v, "MZ")}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ref #</TableHead>
                <TableHead>Applicant</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentApps.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-mono text-xs">{app.referenceNumber}</TableCell>
                  <TableCell>{app.applicantName}</TableCell>
                  <TableCell>{app.typeName}</TableCell>
                  <TableCell>{formatDate(app.submittedDate)}</TableCell>
                  <TableCell><StatusBadge status={app.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
