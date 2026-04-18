import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getAdminUnitById, getAdminUnitChildren } from "@/data/admin-units"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/admin-units/$unitId")({
  component: EditAdminUnit,
})

function EditAdminUnit() {
  const { unitId } = Route.useParams()
  const navigate = useNavigate()
  const unit = getAdminUnitById(unitId)

  const [name, setName] = useState(unit?.name ?? "")
  const [code, setCode] = useState(unit?.code ?? "")
  const children = unit ? getAdminUnitChildren(unit.id) : []

  if (!unit) {
    return <div className="p-6">Unit not found</div>
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Admin unit "${name}" updated successfully`)
    navigate({ to: "/admin/admin-units" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Edit: ${unit.name}`}
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Admin Units", href: "/admin/admin-units" }, { label: unit.name }]}
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-base">Unit Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <Label htmlFor="name">Unit Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="code">Unit Code</Label>
              <Input id="code" value={code} onChange={(e) => setCode(e.target.value)} required />
            </div>
            <div>
              <Label>Effective Date</Label>
              <Input type="date" defaultValue={unit.effectiveDate} />
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit">Save Changes</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/admin-units" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {children.length > 0 && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="text-base">Children ({children.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y">
              {children.map((child) => (
                <div key={child.id} className="flex items-center justify-between py-2 text-sm">
                  <span>{child.name} <span className="text-muted-foreground">({child.code})</span></span>
                  <Button variant="ghost" size="xs" onClick={() => navigate({ to: `/admin/admin-units/${child.id}` })}>Edit</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
