import { createFileRoute, Outlet } from "@tanstack/react-router"
export const Route = createFileRoute("/portal/profile")({ component: () => <Outlet /> })
