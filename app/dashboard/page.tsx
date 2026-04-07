"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { KPITiles } from "@/components/kpi-tiles"
import { FiltersPanel } from "@/components/filters-panel"
import { ChartsArea } from "@/components/charts-area"
import { costsData } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export type FilterState = {
  subsystems: string[]
  dateVersion: "Current" | "Last Quarter" | "Last Year"
  selectedSubsystem: string | null
  selectedSubcomponent: string | null
}

export type DrilldownState = {
  selectedSubsystem: string | null
  selectedCategory: "Labor" | "Non-Labor" | null
  selectedSubArea: string | null
}

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterState>({
    subsystems: costsData.map((d) => d.subsystem),
    dateVersion: "Current",
    selectedSubsystem: null,
    selectedSubcomponent: null,
  })

  const [drilldown, setDrilldown] = useState<DrilldownState>({
    selectedSubsystem: null,
    selectedCategory: null,
    selectedSubArea: null,
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </Button>
          </Link>
        </div>

        <KPITiles filters={filters} drilldown={drilldown} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <FiltersPanel filters={filters} setFilters={setFilters} />
          </div>

          <div className="lg:col-span-3">
            <ChartsArea filters={filters} drilldown={drilldown} setDrilldown={setDrilldown} />
          </div>
        </div>
      </main>
    </div>
  )
}
