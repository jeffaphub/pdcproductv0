"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, Download, AlertCircle } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { getDetailDataBySlug, calculateLaborOpDetailCost, formatCurrency } from "@/lib/second-level-data"
import { toSlug } from "@/lib/utils"

type SecondLevelLaborDrilldownProps = {
  subsystem: string
  operation: string
  onBack: () => void
}

export function SecondLevelLaborDrilldown({ subsystem, operation, onBack }: SecondLevelLaborDrilldownProps) {
  const subsystemSlug = toSlug(subsystem)
  const operationSlug = toSlug(operation)

  const detailData = getDetailDataBySlug(subsystemSlug)

  if (!detailData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm">
          <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
            Back
          </Button>
        </div>
        <Card className="p-12 text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">No detail data available for {subsystem}.</p>
          <Button onClick={onBack}>Back to Drilldown</Button>
        </Card>
      </div>
    )
  }

  const details = detailData.laborOpDetails.filter(
    (d) => d.subsystemSlug === subsystemSlug && d.operationSlug === operationSlug,
  )

  if (details.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm">
          <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
            Overview
          </Button>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="font-medium">{subsystem}</span>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="font-medium">Labor</span>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="font-semibold">{operation}</span>
        </div>

        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">
            No rows found for {subsystem} • Labor • {operation}
          </p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this operation.</p>
          <div className="flex gap-3 justify-center">
            <Button onClick={onBack} variant="outline">
              Back to Drilldown
            </Button>
            <Button variant="secondary">Upload CSV</Button>
          </div>
        </Card>
      </div>
    )
  }

  const chartData = details.map((d) => ({
    lineCell: d.lineCell,
    cost: calculateLaborOpDetailCost(d) / 1000,
    hours: d.actualHrsPerUnit,
  }))

  const totalCost = details.reduce((sum, d) => sum + calculateLaborOpDetailCost(d), 0)
  const totalHours = details.reduce((sum, d) => sum + d.actualHrsPerUnit, 0)

  const parentBarCost = totalCost // In real app, pass this from parent
  const scaleFactor = parentBarCost > 0 ? parentBarCost / Math.max(totalCost, 1e-9) : 1
  const needsNormalization = Math.abs(scaleFactor - 1) > 0.005 // >0.5% difference

  const exportCSV = () => {
    const headers = [
      "Line/Cell",
      "Station ID",
      "Shift",
      "Crew Size",
      "Std Hrs/Unit",
      "Actual Hrs/Unit",
      "Rate ($/hr)",
      "OT %",
      "Uptime %",
      "FPY %",
      "Rework %",
      "Cost ($)",
      "Comments",
    ]
    const rows = details.map((d) => [
      d.lineCell,
      d.stationId,
      d.shift,
      d.crewSize,
      d.stdHrsPerUnit.toFixed(2),
      d.actualHrsPerUnit.toFixed(2),
      d.loadedRatePerHr,
      d.overtimePct.toFixed(1),
      d.uptimePct.toFixed(1),
      d.fpyPct.toFixed(1),
      d.reworkHrPct.toFixed(1),
      calculateLaborOpDetailCost(d).toFixed(2),
      d.comments,
    ])

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${subsystem}_${operation}_detail.csv`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
          Overview
        </Button>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-medium">{subsystem}</span>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-medium">Labor</span>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-semibold">{operation}</span>
      </div>

      {/* Context Line */}
      <Card className="p-4 bg-blue-50">
        <p className="text-sm">
          <span className="font-semibold">Focused on:</span> {subsystem} • Labor • {operation}
        </p>
      </Card>

      {/* Hours/Unit by Line Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Hours/Unit by Line/Cell</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="lineCell" />
            <YAxis label={{ value: "Hours/Unit", angle: -90, position: "insideLeft" }} />
            <Tooltip
              formatter={(value: number) => value.toFixed(1)}
              contentStyle={{ fontSize: "12px" }}
              labelStyle={{ fontWeight: "bold" }}
            />
            <Bar
              dataKey="hours"
              fill="#3b82f6"
              label={{ position: "top", fontSize: 10, formatter: (v: number) => v.toFixed(1) }}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Detailed Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{operation} Operations Detail</h3>
          <Button onClick={exportCSV} size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 font-semibold">Line/Cell</th>
                <th className="text-left p-3 font-semibold">Station ID</th>
                <th className="text-left p-3 font-semibold">Shift</th>
                <th className="text-right p-3 font-semibold">Crew</th>
                <th className="text-right p-3 font-semibold">Std Hrs</th>
                <th className="text-right p-3 font-semibold">Actual Hrs</th>
                <th className="text-right p-3 font-semibold">Rate</th>
                <th className="text-right p-3 font-semibold">OT%</th>
                <th className="text-right p-3 font-semibold">Uptime%</th>
                <th className="text-right p-3 font-semibold">FPY%</th>
                <th className="text-right p-3 font-semibold">Cost</th>
                <th className="text-left p-3 font-semibold">Comments</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const cost = calculateLaborOpDetailCost(detail)
                return (
                  <tr key={index} className={`border-b ${detail.bottleneckFlag ? "bg-red-50" : "hover:bg-gray-50"}`}>
                    <td className="p-3">{detail.lineCell}</td>
                    <td className="p-3 font-mono text-xs">{detail.stationId}</td>
                    <td className="p-3 text-xs">{detail.shift}</td>
                    <td className="p-3 text-right">{detail.crewSize}</td>
                    <td className="p-3 text-right font-mono">{detail.stdHrsPerUnit.toFixed(2)}</td>
                    <td className="p-3 text-right font-mono">
                      <span
                        className={detail.actualHrsPerUnit > detail.stdHrsPerUnit ? "text-red-600" : "text-green-600"}
                      >
                        {detail.actualHrsPerUnit.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono">${detail.loadedRatePerHr}</td>
                    <td className="p-3 text-right">{detail.overtimePct.toFixed(1)}%</td>
                    <td className="p-3 text-right">{detail.uptimePct.toFixed(1)}%</td>
                    <td className="p-3 text-right">{detail.fpyPct.toFixed(1)}%</td>
                    <td className="p-3 text-right font-mono font-semibold">{formatCurrency(cost, 1)}</td>
                    <td className="p-3 text-xs text-gray-600">{detail.comments}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={5} className="p-3 font-semibold">
                  Total
                </td>
                <td className="p-3 text-right font-mono font-bold">{totalHours.toFixed(2)}</td>
                <td colSpan={4}></td>
                <td className="p-3 text-right font-mono font-bold text-lg">
                  {formatCurrency(totalCost, 1)}
                  {needsNormalization && <span className="ml-2 text-xs font-normal text-gray-500">(normalized)</span>}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {needsNormalization && (
          <div className="mt-3 text-xs text-gray-600">
            <span className="inline-block px-2 py-1 rounded bg-gray-100">ℹ️ Totals normalized to parent bar cost</span>
          </div>
        )}
      </Card>

      <Button onClick={onBack} variant="outline">
        Back to Drilldown
      </Button>
    </div>
  )
}
