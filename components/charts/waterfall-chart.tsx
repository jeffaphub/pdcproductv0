"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { costsData } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type WaterfallChartProps = {
  filters: FilterState
}

export function WaterfallChart({ filters }: WaterfallChartProps) {
  // Filter data based on selected subsystem
  const filteredData = filters.selectedSubsystem
    ? costsData.filter((row) => row.subsystem === filters.selectedSubsystem)
    : costsData

  const waterfallData = []
  let cumulativeTotal = 0

  filteredData.forEach((row, index) => {
    const subsystemTotal = row.labor + row.nonLabor
    const start = cumulativeTotal
    cumulativeTotal += subsystemTotal

    waterfallData.push({
      subsystem: row.subsystem,
      start: start,
      labor: row.labor,
      nonLabor: row.nonLabor,
      total: subsystemTotal,
      end: cumulativeTotal,
      isTotal: false,
    })
  })

  // Add total bar at the end
  const totalLabor = filteredData.reduce((sum, row) => sum + row.labor, 0)
  const totalNonLabor = filteredData.reduce((sum, row) => sum + row.nonLabor, 0)

  waterfallData.push({
    subsystem: "Total",
    start: 0,
    labor: totalLabor,
    nonLabor: totalNonLabor,
    total: cumulativeTotal,
    end: cumulativeTotal,
    isTotal: true,
  })

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="font-semibold">{data.subsystem}</p>
          <p className="text-sm" style={{ color: "#3b82f6" }}>
            Labor: ${data.labor.toFixed(2)}M
          </p>
          <p className="text-sm" style={{ color: "#f97316" }}>
            Non-Labor: ${data.nonLabor.toFixed(2)}M
          </p>
          <p className="text-sm font-medium">Total: ${data.total.toFixed(2)}M</p>
        </div>
      )
    }
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cost Waterfall by Subsystem</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subsystem" angle={-45} textAnchor="end" height={100} />
            <YAxis label={{ value: "Cost ($M)", angle: -90, position: "insideLeft" }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend verticalAlign="top" height={36} />
            {/* Invisible bar to create the starting position */}
            <Bar dataKey="start" stackId="a" fill="transparent" />
            <Bar dataKey="labor" stackId="a" name="Labor" fill="#3b82f6" />
            <Bar dataKey="nonLabor" stackId="a" name="Non-Labor" fill="#f97316" />
          </ComposedChart>
        </ResponsiveContainer>
        <div className="mt-4 text-sm text-muted-foreground text-center">
          Total Unit Cost: ${cumulativeTotal.toFixed(2)}M (Labor: ${totalLabor.toFixed(2)}M, Non-Labor: $
          {totalNonLabor.toFixed(2)}M)
        </div>
      </CardContent>
    </Card>
  )
}
