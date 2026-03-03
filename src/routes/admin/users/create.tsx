import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useAuth } from "@/lib/auth-context"
import { getStations } from "@/data/stations"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/users/create")({ component: CreateUser })

const modules = ["Applications", "Licenses", "Property", "Revenue", "Enforcement", "Inspections", "Transport", "Parking", "Users"]

function CreateUser() {
  const navigate = useNavigate()
  const { country } = useAuth()
  const stations = getStations(country)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success("User created successfully")
    navigate({ to: "/admin/users" })
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Create User" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Users", href: "/admin/users" }, { label: "Create" }]} />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base">New Staff User</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label>Full Name</Label><Input placeholder="Enter full name" required /></div>
            <div><Label>Email</Label><Input type="email" placeholder="Enter email" required /></div>
            <div>
              <Label>Role</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Supervisor">Supervisor</SelectItem>
                  <SelectItem value="Officer">Officer</SelectItem>
                  <SelectItem value="Inspector">Inspector</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Station</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select station" /></SelectTrigger>
                <SelectContent>{stations.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Permissions</Label>
              <div className="grid grid-cols-3 gap-2">
                {modules.map((m) => (
                  <label key={m} className="flex items-center gap-2 text-sm"><Checkbox />{m}</label>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit">Create User</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/users" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
