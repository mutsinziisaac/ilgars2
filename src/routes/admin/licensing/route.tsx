import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/admin/licensing")({
  component: () => <Outlet />,
})
