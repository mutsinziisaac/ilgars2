import { createFileRoute, Outlet } from "@tanstack/react-router"
export const Route = createFileRoute("/admin/sanitation")({ component: () => <Outlet /> })
