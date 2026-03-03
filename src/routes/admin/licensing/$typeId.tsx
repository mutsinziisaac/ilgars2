import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { getLicenseTypeById } from "@/data/licenses"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/licensing/$typeId")({
  component: EditLicenseType,
})

function EditLicenseType() {
  const { typeId } = Route.useParams()
  const navigate = useNavigate()
  const type = getLicenseTypeById(typeId)

  if (!type) return <div className="p-6">License type not found</div>

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`${type.name} updated successfully`)
    navigate({ to: "/admin/licensing" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Edit: ${type.name}`}
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Licensing", href: "/admin/licensing" }, { label: type.name }]}
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            {type.name}
            <Badge variant="outline">{type.category}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div><Label>Code</Label><Input defaultValue={type.code} /></div>
            <div><Label>Name</Label><Input defaultValue={type.name} /></div>
            <div><Label>Frequency</Label><Input defaultValue={type.frequency} disabled /></div>
            <div><Label>Fee Type</Label><Input defaultValue={type.feeType === "fixed" ? `Fixed: ${type.fixedFee}` : "Turnover-based"} disabled /></div>
            <div>
              <Label>Processing Steps</Label>
              <p className="text-sm text-muted-foreground">{type.processingSteps.join(" → ")}</p>
            </div>
            <div>
              <Label>Required Attachments</Label>
              <p className="text-sm text-muted-foreground">{type.attachments.join(", ")}</p>
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit">Save Changes</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/licensing" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
