"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WaterfallActualVsTarget } from "./waterfall-actual-vs-target"
import { getCostDriverBreakdown } from "@/lib/cost-waterfall-data"
import { formatCurrency } from "@/lib/utils"

type CostWaterfallPanelProps = {
  subsystem: string
  onNavigateToDetail?: (category: string, driver: string) => void
}

export function CostWaterfallPanel({ subsystem, onNavigateToDetail }: CostWaterfallPanelProps) {
  const [viewMode, setViewMode] = useState<"labor" | "nonlabor" | "all">("all")
  const [displayMode, setDisplayMode] = useState<"dollar" | "percent">("dollar")

  const breakdown = getCostDriverBreakdown(subsystem)

  if (!breakdown || !breakdown.drivers || breakdown.drivers.length === 0) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-center text-muted-foreground">No cost driver data available for this subsystem</p>
        </CardContent>
      </Card>
    )
  }

  const filteredDrivers =
    viewMode === "all"
      ? breakdown.drivers
      : breakdown.drivers.filter((d) => (viewMode === "labor" ? d.isLabor : !d.isLabor))

  const totals = breakdown.totals || {
    actualTotalPerUnit_$: 0,
    targetTotalPerUnit_$: 0,
    overagePerUnit_$: 0,
  }

  // Calculate summary metrics
  const totalActual = filteredDrivers.reduce((sum, d) => sum + d.actualPerUnit_$, 0)
  const totalTarget = filteredDrivers.reduce((sum, d) => sum + d.targetPerUnit_$, 0)
  const totalOverage = totalActual - totalTarget
  const totalTargetableOpportunity = filteredDrivers.reduce((sum, d) => sum + d.targetableOpportunity_$, 0)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Actual Cost</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(totalActual)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Target Cost</CardDescription>
            <CardTitle className="text-2xl">{formatCurrency(totalTarget)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Overage</CardDescription>
            <CardTitle className="text-2xl text-red-600">{formatCurrency(totalOverage)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Targetable Opportunity</CardDescription>
            <CardTitle className="text-2xl text-orange-600">{formatCurrency(totalTargetableOpportunity)}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Based on {breakdown.futureQty} future units</p>
          </CardContent>
        </Card>
      </div>

      {/* Waterfall Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Cost Waterfall: Actual vs Target</CardTitle>
              <CardDescription>Sorted by largest absolute impact</CardDescription>
            </div>
            <div className="flex gap-2">
              <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as any)}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="labor">Labor</TabsTrigger>
                  <TabsTrigger value="nonlabor">Non-Labor</TabsTrigger>
                </TabsList>
              </Tabs>
              <Tabs value={displayMode} onValueChange={(v) => setDisplayMode(v as any)}>
                <TabsList>
                  <TabsTrigger value="dollar">$</TabsTrigger>
                  <TabsTrigger value="percent">%</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <WaterfallActualVsTarget
            data={filteredDrivers}
            totals={totals}
            mode={viewMode === "labor" ? "labor" : "nonlabor"}
            showPercent={displayMode === "percent"}
            onBarClick={(driverSlug) => {
              if (onNavigateToDetail) {
                const driver = filteredDrivers.find((d) => d.driverSlug === driverSlug)
                if (driver) {
                  onNavigateToDetail(driver.isLabor ? "labor" : "nonlabor", driver.driverLabel)
                }
              }
            }}
          />
        </CardContent>
      </Card>

      {/* Detail Table */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Driver Details</CardTitle>
          <CardDescription>Detailed breakdown with owner assignments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Driver</th>
                  <th className="text-left p-2">Type</th>
                  <th className="text-right p-2">Actual</th>
                  <th className="text-right p-2">Target</th>
                  <th className="text-right p-2">Delta</th>
                  <th className="text-right p-2">Delta %</th>
                  <th className="text-right p-2">Targetable Opp.</th>
                  <th className="text-left p-2">Owner</th>
                </tr>
              </thead>
              <tbody>
                {filteredDrivers.map((driver, idx) => {
                  const delta = driver.actualPerUnit_$ - driver.targetPerUnit_$
                  const deltaPercent = driver.targetPerUnit_$ > 0 ? (delta / driver.targetPerUnit_$) * 100 : 0
                  return (
                    <tr key={idx} className="border-b hover:bg-muted/50">
                      <td className="p-2 font-medium">{driver.driverLabel}</td>
                      <td className="p-2">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs ${
                            driver.isLabor ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {driver.isLabor ? "Labor" : "Non-Labor"}
                        </span>
                      </td>
                      <td className="text-right p-2">{formatCurrency(driver.actualPerUnit_$)}</td>
                      <td className="text-right p-2">{formatCurrency(driver.targetPerUnit_$)}</td>
                      <td className={`text-right p-2 ${delta > 0 ? "text-red-600" : "text-green-600"}`}>
                        {formatCurrency(delta)}
                      </td>
                      <td className={`text-right p-2 ${deltaPercent > 0 ? "text-red-600" : "text-green-600"}`}>
                        {deltaPercent.toFixed(1)}%
                      </td>
                      <td className="text-right p-2 text-orange-600">
                        {formatCurrency(driver.targetableOpportunity_$)}
                      </td>
                      <td className="p-2 text-muted-foreground">{driver.owner}</td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 font-bold">
                  <td className="p-2" colSpan={2}>
                    Total
                  </td>
                  <td className="text-right p-2">{formatCurrency(totalActual)}</td>
                  <td className="text-right p-2">{formatCurrency(totalTarget)}</td>
                  <td className={`text-right p-2 ${totalOverage > 0 ? "text-red-600" : "text-green-600"}`}>
                    {formatCurrency(totalOverage)}
                  </td>
                  <td className={`text-right p-2 ${totalOverage > 0 ? "text-red-600" : "text-green-600"}`}>
                    {((totalOverage / totalTarget) * 100).toFixed(1)}%
                  </td>
                  <td className="text-right p-2 text-orange-600">{formatCurrency(totalTargetableOpportunity)}</td>
                  <td className="p-2"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
