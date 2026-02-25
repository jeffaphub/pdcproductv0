"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Download } from "lucide-react"
import {
  capabilitiesByCategory,
  getUniqueBusinessUnits,
  getUniquePlants,
  getUniqueRegions,
  getCapabilityCategories,
  filterPlantCapabilityMatrix,
  getPlantProfile,
  type PlantCapabilityRow,
} from "@/lib/plant-capability-matrix-data"

export function PlantCapabilityDirectory() {
  const [selectedBUs, setSelectedBUs] = useState<string[]>([])
  const [selectedPlants, setSelectedPlants] = useState<string[]>([])
  const [selectedRegions, setSelectedRegions] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false)
  const [showCapacityBadges, setShowCapacityBadges] = useState(true)
  const [showMaturityBadges, setShowMaturityBadges] = useState(true)
  const [selectedPlant, setSelectedPlant] = useState<string | null>(null)

  const businessUnits = getUniqueBusinessUnits()
  const plants = getUniquePlants()
  const regions = getUniqueRegions()
  const categories = getCapabilityCategories()

  const filteredData = filterPlantCapabilityMatrix({
    businessUnits: selectedBUs,
    plants: selectedPlants,
    regions: selectedRegions,
    categories: selectedCategories,
    search,
    showOnlyAvailable,
  })

  // Group by business unit and plant
  const plantsByBU = new Map<string, Set<string>>()
  filteredData.forEach((row) => {
    if (!plantsByBU.has(row.business_unit)) {
      plantsByBU.set(row.business_unit, new Set())
    }
    plantsByBU.get(row.business_unit)?.add(row.plant)
  })

  // Get all unique capabilities from filtered data
  const allCapabilities = Array.from(new Set(filteredData.map((row) => row.capability_name)))

  // Group capabilities by category
  const capabilitiesByCat = new Map<string, string[]>()
  Object.entries(capabilitiesByCategory).forEach(([category, caps]) => {
    const filtered = caps.filter((cap) => allCapabilities.includes(cap))
    if (filtered.length > 0) {
      capabilitiesByCat.set(category, filtered)
    }
  })

  // Create lookup for plant-capability availability
  const capabilityLookup = new Map<string, PlantCapabilityRow>()
  filteredData.forEach((row) => {
    const key = `${row.plant}|${row.capability_name}`
    capabilityLookup.set(key, row)
  })

  const exportCSV = () => {
    const csvContent = [
      ["Business Unit", "Plant", "Location", "Capability", "Category", "Available", "Capacity", "Maturity", "Certs"],
      ...filteredData.map((row) => [
        row.business_unit,
        row.plant,
        `${row.location_city}, ${row.location_region}`,
        row.capability_name,
        row.category,
        row.available ? "Yes" : "No",
        row.capacity_note || "",
        row.maturity_level?.toString() || "",
        row.certs || "",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "plant-capability-matrix.csv"
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card className="p-4">
        <div className="space-y-4">
          {/* Multi-select filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Business Unit</Label>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {businessUnits.map((bu) => (
                  <label key={bu} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedBUs.includes(bu)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedBUs([...selectedBUs, bu])
                        } else {
                          setSelectedBUs(selectedBUs.filter((b) => b !== bu))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span>{bu}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Plant/Site</Label>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {plants.map((plant) => (
                  <label key={plant} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedPlants.includes(plant)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedPlants([...selectedPlants, plant])
                        } else {
                          setSelectedPlants(selectedPlants.filter((p) => p !== plant))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span>{plant}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Country/State</Label>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {regions.map((region) => (
                  <label key={region} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedRegions.includes(region)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedRegions([...selectedRegions, region])
                        } else {
                          setSelectedRegions(selectedRegions.filter((r) => r !== region))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span>{region}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Capability Category</Label>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCategories([...selectedCategories, cat])
                        } else {
                          setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Search and toggles */}
          <div className="flex items-end gap-4">
            <div className="flex-1">
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Search</Label>
              <Input
                placeholder="Filter plants or capabilities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showOnlyAvailable}
                  onChange={(e) => setShowOnlyAvailable(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>Show only available</span>
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showCapacityBadges}
                  onChange={(e) => setShowCapacityBadges(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>Show capacity badges</span>
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showMaturityBadges}
                  onChange={(e) => setShowMaturityBadges(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>Show maturity badges</span>
              </label>

              <Button variant="outline" size="sm" onClick={exportCSV} className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Export Matrix (CSV)
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Matrix */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <div className="min-w-max">
            <table className="w-full text-xs border-collapse">
              {/* Header with category groups */}
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="sticky left-0 z-20 bg-white px-4 py-2 text-left font-semibold text-gray-700 border-r-2 border-gray-300">
                    Plant
                  </th>
                  {Array.from(capabilitiesByCat.entries()).map(([category, caps]) => (
                    <th
                      key={category}
                      colSpan={caps.length}
                      className="px-2 py-2 text-center font-semibold text-gray-700 bg-gray-50 border-r border-gray-200"
                    >
                      {category}
                    </th>
                  ))}
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="sticky left-0 z-20 bg-gray-50 px-4 py-2 text-left text-xs font-medium text-gray-600 border-r-2 border-gray-300">
                    Location
                  </th>
                  {Array.from(capabilitiesByCat.values())
                    .flat()
                    .map((cap) => (
                      <th
                        key={cap}
                        className="px-2 py-2 text-left text-xs font-medium text-gray-600 min-w-[140px] border-r border-gray-100"
                      >
                        <div className="whitespace-normal break-words">{cap}</div>
                      </th>
                    ))}
                </tr>
              </thead>

              {/* Body with business unit groups */}
              <tbody>
                {Array.from(plantsByBU.entries()).map(([bu, plantsSet]) => {
                  const buPlants = Array.from(plantsSet).sort()
                  return buPlants.map((plant, idx) => {
                    const plantData = filteredData.find((row) => row.plant === plant)
                    if (!plantData) return null

                    return (
                      <tr
                        key={plant}
                        className="border-b border-gray-100 hover:bg-blue-50 cursor-pointer"
                        onClick={() => setSelectedPlant(plant)}
                      >
                        {/* Plant name and location */}
                        <td className="sticky left-0 z-10 bg-white px-4 py-3 border-r-2 border-gray-300">
                          <div className="font-medium text-gray-900">{plant}</div>
                          <div className="text-xs text-gray-500">
                            {plantData.location_city}, {plantData.location_region}
                          </div>
                          {idx === 0 && <div className="text-xs font-semibold text-blue-600 mt-1">{bu}</div>}
                        </td>

                        {/* Capability cells */}
                        {Array.from(capabilitiesByCat.values())
                          .flat()
                          .map((cap) => {
                            const key = `${plant}|${cap}`
                            const data = capabilityLookup.get(key)

                            return (
                              <td
                                key={cap}
                                className="px-2 py-3 text-center border-r border-gray-100 relative group"
                                title={
                                  data?.available
                                    ? `${cap}\n${data.capacity_note || ""}\nMaturity: L${data.maturity_level || "N/A"}\n${data.certs || ""}`
                                    : `${cap}\nNot available`
                                }
                              >
                                {data?.available && (
                                  <div className="bg-[#C9CED6] rounded h-8 flex flex-col items-center justify-center gap-0.5">
                                    {showCapacityBadges && data.capacity_note && (
                                      <span className="text-[9px] px-1 py-0.5 bg-blue-100 text-blue-800 rounded truncate max-w-full">
                                        {data.capacity_note}
                                      </span>
                                    )}
                                    {showMaturityBadges && data.maturity_level && (
                                      <span className="text-[9px] px-1 py-0.5 bg-green-100 text-green-800 rounded">
                                        L{data.maturity_level}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </td>
                            )
                          })}
                      </tr>
                    )
                  })
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-6 pt-4 border-t text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#C9CED6] border border-gray-400 rounded" />
            <span className="text-gray-600">Capability present</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded">Badge</div>
            <span className="text-gray-600">Capacity note</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded">L1–L5</div>
            <span className="text-gray-600">Maturity (optional)</span>
          </div>
        </div>
      </Card>

      {/* Plant Profile Drawer */}
      <Sheet open={selectedPlant !== null} onOpenChange={(open) => !open && setSelectedPlant(null)}>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Plant Profile</SheetTitle>
          </SheetHeader>

          {selectedPlant &&
            (() => {
              const profile = getPlantProfile(selectedPlant)
              return (
                <div className="space-y-6 mt-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{profile.plant}</h3>
                    <p className="text-sm text-gray-600">{profile.location}</p>
                    <p className="text-xs text-blue-600 mt-1">{profile.business_unit}</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Total Capabilities: {profile.totalCapabilities}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Capabilities List</h4>
                    <div className="space-y-3">
                      {profile.capabilities.map((cap, idx) => (
                        <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 text-sm">{cap.name}</p>
                              <p className="text-xs text-gray-600">{cap.category}</p>
                              {cap.capacity && <p className="text-xs text-blue-600 mt-1">{cap.capacity}</p>}
                            </div>
                            {cap.maturity && (
                              <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 rounded">
                                L{cap.maturity}
                              </span>
                            )}
                          </div>
                          {cap.certs && (
                            <p className="text-xs text-gray-500 mt-2 border-t pt-2">
                              <span className="font-medium">Certifications:</span> {cap.certs}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button variant="outline" size="sm" className="w-full gap-2 bg-transparent">
                      <Download className="w-4 h-4" />
                      Export Plant Profile (PDF)
                    </Button>
                  </div>
                </div>
              )
            })()}
        </SheetContent>
      </Sheet>
    </div>
  )
}
