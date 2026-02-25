"use client"

import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart } from "recharts"
import type { PlantCapacityHours } from "@/lib/plant-capacity-data"

type CapacityTrendChartProps = {
  data: PlantCapacityHours[]
}

export function CapacityTrendChart({ data }: CapacityTrendChartProps) {
  const chartData = data.map((d) => ({
    month: d.month.substring(5, 7), // MM
    theoretical: d.theoretical_hours,
    demonstrated: d.demonstrated_hours,
    required: d.required_hours,
    efficiency: d.efficiency_factor * 100, // Convert to percentage
    availability: d.availability_factor * 100,
    isBottleneck: d.utilization > 90,
  }))

  return (
    <ResponsiveContainer width="100%" height={400}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis
          dataKey="month"
          label={{ value: "Month", position: "insideBottom", offset: -10 }}
          tick={{ fontSize: 12 }}
        />
        <YAxis yAxisId="left" label={{ value: "Hours", angle: -90, position: "insideLeft" }} tick={{ fontSize: 12 }} />
        <YAxis
          yAxisId="right"
          orientation="right"
          label={{ value: "Factor (%)", angle: 90, position: "insideRight" }}
          tick={{ fontSize: 12 }}
          domain={[0, 100]}
        />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload || payload.length === 0) return null
            const data = payload[0].payload
            return (
              <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg text-sm">
                <p className="font-semibold text-gray-900 mb-2">Month {data.month}</p>
                <p className="text-blue-700">
                  <span className="font-medium">Theoretical:</span> {data.theoretical.toFixed(1)} h
                </p>
                <p className="text-blue-600">
                  <span className="font-medium">Demonstrated:</span> {data.demonstrated.toFixed(1)} h
                </p>
                <p className="text-orange-600">
                  <span className="font-medium">Required:</span> {data.required.toFixed(1)} h
                </p>
                <p className="text-green-600">
                  <span className="font-medium">Efficiency:</span> {data.efficiency.toFixed(0)}%
                </p>
                <p className="text-purple-600">
                  <span className="font-medium">Availability:</span> {data.availability.toFixed(0)}%
                </p>
                {data.isBottleneck && <p className="text-red-600 font-bold mt-1">⚠️ Bottleneck</p>}
              </div>
            )
          }}
        />
        <Legend verticalAlign="top" height={36} />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="theoretical"
          stroke="#93c5fd"
          strokeWidth={2}
          dot={{ r: 3 }}
          name="Theoretical Hours"
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="demonstrated"
          stroke="#3b82f6"
          strokeWidth={3}
          dot={{ r: 4 }}
          name="Demonstrated Hours"
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="required"
          stroke="#f97316"
          strokeWidth={2}
          dot={{ r: 3 }}
          name="Required Hours"
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="availability"
          stroke="#8b5cf6"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={{ r: 3 }}
          name="Availability Factor (%)"
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="efficiency"
          stroke="#10b981"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={{ r: 3 }}
          name="Efficiency Factor (%)"
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
