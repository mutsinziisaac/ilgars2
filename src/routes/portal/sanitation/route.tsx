import { createFileRoute, Outlet } from "@tanstack/react-router"
export const Route = createFileRoute("/portal/sanitation")({ component: () => <Outlet /> })
