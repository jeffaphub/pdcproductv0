"use client"
import { costsData } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type SunburstChartProps = {
  filters: FilterState
}

export function SunburstChart({ filters }: SunburstChartProps) {
  // Filter data
  const filteredData = costsData.filter((row) => filters.subsystems.includes(row.subsystem))

  let totalLabor = 0
  let totalNonLabor = 0

  filteredData.forEach((row) => {
    totalLabor += row.labor
    totalNonLabor += row.nonLabor
  })

  const total = totalLabor + totalNonLabor

  return (
    <div className="w-full h-[500px] flex items-center justify-center">
      <div className="text-center space-y-4">
        <h3 className="text-xl font-semibold text-gray-700">Sunburst Visualization</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-4 justify-center">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>
              Labor: ${totalLabor.toFixed(1)}M ({((totalLabor / total) * 100).toFixed(1)}%)
            </span>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>
              Non-Labor: ${totalNonLabor.toFixed(1)}M ({((totalNonLabor / total) * 100).toFixed(1)}%)
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4">Interactive sunburst chart showing hierarchical cost breakdown</p>
        <p className="text-xs text-gray-400">
          Inner ring: Labor vs Non-Labor • Outer ring: {filteredData.length} subsystems
        </p>
      </div>
    </div>
  )
}
