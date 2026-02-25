"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StackedBarChart } from "@/components/charts/stacked-bar-chart"
import { SunburstChart } from "@/components/charts/sunburst-chart"
import { TreeMapChart } from "@/components/charts/treemap-chart"
import { CostTrendChart } from "@/components/charts/cost-trend-chart"
import { IndentedBOM } from "@/components/charts/indented-bom"
import { DataTableView } from "@/components/charts/data-table"
import { EnhancedDrilldownView } from "@/components/charts/enhanced-drilldown-view"
import { WaterfallChart } from "@/components/charts/waterfall-chart"
import { costsData } from "@/lib/data"
import type { FilterState, DrilldownState } from "@/app/dashboard/page"

type ChartsAreaProps = {
  filters: FilterState
  drilldown: DrilldownState
  setDrilldown: (drilldown: DrilldownState) => void
}

export function ChartsArea({ filters, drilldown, setDrilldown }: ChartsAreaProps) {
  const [activeTab, setActiveTab] = useState("labor-vs-nonlabor")

  const handleBarClick = (itemName: string) => {
    const isSubsystem = costsData.some((row) => row.subsystem === itemName)

    if (isSubsystem) {
      setDrilldown({
        selectedSubsystem: itemName,
        selectedCategory: null,
        selectedSubArea: null,
      })
      setActiveTab("drilldown")
    }
  }

  const handleBackToOverview = () => {
    setDrilldown({
      selectedSubsystem: null,
      selectedCategory: null,
      selectedSubArea: null,
    })
    setActiveTab("labor-vs-nonlabor")
  }

  const handleViewBOM = () => {
    setActiveTab("indented-bom")
  }

  return (
    <Card className="shadow-sm">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
          <TabsTrigger value="labor-vs-nonlabor" className="rounded-none">
            Labor vs. Non-Labor
          </TabsTrigger>
          <TabsTrigger value="sunburst" className="rounded-none">
            Sunburst
          </TabsTrigger>
          <TabsTrigger value="treemap" className="rounded-none">
            TreeMap
          </TabsTrigger>
          <TabsTrigger value="cost-trend" className="rounded-none">
            Cost Trend
          </TabsTrigger>
          <TabsTrigger value="indented-bom" className="rounded-none">
            Indented BOM
          </TabsTrigger>
          <TabsTrigger value="data-table" className="rounded-none">
            Data Table
          </TabsTrigger>
          {drilldown.selectedSubsystem && (
            <TabsTrigger value="drilldown" className="rounded-none">
              Drilldown
            </TabsTrigger>
          )}
        </TabsList>

        <div className="p-6">
          <TabsContent value="labor-vs-nonlabor" className="mt-0">
            <div className="space-y-6">
              <StackedBarChart filters={filters} onBarClick={handleBarClick} />
              <WaterfallChart filters={filters} />
            </div>
          </TabsContent>

          <TabsContent value="sunburst" className="mt-0">
            <SunburstChart filters={filters} />
          </TabsContent>

          <TabsContent value="treemap" className="mt-0">
            <div className="space-y-6">
              <TreeMapChart filters={filters} />
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Detailed Cost Breakdown</h3>
                <DataTableView filters={filters} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cost-trend" className="mt-0">
            <CostTrendChart filters={filters} />
          </TabsContent>

          <TabsContent value="indented-bom" className="mt-0">
            <IndentedBOM drilldown={drilldown} onBack={handleBackToOverview} />
          </TabsContent>

          <TabsContent value="data-table" className="mt-0">
            <DataTableView filters={filters} />
          </TabsContent>

          {drilldown.selectedSubsystem && (
            <TabsContent value="drilldown" className="mt-0">
              <EnhancedDrilldownView subsystem={drilldown.selectedSubsystem} onBack={handleBackToOverview} />
            </TabsContent>
          )}
        </div>
      </Tabs>
    </Card>
  )
}
