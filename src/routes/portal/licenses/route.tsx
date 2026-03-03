import { createFileRoute, Outlet } from "@tanstack/react-router"
export const Route = createFileRoute("/portal/licenses")({ component: () => <Outlet /> })
