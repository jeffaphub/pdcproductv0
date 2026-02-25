"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import {
  type ResourceType,
  type PlantCapacityHours,
  resourceTypeLabels,
  getUtilizationColor,
} from "@/lib/plant-capacity-data"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"

type CapacityHeatmapProps = {
  data: PlantCapacityHours[]
}

export function CapacityHeatmap({ data }: CapacityHeatmapProps) {
  const [selectedCell, setSelectedCell] = useState<PlantCapacityHours | null>(null)

  // Organize data by plant and resource type
  const plants = Array.from(new Set(data.map((d) => d.plant))).sort()
  const resourceTypes: ResourceType[] = ["Labor", "Machine:Autoclave", "Machine:Test", "Machine:HeatTreat"]

  const dataMap = new Map<string, PlantCapacityHours>()
  data.forEach((d) => {
    const key = `${d.plant}|${d.resource_type}`
    dataMap.set(key, d)
  })

  const plantTotals = new Map<string, { demonstrated: number; required: number }>()
  plants.forEach((plant) => {
    const plantData = data.filter((d) => d.plant === plant)
    const demonstrated = plantData.reduce((sum, d) => sum + d.demonstrated_hours, 0)
    const required = plantData.reduce((sum, d) => sum + d.required_hours, 0)
    plantTotals.set(plant, { demonstrated, required })
  })

  const getCell = (plant: string, resource: ResourceType): PlantCapacityHours | undefined => {
    const key = `${plant}|${resource}`
    return dataMap.get(key)
  }

  const getCellEmoji = (utilization: number): string => {
    if (utilization <= 70) return "🟢"
    if (utilization <= 90) return "🟡"
    return "🔴"
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b">
              <th className="px-4 py-3 text-left font-semibold text-gray-700 bg-gray-50">Plant</th>
              {resourceTypes.map((resource) => (
                <th key={resource} className="px-4 py-3 text-center font-semibold text-gray-700 bg-gray-50">
                  {resourceTypeLabels[resource]} Util%
                </th>
              ))}
              <th className="px-4 py-3 text-center font-semibold text-gray-700 bg-gray-50">Total Util%</th>
            </tr>
          </thead>
          <tbody>
            {plants.map((plant) => {
              const totals = plantTotals.get(plant)
              const totalUtil = totals && totals.demonstrated > 0 ? (totals.required / totals.demonstrated) * 100 : 0

              return (
                <tr key={plant} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{plant}</td>
                  {resourceTypes.map((resource) => {
                    const cell = getCell(plant, resource)
                    if (!cell) {
                      return (
                        <td key={resource} className="px-4 py-3 text-center" style={{ backgroundColor: "#bdbdbd" }}>
                          <span className="text-gray-600">--</span>
                        </td>
                      )
                    }

                    const color = getUtilizationColor(cell.utilization)
                    const emoji = getCellEmoji(cell.utilization)

                    return (
                      <td
                        key={resource}
                        className="px-4 py-3 text-center cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: color + "20", borderLeft: `3px solid ${color}` }}
                        onClick={() => setSelectedCell(cell)}
                        title={`Required: ${cell.required_hours.toFixed(1)} h | Demonstrated: ${cell.demonstrated_hours.toFixed(1)} h | Gap: ${cell.gap_hours.toFixed(1)} h`}
                      >
                        <span className="font-medium">
                          {emoji} {Math.round(cell.utilization)}%
                        </span>
                      </td>
                    )
                  })}
                  <td
                    className="px-4 py-3 text-center font-semibold"
                    style={{
                      backgroundColor: getUtilizationColor(totalUtil) + "20",
                      borderLeft: `3px solid ${getUtilizationColor(totalUtil)}`,
                    }}
                  >
                    <span className="font-medium">
                      {getCellEmoji(totalUtil)} {Math.round(totalUtil)}%
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Drawer for constraint detail */}
      <Sheet open={!!selectedCell} onOpenChange={(open) => !open && setSelectedCell(null)}>
        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
          {selectedCell && (
            <>
              <SheetHeader>
                <SheetTitle>Constraint Detail</SheetTitle>
                <SheetDescription>
                  {selectedCell.plant} · {resourceTypeLabels[selectedCell.resource_type]}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Summary metrics */}
                <Card className="p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Utilization</p>
                      <p className="text-2xl font-bold text-gray-900">{Math.round(selectedCell.utilization)}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Demonstrated Hours</p>
                      <p className="text-2xl font-bold text-blue-600">{selectedCell.demonstrated_hours.toFixed(1)} h</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Required Hours</p>
                      <p className="text-xl font-semibold text-gray-900">{selectedCell.required_hours.toFixed(1)} h</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Gap Hours</p>
                      <p className="text-xl font-semibold text-gray-900">{selectedCell.gap_hours.toFixed(1)} h</p>
                    </div>
                  </div>
                </Card>

                {/* Detail table */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Capacity Breakdown</h3>
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium text-gray-700">Metric</th>
                        <th className="px-3 py-2 text-right font-medium text-gray-700">Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="px-3 py-2">Theoretical Hours</td>
                        <td className="px-3 py-2 text-right font-medium">
                          {selectedCell.theoretical_hours.toFixed(1)} h
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">Efficiency Factor</td>
                        <td className="px-3 py-2 text-right font-medium">
                          {(selectedCell.efficiency_factor * 100).toFixed(0)}%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">Availability Factor</td>
                        <td className="px-3 py-2 text-right font-medium">
                          {(selectedCell.availability_factor * 100).toFixed(0)}%
                        </td>
                      </tr>
                      <tr className="bg-blue-50">
                        <td className="px-3 py-2 font-semibold">Demonstrated Hours</td>
                        <td className="px-3 py-2 text-right font-bold text-blue-600">
                          {selectedCell.demonstrated_hours.toFixed(1)} h
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">Required Hours</td>
                        <td className="px-3 py-2 text-right font-medium">{selectedCell.required_hours.toFixed(1)} h</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">Gap Hours</td>
                        <td className="px-3 py-2 text-right font-medium">{selectedCell.gap_hours.toFixed(1)} h</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Sparkline placeholder */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Utilization Trend (Last 12 Months)</h3>
                  <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500 text-sm">
                    [Sparkline: %utilization over time]
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
