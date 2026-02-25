"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { X } from "lucide-react"
import {
  maturityDefinitions,
  getMaturityColor,
  getMaturityLabel,
  getMaturityDescription,
  getUniquePlants,
  getUniqueCapabilities,
  filterCapabilityData,
  type CapabilityMaturityRow,
} from "@/lib/capability-maturity-data"

type CapabilityHeatmapProps = {
  initialPlantFilter?: string[]
}

export function CapabilityHeatmap({ initialPlantFilter = [] }: CapabilityHeatmapProps) {
  const [selectedPlants, setSelectedPlants] = useState<string[]>(initialPlantFilter)
  const [capabilitySearch, setCapabilitySearch] = useState("")
  const [minMaturity, setMinMaturity] = useState(1)
  const [selectedCell, setSelectedCell] = useState<CapabilityMaturityRow | null>(null)

  const allPlants = getUniquePlants()
  const allCapabilities = getUniqueCapabilities()

  // Filter data
  const filteredData = filterCapabilityData(
    selectedPlants.length === 0 ? allPlants : selectedPlants,
    capabilitySearch,
    minMaturity,
  )

  // Pivot data: rows = capabilities, columns = plants
  const capabilities = Array.from(new Set(filteredData.map((row) => row.capability)))
  const plants = selectedPlants.length === 0 ? allPlants : selectedPlants

  // Create lookup map
  const dataMap = new Map<string, CapabilityMaturityRow>()
  filteredData.forEach((row) => {
    dataMap.set(`${row.plant}:${row.capability}`, row)
  })

  const togglePlant = (plant: string) => {
    if (selectedPlants.includes(plant)) {
      setSelectedPlants(selectedPlants.filter((p) => p !== plant))
    } else {
      setSelectedPlants([...selectedPlants, plant])
    }
  }

  const handleCellClick = (plant: string, capability: string) => {
    const cell = dataMap.get(`${plant}:${capability}`)
    if (cell) {
      setSelectedCell(cell)
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Plant multi-select */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Plant Site</label>
            <div className="flex flex-wrap gap-2">
              {allPlants.map((plant) => (
                <Button
                  key={plant}
                  variant={selectedPlants.includes(plant) || selectedPlants.length === 0 ? "default" : "outline"}
                  size="sm"
                  onClick={() => togglePlant(plant)}
                >
                  {plant}
                </Button>
              ))}
              {selectedPlants.length > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setSelectedPlants([])}>
                  Clear
                </Button>
              )}
            </div>
          </div>

          {/* Capability search */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Capability (search)</label>
            <Input
              type="text"
              placeholder="Filter by capability..."
              value={capabilitySearch}
              onChange={(e) => setCapabilitySearch(e.target.value)}
            />
          </div>

          {/* Min maturity slider */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Min Maturity Level: {minMaturity}</label>
            <Slider value={[minMaturity]} onValueChange={(val) => setMinMaturity(val[0])} min={1} max={5} step={1} />
          </div>
        </div>
      </Card>

      {/* Heatmap */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Capability Maturity by Plant</h2>
            <p className="text-sm text-gray-600 mt-1">Click any cell to view detailed capability profile</p>
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold text-gray-700 mb-1">Maturity Level</p>
            {maturityDefinitions.reverse().map((def) => (
              <div key={def.level} className="flex items-center gap-2">
                <div className="w-6 h-4 rounded border border-gray-300" style={{ backgroundColor: def.color }} />
                <span className="text-xs text-gray-700">
                  {def.level} - {def.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100 sticky top-0">
              <tr>
                <th className="px-3 py-2 text-left font-semibold text-gray-700 border border-gray-300 bg-gray-100">
                  Capability
                </th>
                {plants.map((plant) => (
                  <th key={plant} className="px-3 py-2 text-center font-semibold text-gray-700 border border-gray-300">
                    {plant}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {capabilities.map((capability) => (
                <tr key={capability} className="hover:bg-gray-50">
                  <td className="px-3 py-2 font-medium text-gray-900 border border-gray-300 bg-gray-50 sticky left-0">
                    {capability}
                  </td>
                  {plants.map((plant) => {
                    const cell = dataMap.get(`${plant}:${capability}`)
                    if (!cell) {
                      return (
                        <td
                          key={plant}
                          className="px-3 py-3 text-center border border-gray-300 bg-gray-100 text-gray-400"
                          title="No data"
                        >
                          –
                        </td>
                      )
                    }

                    return (
                      <td
                        key={plant}
                        className="px-3 py-3 text-center border border-gray-300 cursor-pointer hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: getMaturityColor(cell.maturity_level) }}
                        onClick={() => handleCellClick(plant, capability)}
                        title={`${capability}\n${plant}\nMaturity: L${cell.maturity_level}\n${cell.monthly_capacity_units || 0} units/mo\nLast updated: ${cell.last_update || "N/A"}`}
                      >
                        <div className="font-bold text-gray-900">{cell.maturity_level}</div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Maturity Definitions */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-md font-semibold text-gray-900 mb-3">Maturity Level Definitions</h3>
        <div className="space-y-2">
          {maturityDefinitions.reverse().map((def) => (
            <div key={def.level} className="flex items-start gap-3">
              <div
                className="w-8 h-6 rounded border border-gray-300 flex items-center justify-center font-bold text-sm flex-shrink-0"
                style={{ backgroundColor: def.color }}
              >
                {def.level}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{def.label}</p>
                <p className="text-xs text-gray-700">{def.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Capability Profile Drawer */}
      {selectedCell && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-gray-200 p-6 overflow-y-auto z-50">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Capability Profile</h2>
            <Button variant="ghost" size="sm" onClick={() => setSelectedCell(null)}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Plant Site</p>
              <p className="text-lg font-semibold text-gray-900">{selectedCell.plant}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Capability</p>
              <p className="text-lg font-semibold text-gray-900">{selectedCell.capability}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Maturity Level</p>
              <div className="flex items-center gap-3 mt-1">
                <div
                  className="w-12 h-12 rounded border-2 border-gray-300 flex items-center justify-center font-bold text-xl"
                  style={{ backgroundColor: getMaturityColor(selectedCell.maturity_level) }}
                >
                  {selectedCell.maturity_level}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{getMaturityLabel(selectedCell.maturity_level)}</p>
                  <p className="text-xs text-gray-600">{getMaturityDescription(selectedCell.maturity_level)}</p>
                </div>
              </div>
            </div>

            {selectedCell.monthly_capacity_units && (
              <div>
                <p className="text-sm text-gray-500">Monthly Capacity</p>
                <p className="text-2xl font-bold text-blue-600">{selectedCell.monthly_capacity_units} units/mo</p>
              </div>
            )}

            {selectedCell.last_update && (
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="text-md text-gray-900">{selectedCell.last_update}</p>
              </div>
            )}

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</p>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  View recent quality & FPY for this capability/site
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  See open bids that require this capability
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  Propose capability uplift plan
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay for drawer */}
      {selectedCell && (
        <div className="fixed inset-0 bg-black bg-opacity-25 z-40" onClick={() => setSelectedCell(null)} />
      )}
    </div>
  )
}
