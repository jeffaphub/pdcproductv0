"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { costsData, subsystemsWithComponents } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type StackedBarChartProps = {
  filters: FilterState
  onBarClick: (subsystem: string) => void
}

export function StackedBarChart({ filters, onBarClick }: StackedBarChartProps) {
  let chartData

  if (filters.selectedSubcomponent) {
    // Show only the selected subcomponent
    const subsystemData = subsystemsWithComponents.find((s) => s.subsystem === filters.selectedSubsystem)
    const subcomponentData = subsystemData?.subcomponents.find((sc) => sc.name === filters.selectedSubcomponent)

    if (subcomponentData) {
      chartData = [
        {
          subsystem: subcomponentData.name,
          Labor: subcomponentData.labor,
          "Non-Labor": subcomponentData.nonLabor,
          total: subcomponentData.labor + subcomponentData.nonLabor,
        },
      ]
    } else {
      chartData = []
    }
  } else if (filters.selectedSubsystem) {
    // Show all subcomponents of the selected subsystem
    const subsystemData = subsystemsWithComponents.find((s) => s.subsystem === filters.selectedSubsystem)

    if (subsystemData) {
      chartData = subsystemData.subcomponents.map((subcomponent) => ({
        subsystem: subcomponent.name,
        Labor: subcomponent.labor,
        "Non-Labor": subcomponent.nonLabor,
        total: subcomponent.labor + subcomponent.nonLabor,
      }))
    } else {
      chartData = []
    }
  } else {
    // Show all subsystems
    chartData = costsData
      .filter((row) => filters.subsystems.includes(row.subsystem))
      .map((row) => ({
        subsystem: row.subsystem,
        Labor: row.labor,
        "Non-Labor": row.nonLabor,
        total: row.labor + row.nonLabor,
      }))
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
          <p className="font-semibold mb-1">{data.subsystem}</p>
          <p className="text-sm text-blue-600">Labor: ${data.Labor.toFixed(1)}M</p>
          <p className="text-sm text-orange-600">Non-Labor: ${data["Non-Labor"].toFixed(1)}M</p>
          <p className="text-sm font-semibold mt-1">Total: ${data.total.toFixed(1)}M</p>
        </div>
      )
    }
    return null
  }

  const renderCustomLabel = (props: any) => {
    const { x, y, width, height, value } = props
    if (value === 0) return null

    return (
      <text
        x={x + width / 2}
        y={y + height / 2}
        fill="white"
        textAnchor="middle"
        dominantBaseline="middle"
        className="text-xs font-semibold"
      >
        {value.toFixed(1)}
      </text>
    )
  }

  const isSubsystemView = !filters.selectedSubsystem

  return (
    <div className="w-full h-[500px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 100 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="subsystem" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 12 }} />
          <YAxis label={{ value: "Cost ($M)", angle: -90, position: "insideLeft" }} domain={[0, 8]} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="square" />
          <Bar
            dataKey="Labor"
            stackId="a"
            fill="#3b82f6"
            label={renderCustomLabel}
            onClick={(data) => onBarClick(data.subsystem)}
            cursor={isSubsystemView ? "pointer" : "default"}
          />
          <Bar
            dataKey="Non-Labor"
            stackId="a"
            fill="#f97316"
            label={renderCustomLabel}
            onClick={(data) => onBarClick(data.subsystem)}
            cursor={isSubsystemView ? "pointer" : "default"}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
