"use client"

import { Treemap, ResponsiveContainer } from "recharts"
import { costsData, subsystemsWithComponents } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type TreeMapChartProps = {
  filters: FilterState
}

export function TreeMapChart({ filters }: TreeMapChartProps) {
  const treemapData: any[] = []

  const showLabor = filters.category === "All" || filters.category === "Labor"
  const showNonLabor = filters.category === "All" || filters.category === "Non-Labor"

  // If a subsystem is selected, show its subcomponents
  if (filters.selectedSubsystem && !filters.selectedSubcomponent) {
    const subsystemData = subsystemsWithComponents.find((s) => s.subsystem === filters.selectedSubsystem)

    if (subsystemData) {
      subsystemData.subcomponents.forEach((subcomp) => {
        if (showLabor) {
          treemapData.push({
            name: `${subcomp.name} (L)`,
            size: subcomp.labor,
            category: "Labor",
            fill: "#3b82f6",
          })
        }
        if (showNonLabor) {
          treemapData.push({
            name: `${subcomp.name} (NL)`,
            size: subcomp.nonLabor,
            category: "Non-Labor",
            fill: "#f97316",
          })
        }
      })
    }
  }
  // If a specific subcomponent is selected, show only that subcomponent
  else if (filters.selectedSubsystem && filters.selectedSubcomponent) {
    const subsystemData = subsystemsWithComponents.find((s) => s.subsystem === filters.selectedSubsystem)

    if (subsystemData) {
      const subcomp = subsystemData.subcomponents.find((sc) => sc.name === filters.selectedSubcomponent)

      if (subcomp) {
        if (showLabor) {
          treemapData.push({
            name: `${subcomp.name} (L)`,
            size: subcomp.labor,
            category: "Labor",
            fill: "#3b82f6",
          })
        }
        if (showNonLabor) {
          treemapData.push({
            name: `${subcomp.name} (NL)`,
            size: subcomp.nonLabor,
            category: "Non-Labor",
            fill: "#f97316",
          })
        }
      }
    }
  }
  // Otherwise, show all subsystems
  else {
    const filteredData =
      !filters.subsystems || filters.subsystems.length === 0
        ? costsData
        : costsData.filter((row) => filters.subsystems.includes(row.subsystem))

    if (showLabor) {
      filteredData.forEach((row) => {
        treemapData.push({
          name: `${row.subsystem} (L)`,
          size: row.labor,
          category: "Labor",
          fill: "#3b82f6",
        })
      })
    }

    if (showNonLabor) {
      filteredData.forEach((row) => {
        treemapData.push({
          name: `${row.subsystem} (NL)`,
          size: row.nonLabor,
          category: "Non-Labor",
          fill: "#f97316",
        })
      })
    }
  }

  const CustomContent = (props: any) => {
    const { x, y, width, height, name, size } = props

    if (width < 50 || height < 30) return <g />

    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          style={{
            fill: props.fill,
            stroke: "#fff",
            strokeWidth: 2,
          }}
        />
        <text x={x + width / 2} y={y + height / 2 - 10} textAnchor="middle" fill="#fff" fontSize={12} fontWeight="bold">
          {name}
        </text>
        <text x={x + width / 2} y={y + height / 2 + 10} textAnchor="middle" fill="#fff" fontSize={11}>
          ${size.toFixed(1)}M
        </text>
      </g>
    )
  }

  if (treemapData.length === 0) {
    return (
      <div className="w-full h-[500px] flex items-center justify-center">
        <p className="text-gray-500">No data available for the selected filters</p>
      </div>
    )
  }

  return (
    <div className="w-full h-[500px]">
      <ResponsiveContainer width="100%" height="100%">
        <Treemap
          data={treemapData}
          dataKey="size"
          aspectRatio={4 / 3}
          stroke="#fff"
          fill="#8884d8"
          content={<CustomContent />}
        />
      </ResponsiveContainer>
    </div>
  )
}
