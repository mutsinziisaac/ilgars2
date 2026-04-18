import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES } from "@/lib/constants"
import { getAdminUnits, getAdminUnitChildren } from "@/data/admin-units"
import type { AdminUnit } from "@/data/types"
import { PlusIcon, ChevronRightIcon, ChevronDownIcon, GripVerticalIcon, TrashIcon, PencilIcon, SearchIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/admin-units/")({
  component: AdminUnitsPage,
})

function AdminUnitsPage() {
  const { country } = useAuth()
  const config = COUNTRIES[country]
  const topUnits = getAdminUnits(country)
  const [hierarchyLevels, setHierarchyLevels] = useState(config.adminUnitLabels)
  const [search, setSearch] = useState("")

  const handleAddLevel = () => {
    setHierarchyLevels([...hierarchyLevels, `Level ${hierarchyLevels.length + 1}`])
    toast.success("Level added")
  }

  const handleRemoveLevel = (i: number) => {
    setHierarchyLevels(hierarchyLevels.filter((_, idx) => idx !== i))
    toast.success("Level removed")
  }

  const handleSaveHierarchy = () => {
    toast.success("Hierarchy configuration saved")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Unit Management"
        description="Manage administrative unit hierarchy and units"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Admin Units" }]}
        actions={
          <Button asChild>
            <Link to="/admin/admin-units/create"><PlusIcon className="mr-1 size-4" /> Add Unit</Link>
          </Button>
        }
      />

      <Tabs defaultValue="units">
        <TabsList>
          <TabsTrigger value="hierarchy">Hierarchy Configuration</TabsTrigger>
          <TabsTrigger value="units">Admin Units</TabsTrigger>
        </TabsList>

        <TabsContent value="hierarchy" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Hierarchy Levels for {config.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {hierarchyLevels.map((level, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border p-3">
                  <GripVerticalIcon className="text-muted-foreground size-4 cursor-grab" />
                  <span className="bg-muted text-muted-foreground flex size-7 items-center justify-center rounded-full text-xs font-bold">
                    {i + 1}
                  </span>
                  <Input value={level} onChange={(e) => {
                    const updated = [...hierarchyLevels]
                    updated[i] = e.target.value
                    setHierarchyLevels(updated)
                  }} className="max-w-xs" />
                  {i > 0 && (
                    <Button variant="ghost" size="icon-sm" onClick={() => handleRemoveLevel(i)}>
                      <TrashIcon className="size-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={handleAddLevel}>
                  <PlusIcon className="mr-1 size-3" /> Add Level
                </Button>
                <Button size="sm" onClick={handleSaveHierarchy}>Save Configuration</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="units" className="mt-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative max-w-sm flex-1">
              <SearchIcon className="text-muted-foreground absolute left-3 top-1/2 size-4 -translate-y-1/2" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search units..." className="pl-9" />
            </div>
            <Button asChild>
              <Link to="/admin/admin-units/create"><PlusIcon className="mr-1 size-4" /> Add Unit</Link>
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {topUnits
                  .filter((u) => !search || u.name.toLowerCase().includes(search.toLowerCase()))
                  .map((unit) => (
                    <UnitRow key={unit.id} unit={unit} level={0} />
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function UnitRow({ unit, level }: { unit: AdminUnit; level: number }) {
  const [expanded, setExpanded] = useState(false)
  const children = expanded ? getAdminUnitChildren(unit.id) : []

  return (
    <>
      <div className="flex items-center gap-2 px-4 py-3 hover:bg-muted/50 transition-colors" style={{ paddingLeft: `${level * 24 + 16}px` }}>
        <button onClick={() => setExpanded(!expanded)} className="flex size-6 items-center justify-center rounded hover:bg-muted">
          {unit.childrenCount > 0 ? (
            expanded ? <ChevronDownIcon className="size-4" /> : <ChevronRightIcon className="size-4" />
          ) : <span className="size-4" />}
        </button>
        <div className="flex-1">
          <span className="font-medium text-sm">{unit.name}</span>
          <span className="text-muted-foreground ml-2 text-xs">({unit.code})</span>
        </div>
        <span className="text-muted-foreground text-xs">{unit.childrenCount} children</span>
        <Button variant="ghost" size="icon-xs" asChild>
          <Link to={`/admin/admin-units/${unit.id}`}><PencilIcon className="size-3" /></Link>
        </Button>
      </div>
      {expanded && children.map((child) => (
        <UnitRow key={child.id} unit={child} level={level + 1} />
      ))}
    </>
  )
}
