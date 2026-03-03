import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getStationById } from "@/data/stations"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/admin-units/stations/$stationId")({
  component: EditStation,
})

function EditStation() {
  const { stationId } = Route.useParams()
  const navigate = useNavigate()
  const station = getStationById(stationId)

  if (!station) return <div className="p-6">Station not found</div>

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("Station updated successfully")
    navigate({ to: "/admin/admin-units/stations" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Edit: ${station.name}`}
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Stations", href: "/admin/admin-units/stations" }, { label: station.name }]}
      />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base">Station Details</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <Label>Station Code</Label>
              <Input defaultValue={station.code} />
            </div>
            <div>
              <Label>Station Name</Label>
              <Input defaultValue={station.name} />
            </div>
            <div>
              <Label>Effective Date</Label>
              <Input type="date" defaultValue={station.effectiveDate} />
            </div>
            <div>
              <Label>Mapped Admin Units</Label>
              <p className="text-sm text-muted-foreground">{station.adminUnitIds.length} units mapped</p>
            </div>
            <div>
              <Label>Mapped Staff</Label>
              <p className="text-sm text-muted-foreground">{station.staffIds.length} staff assigned</p>
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit">Save Changes</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/admin-units/stations" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
