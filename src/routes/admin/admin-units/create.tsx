import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES } from "@/lib/constants"
import { getAdminUnits, getAdminUnitChildren } from "@/data/admin-units"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/admin-units/create")({
  component: CreateAdminUnit,
})

function CreateAdminUnit() {
  const { country } = useAuth()
  const navigate = useNavigate()
  const config = COUNTRIES[country]
  const topUnits = getAdminUnits(country)

  const [parentSelections, setParentSelections] = useState<string[]>([])
  const [name, setName] = useState("")
  const [code, setCode] = useState("")
  const [effectiveDate, setEffectiveDate] = useState("")

  const getChildrenForLevel = (level: number): { id: string; name: string }[] => {
    if (level === 0) return topUnits
    const parentId = parentSelections[level - 1]
    if (!parentId) return []
    return getAdminUnitChildren(parentId)
  }

  const handleParentSelect = (level: number, value: string) => {
    const updated = [...parentSelections.slice(0, level), value]
    setParentSelections(updated)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Admin unit "${name}" created successfully`)
    navigate({ to: "/admin/admin-units" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Admin Unit"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Admin Units", href: "/admin/admin-units" }, { label: "Create" }]}
      />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-base">New Admin Unit</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium">Parent Location</Label>
              {config.adminUnitLabels.slice(0, -1).map((label, i) => {
                const options = getChildrenForLevel(i)
                if (i > 0 && !parentSelections[i - 1]) return null
                return (
                  <div key={i}>
                    <Label className="text-xs text-muted-foreground">{label}</Label>
                    <Select value={parentSelections[i] ?? ""} onValueChange={(v) => handleParentSelect(i, v)}>
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${label}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {options.map((o) => (
                          <SelectItem key={o.id} value={o.id}>{o.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )
              })}
            </div>
            <div>
              <Label htmlFor="name">Unit Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter unit name" required />
            </div>
            <div>
              <Label htmlFor="code">Unit Code</Label>
              <Input id="code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. KLA-001" required />
            </div>
            <div>
              <Label htmlFor="date">Effective Date</Label>
              <Input id="date" type="date" value={effectiveDate} onChange={(e) => setEffectiveDate(e.target.value)} required />
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit">Create Unit</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/admin-units" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
