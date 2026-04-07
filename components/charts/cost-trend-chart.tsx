"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Bar,
  ComposedChart,
} from "recharts"
import { buildCostData, subsystemBuildCostData, varianceData } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type CostTrendChartProps = {
  filters: FilterState
}

export function CostTrendChart({ filters }: CostTrendChartProps) {
  const filteredBuildCostData = filters.selectedSubsystem
    ? subsystemBuildCostData.filter((d) => d.subsystem === filters.selectedSubsystem)
    : buildCostData

  // Calculate cost trend summary
  const startCost = filteredBuildCostData[0]?.current || 0
  const endCost = filteredBuildCostData[filteredBuildCostData.length - 1]?.current || 0
  const delta = endCost - startCost

  const effectiveSubsystem = filters.selectedSubsystem || "Fuselage"
  const filteredVarianceData = varianceData.filter((d) => d.subsystem === effectiveSubsystem && d.buildNumber >= 91)

  const costs = filteredBuildCostData.map((d) => d.current)
  const minCost = Math.min(...costs)
  const maxCost = Math.max(...costs)
  const yAxisDomain = [Math.floor(minCost - 0.5), Math.ceil(maxCost + 0.5)]

  const expectedVsActualData = filteredBuildCostData.map((d) => ({
    buildNumber: d.buildNumber,
    expected: d.target,
    actual: d.current,
    variance: Number((d.current - d.target).toFixed(2)),
  }))

  return (
    <div className="space-y-6">
      {/* Cost Trend Chart */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">
          Cost Trend by Build{filters.selectedSubsystem ? ` - ${filters.selectedSubsystem}` : ""}
        </h3>
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={filteredBuildCostData} margin={{ top: 5, right: 30, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="buildNumber" label={{ value: "Build Number", position: "insideBottom", offset: -10 }} />
              <YAxis label={{ value: "Unit Cost ($M)", angle: -90, position: "insideLeft" }} domain={yAxisDomain} />
              <Tooltip
                formatter={(value: number) => `$${value.toFixed(1)}M`}
                labelFormatter={(label) => `Build #${label}`}
                contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb" }}
              />
              <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: "10px" }} />
              <Line type="monotone" dataKey="current" stroke="#3b82f6" strokeWidth={2} name="Current" dot={false} />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Target"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {/* Cost Trend Summary */}
        <p className="text-sm text-gray-600">
          Cost Trend: ${startCost.toFixed(1)}M → ${endCost.toFixed(1)}M (Δ${delta.toFixed(1)}M)
        </p>
      </div>

      {/* Divider */}
      <div className="border-t pt-6" />

      {/* Expected vs Actual Cost with Variance Chart */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">
          Expected vs Actual Cost by Build{filters.selectedSubsystem ? ` - ${filters.selectedSubsystem}` : ""}
        </h3>
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={expectedVsActualData} margin={{ top: 5, right: 30, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="buildNumber" label={{ value: "Build Number", position: "insideBottom", offset: -10 }} />
              <YAxis label={{ value: "Unit Cost ($M)", angle: -90, position: "insideLeft" }} />
              <Tooltip
                formatter={(value: number, name: string) => {
                  if (name === "Variance") return `$${value.toFixed(2)}M`
                  return `$${value.toFixed(1)}M`
                }}
                labelFormatter={(label) => `Build #${label}`}
                contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb" }}
              />
              <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: "10px" }} />
              <Bar dataKey="variance" fill="#f59e0b" name="Variance" opacity={0.6} />
              <Line
                type="monotone"
                dataKey="expected"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Expected"
                dot={false}
              />
              <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} name="Actual" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-gray-600">
          Variance bars show the difference between actual and expected cost for each build. Positive values indicate
          cost overruns.
        </p>
      </div>

      {/* Divider */}
      <div className="border-t pt-6" />

      {/* Variance Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">
            Variance Breakdown by Build (Last 10 Builds)
            {effectiveSubsystem && ` - ${effectiveSubsystem}`}
          </h3>
        </div>

        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={filteredVarianceData} margin={{ top: 5, right: 30, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="buildNumber" label={{ value: "Build Number", position: "insideBottom", offset: -10 }} />
              <YAxis label={{ value: "Variance ($M)", angle: -90, position: "insideLeft" }} />
              <Tooltip
                formatter={(value: number) => `$${value.toFixed(2)}M`}
                labelFormatter={(label) => `Build #${label}`}
                contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb" }}
              />
              <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: "10px" }} />
              <Bar dataKey="labor" fill="#3b82f6" name="Labor" />
              <Bar dataKey="mixChange" fill="#8b5cf6" name="Mix Change" />
              <Bar dataKey="routingChange" fill="#f59e0b" name="Routing Change" />
              <Bar dataKey="priceChange" fill="#10b981" name="Price Change" />
              <Line
                type="monotone"
                dataKey="totalVariance"
                stroke="#ef4444"
                strokeWidth={2}
                name="Total Variance"
                dot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Variance Summary (Last 10 Builds) */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-semibold mb-3 text-gray-700">Variance Summary (Last 10 Builds)</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-2 px-2 font-semibold text-gray-700">Build #</th>
                  <th className="text-right py-2 px-2 font-semibold text-gray-700">Labor</th>
                  <th className="text-right py-2 px-2 font-semibold text-gray-700">Mix Change</th>
                  <th className="text-right py-2 px-2 font-semibold text-gray-700">Price Change</th>
                  <th className="text-right py-2 px-2 font-semibold text-gray-700">Routing Change</th>
                  <th className="text-right py-2 px-2 font-semibold text-gray-700">Total Variance</th>
                </tr>
              </thead>
              <tbody>
                {filteredVarianceData.map((item) => (
                  <tr key={item.buildNumber} className="border-b border-gray-200 last:border-0">
                    <td className="py-2 px-2 font-medium text-gray-700">{item.buildNumber}</td>
                    <td className={`text-right py-2 px-2 ${item.labor >= 0 ? "text-red-600" : "text-green-600"}`}>
                      ${item.labor.toFixed(2)}M
                    </td>
                    <td className={`text-right py-2 px-2 ${item.mixChange >= 0 ? "text-red-600" : "text-green-600"}`}>
                      ${item.mixChange.toFixed(2)}M
                    </td>
                    <td className={`text-right py-2 px-2 ${item.priceChange >= 0 ? "text-red-600" : "text-green-600"}`}>
                      ${item.priceChange.toFixed(2)}M
                    </td>
                    <td
                      className={`text-right py-2 px-2 ${item.routingChange >= 0 ? "text-red-600" : "text-green-600"}`}
                    >
                      ${item.routingChange.toFixed(2)}M
                    </td>
                    <td
                      className={`text-right py-2 px-2 font-semibold ${item.totalVariance >= 0 ? "text-red-600" : "text-green-600"}`}
                    >
                      ${item.totalVariance.toFixed(2)}M
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
