import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { useAuth } from "@/lib/auth-context"
import { getAdminUnits } from "@/data/admin-units"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/admin-units/stations/create")({
  component: CreateStation,
})

function CreateStation() {
  const navigate = useNavigate()
  const { country } = useAuth()
  const units = getAdminUnits(country)
  const [basedOnUnit, setBasedOnUnit] = useState(false)
  const [selectedUnits, setSelectedUnits] = useState<string[]>([])

  const toggleUnit = (id: string) => {
    setSelectedUnits((prev) => prev.includes(id) ? prev.filter((u) => u !== id) : [...prev, id])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Revenue station created successfully")
    navigate({ to: "/admin/admin-units/stations" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Revenue Station"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Stations", href: "/admin/admin-units/stations" }, { label: "Create" }]}
      />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base">New Station</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="code">Station Code</Label>
              <Input id="code" placeholder="e.g. KLA-HQ" required />
            </div>
            <div>
              <Label htmlFor="name">Station Name</Label>
              <Input id="name" placeholder="e.g. Conselho Municipal de Maputo" required />
            </div>
            <div>
              <Label htmlFor="date">Effective Date</Label>
              <Input id="date" type="date" required />
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={basedOnUnit} onCheckedChange={setBasedOnUnit} />
              <Label>Based on Admin Unit?</Label>
            </div>
            {basedOnUnit && (
              <div className="rounded-lg border p-4 space-y-2">
                <Label className="text-sm">Select Admin Units</Label>
                {units.map((u) => (
                  <label key={u.id} className="flex items-center gap-2 text-sm">
                    <Checkbox checked={selectedUnits.includes(u.id)} onCheckedChange={() => toggleUnit(u.id)} />
                    {u.name}
                  </label>
                ))}
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <Button type="submit">Create Station</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/admin-units/stations" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
