"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { subsystemsWithComponents } from "@/lib/data"
import type { FilterState } from "@/app/dashboard/page"

type FiltersPanelProps = {
  filters: FilterState
  setFilters: (filters: FilterState) => void
}

export function FiltersPanel({ filters, setFilters }: FiltersPanelProps) {
  const handleSubsystemChange = (value: string) => {
    if (value === "all") {
      setFilters({
        ...filters,
        selectedSubsystem: null,
        selectedSubcomponent: null,
        subsystems: subsystemsWithComponents.map((s) => s.subsystem),
      })
    } else {
      setFilters({
        ...filters,
        selectedSubsystem: value,
        selectedSubcomponent: null,
        subsystems: [value],
      })
    }
  }

  const handleSubcomponentChange = (value: string) => {
    setFilters({
      ...filters,
      selectedSubcomponent: value === "all" ? null : value,
    })
  }

  const selectedSubsystemData = subsystemsWithComponents.find((s) => s.subsystem === filters.selectedSubsystem)

  return (
    <Card className="p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Filters</h2>

      <div className="space-y-6">
        <div>
          <Label className="text-sm font-semibold mb-3 block">Subsystem</Label>
          <Select value={filters.selectedSubsystem || "all"} onValueChange={handleSubsystemChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select subsystem" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subsystems</SelectItem>
              {subsystemsWithComponents.map((subsystem) => (
                <SelectItem key={subsystem.subsystem} value={subsystem.subsystem}>
                  {subsystem.subsystem}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filters.selectedSubsystem && selectedSubsystemData && (
          <div>
            <Label className="text-sm font-semibold mb-3 block">Subcomponent</Label>
            <Select value={filters.selectedSubcomponent || "all"} onValueChange={handleSubcomponentChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select subcomponent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subcomponents</SelectItem>
                {selectedSubsystemData.subcomponents.map((subcomponent) => (
                  <SelectItem key={subcomponent.name} value={subcomponent.name}>
                    {subcomponent.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Date/Version Dropdown */}
        <div>
          <Label className="text-sm font-semibold mb-3 block">Date/Version</Label>
          <Select
            value={filters.dateVersion}
            onValueChange={(value) => setFilters({ ...filters, dateVersion: value as FilterState["dateVersion"] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Current">Current</SelectItem>
              <SelectItem value="Last Quarter">Last Quarter</SelectItem>
              <SelectItem value="Last Year">Last Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  )
}
