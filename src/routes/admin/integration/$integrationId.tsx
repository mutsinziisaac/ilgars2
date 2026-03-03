import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getIntegrationById } from "@/data/integrations"
import { formatDateTime } from "@/lib/format"
import { toast } from "sonner"
import { Loader2Icon, CheckCircleIcon } from "lucide-react"

export const Route = createFileRoute("/admin/integration/$integrationId")({ component: IntegrationDetail })

function IntegrationDetail() {
  const { integrationId } = Route.useParams()
  const navigate = useNavigate()
  const integration = getIntegrationById(integrationId)
  const [testing, setTesting] = useState(false)

  if (!integration) return <div className="p-6">Integration not found</div>

  const statusMap: Record<string, string> = { active: "connected", inactive: "disconnected", error: "disconnected", maintenance: "pending" }

  const handleTest = () => {
    setTesting(true)
    setTimeout(() => {
      setTesting(false)
      toast.success("Connection test successful!")
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={integration.name}
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Integration", href: "/admin/integration" }, { label: integration.name }]}
        actions={<StatusBadge status={statusMap[integration.status] ?? integration.status} />}
      />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle className="text-base">Connection Settings</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div><Label>API Endpoint</Label><Input defaultValue={integration.endpoint} /></div>
          <div><Label>API Key</Label><Input defaultValue="••••••••••••••••••••••" type="password" /></div>
          <div><Label>Last Synchronized</Label><p className="text-sm text-muted-foreground">{formatDateTime(integration.lastSync)}</p></div>
          <div className="flex gap-2 pt-2">
            <Button onClick={handleTest} disabled={testing}>
              {testing ? <><Loader2Icon className="mr-1 size-4 animate-spin" /> Testing...</> : <><CheckCircleIcon className="mr-1 size-4" /> Test Connection</>}
            </Button>
            <Button variant="outline" onClick={() => { toast.success("Settings saved"); navigate({ to: "/admin/integration" }) }}>Save Settings</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
