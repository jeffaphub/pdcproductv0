"use client"

import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import type { AggregatedCapacityHours } from "@/lib/plant-capacity-data"

type CapacityComboChartProps = {
  data: AggregatedCapacityHours[]
  onPlantClick?: (plant: string) => void
}

export function CapacityComboChart({ data, onPlantClick }: CapacityComboChartProps) {
  const chartData = data.map((d) => ({
    plant: d.plant,
    labor: d.labor_demonstrated,
    autoclave: d.autoclave_demonstrated,
    test: d.test_demonstrated,
    heattreat: d.heattreat_demonstrated,
    required: d.total_required,
    totalDemonstrated: d.labor_demonstrated + d.autoclave_demonstrated + d.test_demonstrated + d.heattreat_demonstrated,
    utilization:
      d.labor_demonstrated + d.autoclave_demonstrated + d.test_demonstrated + d.heattreat_demonstrated > 0
        ? (d.total_required /
            (d.labor_demonstrated + d.autoclave_demonstrated + d.test_demonstrated + d.heattreat_demonstrated)) *
          100
        : 0,
  }))

  return (
    <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis
          dataKey="plant"
          label={{ value: "Plant", position: "insideBottom", offset: -10 }}
          tick={{ fontSize: 12 }}
        />
        <YAxis label={{ value: "Hours", angle: -90, position: "insideLeft" }} tick={{ fontSize: 12 }} />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload || payload.length === 0) return null
            const data = payload[0].payload
            return (
              <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg text-sm">
                <p className="font-semibold text-gray-900 mb-2">{data.plant}</p>
                <p className="text-blue-700">
                  <span className="font-medium">Labor:</span> {data.labor.toFixed(1)} h
                </p>
                <p className="text-purple-700">
                  <span className="font-medium">Autoclave:</span> {data.autoclave.toFixed(1)} h
                </p>
                <p className="text-green-700">
                  <span className="font-medium">Test:</span> {data.test.toFixed(1)} h
                </p>
                <p className="text-orange-700">
                  <span className="font-medium">Heat Treat:</span> {data.heattreat.toFixed(1)} h
                </p>
                <p className="text-gray-700 font-semibold mt-1">
                  <span className="font-medium">Demo Total:</span> {data.totalDemonstrated.toFixed(1)} h
                </p>
                <p className="text-red-600 font-semibold">
                  <span className="font-medium">Required:</span> {data.required.toFixed(1)} h
                </p>
                <p className="text-gray-900 font-bold mt-1">
                  <span className="font-medium">Util:</span> {data.utilization.toFixed(0)}%
                </p>
              </div>
            )
          }}
        />
        <Legend verticalAlign="top" height={36} />
        <Bar
          dataKey="labor"
          stackId="demo"
          fill="#3b82f6"
          name="Labor"
          radius={[0, 0, 0, 0]}
          onClick={(data) => onPlantClick?.(data.plant)}
          cursor="pointer"
        />
        <Bar
          dataKey="autoclave"
          stackId="demo"
          fill="#8b5cf6"
          name="Machine:Autoclave"
          onClick={(data) => onPlantClick?.(data.plant)}
          cursor="pointer"
        />
        <Bar
          dataKey="test"
          stackId="demo"
          fill="#10b981"
          name="Machine:Test"
          onClick={(data) => onPlantClick?.(data.plant)}
          cursor="pointer"
        />
        <Bar
          dataKey="heattreat"
          stackId="demo"
          fill="#f97316"
          name="Machine:HeatTreat"
          radius={[4, 4, 0, 0]}
          onClick={(data) => onPlantClick?.(data.plant)}
          cursor="pointer"
        />
        <Line
          type="monotone"
          dataKey="required"
          stroke="#ef4444"
          strokeWidth={3}
          dot={{ r: 5, fill: "#ef4444" }}
          name="Required Hours"
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
