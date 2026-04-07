"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download } from "lucide-react"
import { WaterfallActualVsTarget } from "./charts/waterfall-actual-vs-target"
import { buildBreakdown, calculateTotals, sortByAbsoluteImpact, productForecastSeed } from "@/lib/cost-waterfall-data"
import { formatCurrency } from "@/lib/second-level-data"
import { toSlug } from "@/lib/utils"

type Props = {
  subsystem: string
  onNavigateToDriver?: (mode: "labor" | "nonlabor", driverSlug: string) => void
}

export function CostWaterfallPanel({ subsystem, onNavigateToDriver }: Props) {
  const subsystemSlug = toSlug(subsystem) as "wing" | "fuselage" | "landing-gear"
  const [mode, setMode] = useState<"labor" | "nonlabor">("labor")
  const [showPercent, setShowPercent] = useState(false)

  const forecast = productForecastSeed.find((f) => f.subsystemSlug === subsystemSlug)
  if (!forecast) {
    return (
      <Card className="p-6">
        <p className="text-gray-600">Forecast data not available for this subsystem.</p>
      </Card>
    )
  }

  const breakdowns = buildBreakdown(subsystemSlug, mode)
  const sortedBreakdowns = sortByAbsoluteImpact(breakdowns)
  const totals = calculateTotals(breakdowns)

  const totalOverage_$ = totals.actualTotalPerUnit_$ - totals.targetTotalPerUnit_$
  const totalOveragePct = totals.targetTotalPerUnit_$ > 0 ? (totalOverage_$ / totals.targetTotalPerUnit_$) * 100 : 0
  const targetableOpportunity_$ = Math.max(0, totalOverage_$) * forecast.futureQtyUnits

  // Calculate labor vs non-labor contribution
  const laborBreakdowns = buildBreakdown(subsystemSlug, "labor")
  const nonLaborBreakdowns = buildBreakdown(subsystemSlug, "nonlabor")
  const laborTotals = calculateTotals(laborBreakdowns)
  const nonLaborTotals = calculateTotals(nonLaborBreakdowns)
  const laborOverage = laborTotals.actualTotalPerUnit_$ - laborTotals.targetTotalPerUnit_$
  const nonLaborOverage = nonLaborTotals.actualTotalPerUnit_$ - nonLaborTotals.targetTotalPerUnit_$

  const handleBarClick = (driverSlug: string) => {
    if (onNavigateToDriver) {
      onNavigateToDriver(mode, driverSlug)
    }
  }

  const exportCSV = () => {
    const headers = ["Driver", "Actual $/unit", "Target $/unit", "Δ $/unit", "Δ % of Target", "Rank (by |Δ|)"]
    const rows = sortedBreakdowns.map((b, index) => {
      const delta = b.actualPerUnit_$ - b.targetPerUnit_$
      const deltaPct = b.targetPerUnit_$ > 0 ? (delta / b.targetPerUnit_$) * 100 : 0
      return [
        b.driverLabel,
        b.actualPerUnit_$.toFixed(2),
        b.targetPerUnit_$.toFixed(2),
        delta.toFixed(2),
        deltaPct.toFixed(1),
        (index + 1).toString(),
      ]
    })

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${subsystem}_cost_waterfall_${mode}.csv`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-xs text-gray-600 mb-1">Actual vs Target $/Unit</div>
          <div className="text-xl font-bold">
            {formatCurrency(totals.actualTotalPerUnit_$, 1)} vs {formatCurrency(totals.targetTotalPerUnit_$, 1)}
          </div>
          <div className="text-xs mt-1">
            <span className={totalOverage_$ > 0 ? "text-red-600" : "text-green-600"}>
              {totalOverage_$ > 0 ? "+" : ""}
              {formatCurrency(totalOverage_$, 1)} ({totalOveragePct > 0 ? "+" : ""}
              {totalOveragePct.toFixed(1)}%)
            </span>
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-xs text-gray-600 mb-1">Overage ({mode === "labor" ? "Labor" : "Non-Labor"})</div>
          <div className="text-xl font-bold">
            <span className={totalOverage_$ > 0 ? "text-red-600" : "text-green-600"}>
              {formatCurrency(Math.abs(totalOverage_$), 1)}
            </span>
          </div>
          <div className="text-xs text-gray-600 mt-1">
            Labor: {formatCurrency(laborOverage, 1)} | Non-Labor: {formatCurrency(nonLaborOverage, 1)}
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-xs text-gray-600 mb-1">Targetable Opportunity</div>
          <div className="text-xl font-bold text-orange-600">{formatCurrency(targetableOpportunity_$, 1)}</div>
          <div className="text-xs text-gray-600 mt-1">
            {forecast.horizonLabel}, Qty {forecast.futureQtyUnits}
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-xs text-gray-600 mb-1">Future Qty & Lifecycle</div>
          <div className="text-xl font-bold">{forecast.futureQtyUnits} units</div>
          <div className="mt-1">
            <span
              className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                forecast.lifecycleStage === "Ramp"
                  ? "bg-yellow-100 text-yellow-700"
                  : forecast.lifecycleStage === "Mature"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
              }`}
            >
              {forecast.lifecycleStage}
            </span>
          </div>
        </Card>
      </div>

      {/* Chart Controls */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Cost Waterfall (Actual vs Target)</h3>
          <div className="flex items-center gap-4">
            <Tabs value={mode} onValueChange={(v) => setMode(v as "labor" | "nonlabor")}>
              <TabsList>
                <TabsTrigger value="labor">Labor</TabsTrigger>
                <TabsTrigger value="nonlabor">Non-Labor</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button variant="outline" size="sm" onClick={() => setShowPercent(!showPercent)} className="text-xs">
              {showPercent ? "Show $" : "Show %"}
            </Button>
          </div>
        </div>

        <WaterfallActualVsTarget
          data={sortedBreakdowns}
          totals={totals}
          mode={mode}
          showPercent={showPercent}
          onBarClick={handleBarClick}
        />

        <p className="text-xs text-gray-500 mt-4 italic">
          Capacity = available; Loading = planned; Actual = runtime. Click bars to drill into driver details.
        </p>
      </Card>

      {/* Detail Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Driver Detail</h3>
          <Button onClick={exportCSV} size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 font-semibold">Driver</th>
                <th className="text-right p-3 font-semibold">Actual $/unit</th>
                <th className="text-right p-3 font-semibold">Target $/unit</th>
                <th className="text-right p-3 font-semibold">Δ $/unit</th>
                <th className="text-right p-3 font-semibold">Δ % of Target</th>
                <th className="text-center p-3 font-semibold">Rank (by |Δ|)</th>
                <th className="text-left p-3 font-semibold">Owner</th>
              </tr>
            </thead>
            <tbody>
              {sortedBreakdowns.map((breakdown, index) => {
                const delta = breakdown.actualPerUnit_$ - breakdown.targetPerUnit_$
                const deltaPct = breakdown.targetPerUnit_$ > 0 ? (delta / breakdown.targetPerUnit_$) * 100 : 0
                const owner =
                  mode === "labor"
                    ? "Mfg Eng."
                    : breakdown.driverLabel.includes("Purchased") || breakdown.driverLabel.includes("Material")
                      ? "Supply Chain"
                      : "Mfg Eng."

                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">{breakdown.driverLabel}</td>
                    <td className="p-3 text-right font-mono">{formatCurrency(breakdown.actualPerUnit_$, 1)}</td>
                    <td className="p-3 text-right font-mono text-gray-600">
                      {formatCurrency(breakdown.targetPerUnit_$, 1)}
                    </td>
                    <td className="p-3 text-right font-mono">
                      <span className={delta > 0 ? "text-red-600" : "text-green-600"}>
                        {delta > 0 ? "+" : ""}
                        {formatCurrency(delta, 1)}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono">
                      <span className={deltaPct > 0 ? "text-red-600" : "text-green-600"}>
                        {deltaPct > 0 ? "+" : ""}
                        {deltaPct.toFixed(1)}%
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                        #{index + 1}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                        {owner}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
