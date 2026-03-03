import { createFileRoute, Outlet } from "@tanstack/react-router"
export const Route = createFileRoute("/portal/natural-resources")({ component: () => <Outlet /> })
