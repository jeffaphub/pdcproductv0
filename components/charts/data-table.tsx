"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download, ArrowUpDown } from "lucide-react"
import { costsData } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type DataTableViewProps = {
  filters: FilterState
}

type SortConfig = {
  key: keyof (typeof costsData)[0] | "total"
  direction: "asc" | "desc"
}

export function DataTableView({ filters }: DataTableViewProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  // Filter data
  let tableData = costsData
    .filter((row) => filters.subsystems.includes(row.subsystem))
    .map((row) => ({
      ...row,
      labor: row.labor,
      nonLabor: row.nonLabor,
      total: row.labor + row.nonLabor,
    }))

  // Apply search
  if (searchTerm) {
    tableData = tableData.filter((row) => row.subsystem.toLowerCase().includes(searchTerm.toLowerCase()))
  }

  // Apply sorting
  if (sortConfig) {
    tableData.sort((a, b) => {
      const aVal = a[sortConfig.key]
      const bVal = b[sortConfig.key]

      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1
      return 0
    })
  }

  const handleSort = (key: SortConfig["key"]) => {
    setSortConfig((current) => {
      if (current?.key === key) {
        return {
          key,
          direction: current.direction === "asc" ? "desc" : "asc",
        }
      }
      return { key, direction: "asc" }
    })
  }

  const exportToCSV = () => {
    const headers = ["Subsystem", "Labor ($M)", "Non-Labor ($M)", "Total ($M)"]
    const rows = tableData.map((row) => [
      row.subsystem,
      row.labor.toFixed(1),
      row.nonLabor.toFixed(1),
      row.total.toFixed(1),
    ])

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "cost-data.csv"
    a.click()
  }

  // Calculate totals
  const totals = {
    labor: tableData.reduce((sum, row) => sum + row.labor, 0),
    nonLabor: tableData.reduce((sum, row) => sum + row.nonLabor, 0),
    total: tableData.reduce((sum, row) => sum + row.total, 0),
  }

  const SortButton = ({ column }: { column: SortConfig["key"] }) => (
    <Button variant="ghost" size="sm" className="h-8 p-0 hover:bg-transparent" onClick={() => handleSort(column)}>
      <ArrowUpDown className="h-4 w-4" />
    </Button>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <Input
          placeholder="Search subsystems..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Button onClick={exportToCSV} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3 font-semibold">
                <div className="flex items-center gap-2">
                  Subsystem
                  <SortButton column="subsystem" />
                </div>
              </th>
              <th className="text-right p-3 font-semibold">
                <div className="flex items-center justify-end gap-2">
                  Labor ($M)
                  <SortButton column="labor" />
                </div>
              </th>
              <th className="text-right p-3 font-semibold">
                <div className="flex items-center justify-end gap-2">
                  Non-Labor ($M)
                  <SortButton column="nonLabor" />
                </div>
              </th>
              <th className="text-right p-3 font-semibold">
                <div className="flex items-center justify-end gap-2">
                  Total ($M)
                  <SortButton column="total" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3">{row.subsystem}</td>
                <td className="p-3 text-right font-mono text-blue-600">${row.labor.toFixed(1)}</td>
                <td className="p-3 text-right font-mono text-orange-600">${row.nonLabor.toFixed(1)}</td>
                <td className="p-3 text-right font-mono font-semibold">${row.total.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50 font-semibold border-t-2">
            <tr>
              <td className="p-3">Grand Total</td>
              <td className="p-3 text-right text-blue-600">${totals.labor.toFixed(1)}</td>
              <td className="p-3 text-right text-orange-600">${totals.nonLabor.toFixed(1)}</td>
              <td className="p-3 text-right">${totals.total.toFixed(1)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="text-sm text-gray-600">
        Showing {tableData.length} of {costsData.length} subsystems
      </div>
    </div>
  )
}
