import { useState, useMemo } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowUpDown, SearchIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { EmptyState } from "./empty-state"

export interface Column<T> {
  key: string
  header: string
  cell?: (row: T) => React.ReactNode
  accessor?: (row: T) => string | number
  sortable?: boolean
  className?: string
}

export interface Filter {
  key: string
  label: string
  options: { label: string; value: string }[]
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  searchable?: boolean
  searchPlaceholder?: string
  filters?: Filter[]
  pageSize?: number
  onRowClick?: (row: T) => void
  emptyTitle?: string
  emptyDescription?: string
}

export function DataTable<T extends { id?: string }>({
  data,
  columns,
  searchable,
  searchPlaceholder = "Search...",
  filters,
  pageSize = 10,
  onRowClick,
  emptyTitle = "No data found",
  emptyDescription,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")
  const [page, setPage] = useState(0)
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({})

  const filtered = useMemo(() => {
    let result = data

    if (search) {
      const q = search.toLowerCase()
      result = result.filter((row) =>
        columns.some((col) => {
          const val = col.accessor ? col.accessor(row) : (row as Record<string, unknown>)[col.key]
          return String(val ?? "").toLowerCase().includes(q)
        })
      )
    }

    for (const [key, value] of Object.entries(activeFilters)) {
      if (value && value !== "__all__") {
        result = result.filter((row) => {
          const v = (row as Record<string, unknown>)[key]
          return String(v ?? "").toLowerCase() === value.toLowerCase()
        })
      }
    }

    if (sortKey) {
      const col = columns.find((c) => c.key === sortKey)
      result = [...result].sort((a, b) => {
        const aVal = col?.accessor ? col.accessor(a) : (a as Record<string, unknown>)[sortKey]
        const bVal = col?.accessor ? col.accessor(b) : (b as Record<string, unknown>)[sortKey]
        const cmp = String(aVal ?? "").localeCompare(String(bVal ?? ""), undefined, { numeric: true })
        return sortDir === "asc" ? cmp : -cmp
      })
    }

    return result
  }, [data, search, sortKey, sortDir, columns, activeFilters])

  const totalPages = Math.ceil(filtered.length / pageSize)
  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize)

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  return (
    <div className="space-y-4">
      {(searchable || (filters && filters.length > 0)) && (
        <div className="flex flex-wrap items-center gap-3">
          {searchable && (
            <div className="relative max-w-xs flex-1">
              <SearchIcon className="text-muted-foreground absolute left-3 top-1/2 size-4 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0) }}
                placeholder={searchPlaceholder}
                className="pl-9"
              />
            </div>
          )}
          {filters?.map((f) => (
            <Select
              key={f.key}
              value={activeFilters[f.key] ?? "__all__"}
              onValueChange={(v) => { setActiveFilters((p) => ({ ...p, [f.key]: v })); setPage(0) }}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={f.label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__all__">All {f.label}</SelectItem>
                {f.options.map((o) => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>
      )}

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.sortable ? (
                    <button
                      onClick={() => handleSort(col.key)}
                      className="flex items-center gap-1 hover:text-foreground"
                    >
                      {col.header}
                      <ArrowUpDown className="size-3" />
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length}>
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </TableCell>
              </TableRow>
            ) : (
              paged.map((row, i) => (
                <TableRow
                  key={(row as Record<string, unknown>).id as string ?? i}
                  className={cn(onRowClick && "cursor-pointer hover:bg-muted/50")}
                  onClick={() => onRowClick?.(row)}
                >
                  {columns.map((col) => (
                    <TableCell key={col.key} className={col.className}>
                      {col.cell
                        ? col.cell(row)
                        : String((row as Record<string, unknown>)[col.key] ?? "")}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Showing {page * pageSize + 1}-{Math.min((page + 1) * pageSize, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon-sm" disabled={page === 0} onClick={() => setPage(page - 1)}>
              <ChevronLeftIcon className="size-4" />
            </Button>
            <span className="px-2">Page {page + 1} of {totalPages}</span>
            <Button variant="outline" size="icon-sm" disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)}>
              <ChevronRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
