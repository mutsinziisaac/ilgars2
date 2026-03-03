import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from "@/components/ui/sheet"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import {
  getRules, addRule, toggleRule, getReminderLogs,
  DOC_TYPE_LABELS,
  type ComplianceRule, type ReminderLog, type ReminderChannel,
} from "@/data/compliance-reminders"
import type { IssuedDocumentType } from "@/data/types"
import { getIssuedDocuments } from "@/data/documents"
import { formatDate, formatDateTime } from "@/lib/format"
import { toast } from "sonner"
import { PlusIcon, MailIcon, SmartphoneIcon, SendIcon, BellRingIcon, XIcon, AlertTriangleIcon, ClockIcon, ShieldAlertIcon } from "lucide-react"

export const Route = createFileRoute("/admin/users/compliance-reminders")({ component: ComplianceRemindersPage })

const CHANNEL_ICON: Record<ReminderChannel, typeof MailIcon> = { email: MailIcon, sms: SmartphoneIcon, both: SendIcon }
const WINDOW_CONFIG = {
  expired: { label: "Expired", icon: ShieldAlertIcon, className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
  expiring_soon: { label: "Expiring Soon", icon: AlertTriangleIcon, className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" },
  past_due: { label: "Past Due", icon: ClockIcon, className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" },
}

function DayChips({ days, color }: { days: number[]; color: string }) {
  if (days.length === 0) return <span className="text-xs text-muted-foreground">—</span>
  return (
    <div className="flex flex-wrap gap-1">
      {days.map((d) => (
        <span key={d} className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${color}`}>
          {d}d
        </span>
      ))}
    </div>
  )
}

function ComplianceRemindersPage() {
  const { country } = useAuth()
  const docs = getIssuedDocuments(country)
  const [rules, setRules] = useState(() => getRules(country))
  const [logs] = useState(() => getReminderLogs(country))
  const [open, setOpen] = useState(false)

  // Compute document stats
  const now = new Date()
  const expiredDocs = docs.filter((d) => d.expiryDate && new Date(d.expiryDate) < now && d.status !== "revoked")
  const soonDocs = docs.filter((d) => {
    if (!d.expiryDate) return false
    const exp = new Date(d.expiryDate)
    const diff = (exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    return diff >= 0 && diff <= 90
  })

  // New rule form
  const [form, setForm] = useState({
    documentType: "" as IssuedDocumentType | "",
    label: "",
    channel: "email" as ReminderChannel,
    daysBefore: "30,14,7",
    daysAfter: "1,7",
  })

  const parseDays = (s: string) => s.split(",").map((v) => parseInt(v.trim(), 10)).filter((n) => !isNaN(n) && n > 0)

  const handleSubmit = () => {
    if (!form.documentType || !form.label) {
      toast.error("Please fill in document type and label")
      return
    }
    const created = addRule({
      documentType: form.documentType as IssuedDocumentType,
      label: form.label,
      enabled: true,
      daysBefore: parseDays(form.daysBefore),
      daysAfter: parseDays(form.daysAfter),
      channel: form.channel,
      country,
    })
    setRules((prev) => [...prev, created])
    toast.success(`Rule "${form.label}" created`)
    setForm({ documentType: "", label: "", channel: "email", daysBefore: "30,14,7", daysAfter: "1,7" })
    setOpen(false)
  }

  const handleToggle = (id: string) => {
    toggleRule(id)
    setRules((prev) => prev.map((r) => r.id === id ? { ...r, enabled: !r.enabled } : r))
  }

  const ruleColumns: Column<ComplianceRule>[] = [
    {
      key: "enabled",
      header: "Active",
      cell: (r) => <Switch checked={r.enabled} onCheckedChange={() => handleToggle(r.id)} />,
    },
    { key: "label", header: "Rule Name", sortable: true },
    {
      key: "documentType",
      header: "Document Type",
      cell: (r) => <Badge variant="secondary" className="text-xs font-normal">{DOC_TYPE_LABELS[r.documentType]}</Badge>,
    },
    {
      key: "daysBefore",
      header: "Before Expiry",
      cell: (r) => <DayChips days={r.daysBefore} color="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" />,
    },
    {
      key: "daysAfter",
      header: "After Expiry",
      cell: (r) => <DayChips days={r.daysAfter} color="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" />,
    },
    {
      key: "channel",
      header: "Channel",
      cell: (r) => {
        const Icon = CHANNEL_ICON[r.channel]
        return <span className="flex items-center gap-1.5 text-xs text-muted-foreground capitalize"><Icon className="size-3.5" />{r.channel}</span>
      },
    },
  ]

  const logColumns: Column<ReminderLog>[] = [
    { key: "holderName", header: "Citizen", sortable: true },
    { key: "documentNumber", header: "Document #", cell: (r) => <span className="font-mono text-xs">{r.documentNumber}</span> },
    {
      key: "documentType",
      header: "Type",
      cell: (r) => <Badge variant="secondary" className="text-xs font-normal">{DOC_TYPE_LABELS[r.documentType]}</Badge>,
    },
    { key: "expiryDate", header: "Expiry", cell: (r) => formatDate(r.expiryDate), sortable: true },
    {
      key: "window",
      header: "Trigger",
      cell: (r) => {
        const cfg = WINDOW_CONFIG[r.window]
        return <Badge variant="outline" className={`border-0 text-xs font-medium ${cfg.className}`}>{cfg.label}</Badge>
      },
    },
    {
      key: "channel",
      header: "Channel",
      cell: (r) => {
        const Icon = CHANNEL_ICON[r.channel]
        return <span className="flex items-center gap-1.5 text-xs text-muted-foreground capitalize"><Icon className="size-3.5" />{r.channel}</span>
      },
    },
    { key: "sentAt", header: "Sent", cell: (r) => <span className="text-xs">{formatDateTime(r.sentAt)}</span>, sortable: true },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Compliance Reminders"
        description="Configure automated reminders for expiring and expired documents"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Compliance Reminders" }]}
        actions={
          <Button onClick={() => setOpen(true)}>
            <PlusIcon className="mr-1 size-4" /> New Rule
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 pt-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
              <ShieldAlertIcon className="size-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{expiredDocs.length}</p>
              <p className="text-xs text-muted-foreground">Expired Documents</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <AlertTriangleIcon className="size-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{soonDocs.length}</p>
              <p className="text-xs text-muted-foreground">Expiring Within 90 Days</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-5">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <BellRingIcon className="size-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{rules.filter((r) => r.enabled).length}</p>
              <p className="text-xs text-muted-foreground">Active Rules</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="rules">
        <TabsList>
          <TabsTrigger value="rules">Reminder Rules</TabsTrigger>
          <TabsTrigger value="history">Sent History</TabsTrigger>
        </TabsList>

        <TabsContent value="rules" className="mt-4">
          <DataTable
            data={rules}
            columns={ruleColumns}
            searchable
            searchPlaceholder="Search rules..."
            filters={[
              {
                key: "documentType",
                label: "Document Type",
                options: Object.entries(DOC_TYPE_LABELS).map(([value, label]) => ({ value, label })),
              },
            ]}
            emptyTitle="No reminder rules"
            emptyDescription="Create your first compliance reminder rule"
          />
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <DataTable
            data={logs}
            columns={logColumns}
            searchable
            searchPlaceholder="Search by citizen or document..."
            filters={[
              {
                key: "window",
                label: "Trigger",
                options: [
                  { value: "expiring_soon", label: "Expiring Soon" },
                  { value: "expired", label: "Expired" },
                  { value: "past_due", label: "Past Due" },
                ],
              },
              {
                key: "documentType",
                label: "Document Type",
                options: Object.entries(DOC_TYPE_LABELS).map(([value, label]) => ({ value, label })),
              },
            ]}
            emptyTitle="No reminders sent yet"
          />
        </TabsContent>
      </Tabs>

      {/* New Rule Sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="sm:max-w-md overflow-y-auto p-6">
          <SheetHeader>
            <SheetTitle>New Reminder Rule</SheetTitle>
            <SheetDescription>Define when and how to remind citizens about document compliance deadlines.</SheetDescription>
          </SheetHeader>

          <div className="space-y-4 py-6">
            <div className="space-y-1.5">
              <Label>Document Type *</Label>
              <Select value={form.documentType} onValueChange={(v) => setForm((f) => ({ ...f, documentType: v as IssuedDocumentType }))}>
                <SelectTrigger><SelectValue placeholder="Select document type" /></SelectTrigger>
                <SelectContent>
                  {Object.entries(DOC_TYPE_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Rule Name *</Label>
              <Input
                value={form.label}
                onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                placeholder="e.g. Trade License Renewal Reminder"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Remind Before Expiry (days)</Label>
              <Input
                value={form.daysBefore}
                onChange={(e) => setForm((f) => ({ ...f, daysBefore: e.target.value }))}
                placeholder="30,14,7"
              />
              <p className="text-[11px] text-muted-foreground">Comma-separated. A reminder is sent this many days before the document expires.</p>
              {form.daysBefore && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {parseDays(form.daysBefore).map((d) => (
                    <span key={d} className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                      {d} days before
                      <button type="button" className="ml-1 opacity-60 hover:opacity-100" onClick={() => setForm((f) => ({ ...f, daysBefore: parseDays(f.daysBefore).filter((x) => x !== d).join(",") }))}>
                        <XIcon className="size-2.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Remind After Expiry (days)</Label>
              <Input
                value={form.daysAfter}
                onChange={(e) => setForm((f) => ({ ...f, daysAfter: e.target.value }))}
                placeholder="1,7,14"
              />
              <p className="text-[11px] text-muted-foreground">Comma-separated. Follow-up reminders sent after the document has expired.</p>
              {form.daysAfter && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {parseDays(form.daysAfter).map((d) => (
                    <span key={d} className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">
                      {d} days after
                      <button type="button" className="ml-1 opacity-60 hover:opacity-100" onClick={() => setForm((f) => ({ ...f, daysAfter: parseDays(f.daysAfter).filter((x) => x !== d).join(",") }))}>
                        <XIcon className="size-2.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label>Delivery Channel</Label>
              <div className="flex gap-2">
                {(["email", "sms", "both"] as ReminderChannel[]).map((ch) => {
                  const Icon = CHANNEL_ICON[ch]
                  return (
                    <Button
                      key={ch}
                      type="button"
                      size="sm"
                      variant={form.channel === ch ? "default" : "outline"}
                      onClick={() => setForm((f) => ({ ...f, channel: ch }))}
                      className="flex-1 capitalize"
                    >
                      <Icon className="mr-1 size-3.5" />{ch}
                    </Button>
                  )
                })}
              </div>
            </div>

            {/* Preview */}
            {form.documentType && form.daysBefore && (
              <div className="rounded-lg border bg-muted/50 p-3">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">Rule Preview</p>
                <p className="text-xs text-muted-foreground">
                  For every <span className="font-medium text-foreground">{DOC_TYPE_LABELS[form.documentType as IssuedDocumentType]}</span>,
                  send <span className="font-medium text-foreground">{form.channel}</span> reminders:
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
                  {parseDays(form.daysBefore).map((d) => (
                    <li key={`b-${d}`}>• <span className="text-amber-600 dark:text-amber-400 font-medium">{d} days before</span> expiry</li>
                  ))}
                  {parseDays(form.daysAfter).map((d) => (
                    <li key={`a-${d}`}>• <span className="text-red-600 dark:text-red-400 font-medium">{d} days after</span> expiry</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <SheetFooter className="gap-2">
            <SheetClose asChild>
              <Button variant="outline">Cancel</Button>
            </SheetClose>
            <Button onClick={handleSubmit}>
              <BellRingIcon className="mr-1 size-4" /> Create Rule
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
