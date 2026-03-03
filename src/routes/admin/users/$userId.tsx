import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { getStaffById } from "@/data/users"
import { formatDateTime } from "@/lib/format"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/users/$userId")({ component: EditUser })

function EditUser() {
  const { userId } = Route.useParams()
  const navigate = useNavigate()
  const user = getStaffById(userId)

  if (!user) return <div className="p-6">User not found</div>

  return (
    <div className="space-y-6">
      <PageHeader title={`Edit: ${user.name}`} breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Users", href: "/admin/users" }, { label: user.name }]} />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base flex items-center gap-2">{user.name} <Badge variant="outline">{user.role}</Badge></CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); toast.success("User updated"); navigate({ to: "/admin/users" }) }} className="space-y-4">
            <div><Label>Name</Label><Input defaultValue={user.name} /></div>
            <div><Label>Email</Label><Input defaultValue={user.email} /></div>
            <div><Label>Role</Label><Input defaultValue={user.role} disabled /></div>
            <div><Label>Station</Label><Input defaultValue={user.station} disabled /></div>
            <div><Label>Last Login</Label><p className="text-sm text-muted-foreground">{formatDateTime(user.lastLogin)}</p></div>
            <div><Label>Permissions</Label><p className="text-sm text-muted-foreground">{user.permissions.join(", ")}</p></div>
            <div className="flex gap-2 pt-2">
              <Button type="submit">Save Changes</Button>
              <Button type="button" variant="outline" onClick={() => navigate({ to: "/admin/users" })}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
