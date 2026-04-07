"use client"

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { formatCurrency } from "@/lib/second-level-data"
import type { CostDriverBreakdown, CostTotals } from "@/lib/cost-waterfall-data"

type Props = {
  data: CostDriverBreakdown[]
  totals: CostTotals
  mode: "labor" | "nonlabor"
  showPercent: boolean
  onBarClick?: (driverSlug: string) => void
}

export function WaterfallActualVsTarget({ data, totals, mode, showPercent, onBarClick }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[400px] text-gray-500">
        <p>No cost driver data available for this subsystem.</p>
      </div>
    )
  }

  if (!totals) {
    return (
      <div className="flex items-center justify-center h-[400px] text-gray-500">
        <p>Loading cost totals...</p>
      </div>
    )
  }

  // Calculate cumulative values for waterfall
  const chartData: any[] = []
  let cumulativeActual = 0
  let cumulativeTarget = 0

  data.forEach((driver, index) => {
    const actualValue = showPercent
      ? totals.targetTotalPerUnit_$ > 0
        ? (driver.actualPerUnit_$ / totals.targetTotalPerUnit_$) * 100
        : 0
      : driver.actualPerUnit_$ / 1000 // Convert to $K

    const targetValue = showPercent
      ? totals.targetTotalPerUnit_$ > 0
        ? (driver.targetPerUnit_$ / totals.targetTotalPerUnit_$) * 100
        : 0
      : driver.targetPerUnit_$ / 1000

    chartData.push({
      label: driver.driverLabel,
      driverSlug: driver.driverSlug,
      start: cumulativeActual,
      actualIncrement: actualValue,
      cumulativeActual: cumulativeActual + actualValue,
      cumulativeTarget: cumulativeTarget + targetValue,
      actualPerUnit: driver.actualPerUnit_$,
      targetPerUnit: driver.targetPerUnit_$,
    })

    cumulativeActual += actualValue
    cumulativeTarget += targetValue
  })

  // Add total bar
  chartData.push({
    label: "Total",
    driverSlug: "total",
    start: 0,
    actualIncrement: cumulativeActual,
    cumulativeActual: cumulativeActual,
    cumulativeTarget: cumulativeTarget,
    actualPerUnit: totals.actualTotalPerUnit_$,
    targetPerUnit: totals.targetTotalPerUnit_$,
    isTotal: true,
  })

  const yAxisLabel = showPercent ? "% of Target" : "Cost ($K)"
  const maxValue = Math.max(cumulativeActual, cumulativeTarget) * 1.1

  return (
    <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="label" angle={-45} textAnchor="end" height={120} fontSize={11} />
        <YAxis
          label={{ value: yAxisLabel, angle: -90, position: "insideLeft" }}
          domain={[0, maxValue]}
          tickFormatter={(value) => (showPercent ? `${value.toFixed(0)}%` : `$${value.toFixed(0)}K`)}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload
              return (
                <div className="bg-white p-3 border border-gray-200 rounded shadow-lg text-sm">
                  <p className="font-semibold mb-2">{data.label}</p>
                  <p className="text-blue-600">
                    Actual: {formatCurrency(data.actualPerUnit, 1)}
                    {showPercent && ` (${((data.actualPerUnit / totals.targetTotalPerUnit_$) * 100).toFixed(1)}%)`}
                  </p>
                  <p className="text-green-600">
                    Target: {formatCurrency(data.targetPerUnit, 1)}
                    {showPercent && ` (${((data.targetPerUnit / totals.targetTotalPerUnit_$) * 100).toFixed(1)}%)`}
                  </p>
                  <p className="text-gray-600 mt-1">
                    Cumulative Actual: {formatCurrency(data.cumulativeActual * 1000, 1)}
                  </p>
                  <p className="text-gray-600">Cumulative Target: {formatCurrency(data.cumulativeTarget * 1000, 1)}</p>
                </div>
              )
            }
            return null
          }}
        />
        <Legend
          verticalAlign="top"
          align="right"
          wrapperStyle={{ paddingBottom: "10px" }}
          iconType="line"
          formatter={(value) => <span className="text-sm">{value}</span>}
        />
        {/* Invisible bar for positioning */}
        <Bar dataKey="start" stackId="a" fill="transparent" />
        {/* Actual waterfall bars */}
        <Bar
          dataKey="actualIncrement"
          stackId="a"
          name="Actual"
          onClick={(data) => {
            if (onBarClick && !data.isTotal) {
              onBarClick(data.driverSlug)
            }
          }}
          cursor={onBarClick ? "pointer" : "default"}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.isTotal ? "#3b82f6" : "#60a5fa"} />
          ))}
        </Bar>
        {/* Target step line */}
        <Line
          type="stepAfter"
          dataKey="cumulativeTarget"
          stroke="#10b981"
          strokeWidth={2}
          dot={{ r: 4, fill: "#10b981" }}
          name="Target (cumulative)"
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
