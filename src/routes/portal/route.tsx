import { createFileRoute, Outlet } from "@tanstack/react-router"
import { PortalLayout } from "@/components/layouts/portal-layout"

export const Route = createFileRoute("/portal")({
  component: () => (
    <PortalLayout>
      <Outlet />
    </PortalLayout>
  ),
})
