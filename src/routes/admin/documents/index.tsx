import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useAuth } from "@/lib/auth-context"
import { getIssuedDocuments, getDocumentByNumber } from "@/data/documents"
import { formatDate } from "@/lib/format"
import type { IssuedDocument, IssuedDocumentStatus } from "@/data/types"
import { SearchIcon, CheckCircleIcon, XCircleIcon, ShieldCheckIcon, AlertTriangleIcon, EyeIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/documents/")({ component: DocumentValidation })

const statusTabs: { label: string; value: IssuedDocumentStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Pending Verification", value: "pending_verification" },
  { label: "Valid", value: "valid" },
  { label: "Expired", value: "expired" },
  { label: "Suspended", value: "suspended" },
  { label: "Revoked", value: "revoked" },
]

const DOC_TYPE_LABELS: Record<string, string> = {
  license: "License",
  title_deed: "Title Deed",
  occupation_permit: "Occupation Permit",
  transport_license: "Transport License",
  property_transfer: "Property Transfer",
}

function DocumentValidation() {
  const { country } = useAuth()
  const [statusFilter, setStatusFilter] = useState<IssuedDocumentStatus | "all">("all")
  const [verifyNumber, setVerifyNumber] = useState("")
  const [verifyResult, setVerifyResult] = useState<IssuedDocument | null | undefined>(undefined)
  const [selectedDoc, setSelectedDoc] = useState<IssuedDocument | null>(null)

  const docs = getIssuedDocuments(country, statusFilter === "all" ? undefined : statusFilter)

  const handleVerify = () => {
    const result = getDocumentByNumber(verifyNumber)
    setVerifyResult(result ?? null)
  }

  const columns: Column<IssuedDocument>[] = [
    { key: "documentNumber", header: "Document #", cell: (r) => <span className="font-mono text-xs">{r.documentNumber}</span>, sortable: true },
    { key: "type", header: "Type", cell: (r) => <Badge variant="outline">{DOC_TYPE_LABELS[r.type]}</Badge>, sortable: true },
    { key: "holderName", header: "Holder", sortable: true },
    { key: "issuedDate", header: "Issued", cell: (r) => formatDate(r.issuedDate), sortable: true },
    { key: "expiryDate", header: "Expiry", cell: (r) => r.expiryDate ? formatDate(r.expiryDate) : "N/A" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions",
      header: "",
      cell: (r) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-xs" onClick={() => setSelectedDoc(r)}><EyeIcon className="size-3" /></Button>
          {r.status === "pending_verification" && (
            <>
              <Button variant="ghost" size="icon-xs" onClick={() => toast.success(`${r.documentNumber} verified as valid`)}><CheckCircleIcon className="size-3 text-emerald-500" /></Button>
              <Button variant="ghost" size="icon-xs" onClick={() => toast.success(`${r.documentNumber} rejected`)}><XCircleIcon className="size-3 text-destructive" /></Button>
            </>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Validation"
        description="Verify and validate issued documents"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Document Validation" }]}
      />

      {/* Quick Verify */}
      <Card>
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><ShieldCheckIcon className="size-4" /> Quick Document Verification</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 max-w-lg">
            <Input value={verifyNumber} onChange={(e) => { setVerifyNumber(e.target.value); setVerifyResult(undefined) }} placeholder="Enter document number e.g. LIC-UG-2024-00142" onKeyDown={(e) => e.key === "Enter" && handleVerify()} />
            <Button onClick={handleVerify} className="gap-1"><SearchIcon className="size-4" /> Verify</Button>
          </div>
          {verifyResult === null && (
            <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
              <XCircleIcon className="size-5 text-destructive shrink-0" />
              <div>
                <p className="font-medium text-sm">Document Not Found</p>
                <p className="text-muted-foreground text-xs">No document matches "{verifyNumber}". It may be invalid or not in the system.</p>
              </div>
            </div>
          )}
          {verifyResult && (
            <div className={`flex items-start gap-3 rounded-lg border p-4 ${verifyResult.status === "valid" ? "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/20" : verifyResult.status === "expired" || verifyResult.status === "revoked" || verifyResult.status === "suspended" ? "border-destructive/30 bg-destructive/5" : "border-amber-300 bg-amber-50 dark:bg-amber-950/20"}`}>
              {verifyResult.status === "valid" ? <CheckCircleIcon className="size-5 text-emerald-600 shrink-0 mt-0.5" /> : <AlertTriangleIcon className="size-5 text-amber-600 shrink-0 mt-0.5" />}
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-sm">{verifyResult.documentNumber}</p>
                  <StatusBadge status={verifyResult.status} />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                  <div><p className="text-muted-foreground text-xs">Type</p><p className="font-medium">{DOC_TYPE_LABELS[verifyResult.type]}</p></div>
                  <div><p className="text-muted-foreground text-xs">Holder</p><p className="font-medium">{verifyResult.holderName}</p></div>
                  <div><p className="text-muted-foreground text-xs">Issued</p><p className="font-medium">{formatDate(verifyResult.issuedDate)}</p></div>
                  <div><p className="text-muted-foreground text-xs">Expiry</p><p className="font-medium">{verifyResult.expiryDate ? formatDate(verifyResult.expiryDate) : "N/A"}</p></div>
                </div>
                <p className="text-xs text-muted-foreground">{verifyResult.description}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as IssuedDocumentStatus | "all")}>
        <TabsList>
          {statusTabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <DataTable data={docs} columns={columns} searchable searchPlaceholder="Search documents..." />

      {/* Detail Dialog */}
      <Dialog open={!!selectedDoc} onOpenChange={(open) => !open && setSelectedDoc(null)}>
        <DialogContent className="max-w-lg">
          {selectedDoc && (
            <>
              <DialogHeader>
                <DialogTitle className="font-mono">{selectedDoc.documentNumber}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{DOC_TYPE_LABELS[selectedDoc.type]}</Badge>
                  <StatusBadge status={selectedDoc.status} />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-muted-foreground text-xs">Holder Name</p><p className="font-medium">{selectedDoc.holderName}</p></div>
                  <div><p className="text-muted-foreground text-xs">Holder ID</p><p className="font-medium font-mono">{selectedDoc.holderId}</p></div>
                  <div><p className="text-muted-foreground text-xs">Issued Date</p><p className="font-medium">{formatDate(selectedDoc.issuedDate)}</p></div>
                  <div><p className="text-muted-foreground text-xs">Expiry Date</p><p className="font-medium">{selectedDoc.expiryDate ? formatDate(selectedDoc.expiryDate) : "No Expiry"}</p></div>
                  <div className="col-span-2"><p className="text-muted-foreground text-xs">Description</p><p className="font-medium">{selectedDoc.description}</p></div>
                  <div className="col-span-2"><p className="text-muted-foreground text-xs">Issuing Officer</p><p className="font-medium">{selectedDoc.issuingOfficer}</p></div>
                </div>
                {selectedDoc.status === "pending_verification" && (
                  <div className="space-y-3 border-t pt-4">
                    <div><Label>Verification Notes</Label><Textarea placeholder="Add verification notes..." /></div>
                    <div className="flex gap-2">
                      <Button className="flex-1 gap-1" onClick={() => { toast.success(`${selectedDoc.documentNumber} verified as valid`); setSelectedDoc(null) }}><CheckCircleIcon className="size-4" /> Verify as Valid</Button>
                      <Button variant="destructive" className="flex-1 gap-1" onClick={() => { toast.success(`${selectedDoc.documentNumber} rejected`); setSelectedDoc(null) }}><XCircleIcon className="size-4" /> Reject</Button>
                    </div>
                  </div>
                )}
                {selectedDoc.status !== "pending_verification" && (
                  <div className="space-y-3 border-t pt-4">
                    <div><Label>Officer Action</Label><Textarea placeholder="Reason for status change..." /></div>
                    <div className="flex gap-2">
                      {selectedDoc.status !== "suspended" && <Button variant="outline" className="flex-1" onClick={() => { toast.success(`${selectedDoc.documentNumber} suspended`); setSelectedDoc(null) }}>Suspend</Button>}
                      {selectedDoc.status !== "revoked" && <Button variant="destructive" className="flex-1" onClick={() => { toast.success(`${selectedDoc.documentNumber} revoked`); setSelectedDoc(null) }}>Revoke</Button>}
                      {(selectedDoc.status === "suspended" || selectedDoc.status === "revoked") && <Button className="flex-1" onClick={() => { toast.success(`${selectedDoc.documentNumber} reinstated`); setSelectedDoc(null) }}>Reinstate</Button>}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
