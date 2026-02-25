import { opActualsData, capacityCalendarData, downtimeData, type OpActual } from "./shop-floor-data"

export type ResourceType = "Labor" | "Machine:Autoclave" | "Machine:Test" | "Machine:HeatTreat"

export type PlantCapacityHours = {
  plant: string
  month: string // YYYY-MM
  resource_type: ResourceType
  required_hours: number
  theoretical_hours: number
  availability_factor: number
  efficiency_factor: number
  demonstrated_hours: number
  utilization: number
  gap_hours: number
}

// Map operation names to resource types
function mapOperationToResourceType(operationName: string): ResourceType {
  const op = operationName.toLowerCase()

  if (["autoclave", "cure"].some((keyword) => op.includes(keyword))) {
    return "Machine:Autoclave"
  }
  if (["ndt", "inspection", "test"].some((keyword) => op.includes(keyword))) {
    return "Machine:Test"
  }
  if (["heat treat", "plate", "shot-peen"].some((keyword) => op.includes(keyword))) {
    return "Machine:HeatTreat"
  }
  // Default to Labor for layup, assembly, fastening, trim/drill, sealant, rework, etc.
  return "Labor"
}

// Helper to get month from date (YYYY-MM)
function getMonthFromDate(date: string | undefined): string {
  if (!date) {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
  }
  return date.substring(0, 7) // Extract YYYY-MM
}

// Helper to get last 12 months
function getLast12Months(): string[] {
  const months: string[] = []
  const now = new Date()
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    months.push(month)
  }
  return months
}

// Build hoursModel transform
export const plantCapacityHoursData: PlantCapacityHours[] = (() => {
  const currentMonth = getMonthFromDate(undefined)
  const plants = ["Plant A", "Plant B", "Plant C", "Plant D", "Plant E"]
  const resourceTypes: ResourceType[] = ["Labor", "Machine:Autoclave", "Machine:Test", "Machine:HeatTreat"]
  const months = getLast12Months()

  const data: PlantCapacityHours[] = []

  // Group opActuals by PlantID × resource_type × month
  const opActualsByKey = new Map<string, OpActual[]>()
  opActualsData.forEach((op) => {
    const resourceType = mapOperationToResourceType(op.OperationName)
    const month = currentMonth // Since opActuals don't have dates, assume current month
    const key = `${op.PlantID}|${resourceType}|${month}`

    if (!opActualsByKey.has(key)) {
      opActualsByKey.set(key, [])
    }
    opActualsByKey.get(key)!.push(op)
  })

  // Process each plant × resource × month combination
  plants.forEach((plant, plantIdx) => {
    resourceTypes.forEach((resourceType, resourceIdx) => {
      months.forEach((month, monthIdx) => {
        const key = `${plant}|${resourceType}|${month}`
        const ops = opActualsByKey.get(key) || []

        // Calculate required_hours
        let required_hours = 0
        if (resourceType === "Labor") {
          required_hours = ops.reduce((sum, op) => sum + (op.ActualHrs || 0), 0)
        } else {
          // Machine groups: sum of cycle/takt/setup/changeover/touch time
          required_hours = ops.reduce((sum, op) => {
            const minutes =
              op.CycleMin || op.TaktMin || op.SetupMin || op.ChangeoverMin || (op.TouchTimeHr || 0) * 60 || 0
            return sum + minutes / 60
          }, 0)
        }

        // If no actual data, generate synthetic data
        if (required_hours === 0) {
          const baseHours = 500 + plantIdx * 80 + resourceIdx * 40
          required_hours = baseHours + Math.sin(monthIdx) * 30 + Math.random() * 50
        }

        // Calculate theoretical_hours from capacityCalendarData
        const capacityRecords = capacityCalendarData.filter((c) => c.PlantID === plant && c.Month.startsWith(month))
        let theoretical_hours = 0
        if (capacityRecords.length > 0) {
          theoretical_hours = capacityRecords.reduce((sum, c) => {
            return sum + (c.AvailableMin || c.PlannedMin || c.ScheduledMin || 0) / 60
          }, 0)
        } else {
          // Synthetic: slightly higher than required
          theoretical_hours = required_hours * (1.3 + Math.random() * 0.2)
        }

        // Calculate availability_factor
        let availability_factor = 1.0
        if (capacityRecords.length > 0 && capacityRecords[0].ScheduledMin && capacityRecords[0].AvailableMin) {
          availability_factor = Math.min(1.0, capacityRecords[0].ScheduledMin / capacityRecords[0].AvailableMin)
        } else {
          // Use downtime data if available
          const downtimeRecords = downtimeData.filter((d) => d.PlantID === plant)
          if (downtimeRecords.length > 0) {
            const totalDownMin = downtimeRecords.reduce((sum, d) => sum + d.DownMin, 0)
            const calendarMin = 43200 // Assume ~30 days * 24 hours * 60 min
            availability_factor = Math.min(1.0, 1 - totalDownMin / calendarMin)
          } else {
            // Synthetic: 0.85 - 0.95
            availability_factor = 0.85 + Math.random() * 0.1
          }
        }

        // Calculate efficiency_factor from ops performance and quality
        let efficiency_factor = 0.9
        if (ops.length > 0) {
          const avgPerf = ops.reduce((sum, op) => sum + (op.PerformancePct || 0), 0) / ops.length
          const avgQual = ops.reduce((sum, op) => sum + (op.QualityPct || 0), 0) / ops.length
          efficiency_factor = Math.min(1.0, (avgPerf / 100) * (avgQual / 100))
        } else {
          // Synthetic: 0.80 - 0.95
          efficiency_factor = 0.8 + plantIdx * 0.02 + monthIdx * 0.005
          efficiency_factor = Math.min(0.95, efficiency_factor)
        }

        // Calculate demonstrated_hours
        const demonstrated_hours = theoretical_hours * availability_factor * efficiency_factor

        // Calculate utilization
        const utilization = demonstrated_hours > 0 ? (required_hours / demonstrated_hours) * 100 : 0

        // Calculate gap_hours
        const gap_hours = demonstrated_hours - required_hours

        data.push({
          plant,
          month,
          resource_type: resourceType,
          required_hours: Number(required_hours.toFixed(1)),
          theoretical_hours: Number(theoretical_hours.toFixed(1)),
          availability_factor: Number(availability_factor.toFixed(3)),
          efficiency_factor: Number(efficiency_factor.toFixed(3)),
          demonstrated_hours: Number(demonstrated_hours.toFixed(1)),
          utilization: Number(utilization.toFixed(1)),
          gap_hours: Number(gap_hours.toFixed(1)),
        })
      })
    })
  })

  return data
})()

// Get utilization color
export function getUtilizationColor(utilization: number): string {
  if (utilization <= 70) return "#1f9d55" // Green
  if (utilization <= 90) return "#f2c94c" // Yellow
  return "#eb5757" // Red
}

// Get latest complete month
export function getLatestMonth(): string {
  const sorted = Array.from(new Set(plantCapacityHoursData.map((s) => s.month))).sort()
  return sorted[sorted.length - 1]
}

// Get data for heatmap (one month snapshot)
export function getCapacityHeatmapData(
  month: string,
  plantFilter: string[],
  resourceFilter: ResourceType[],
): PlantCapacityHours[] {
  return plantCapacityHoursData.filter((s) => {
    const monthMatch = s.month === month
    const plantMatch = plantFilter.length === 0 || plantFilter.includes(s.plant)
    const resourceMatch = resourceFilter.length === 0 || resourceFilter.includes(s.resource_type)
    return monthMatch && plantMatch && resourceMatch
  })
}

// Get trend data for a single plant over time (all resources combined)
export function getCapacityTrendData(plant: string, resource_type?: ResourceType): PlantCapacityHours[] {
  return plantCapacityHoursData
    .filter((s) => s.plant === plant && (!resource_type || s.resource_type === resource_type))
    .sort((a, b) => a.month.localeCompare(b.month))
}

// Get bar/line combo data (aggregated by plant with resource breakdown)
export type AggregatedCapacityHours = {
  plant: string
  labor_demonstrated: number
  autoclave_demonstrated: number
  test_demonstrated: number
  heattreat_demonstrated: number
  total_required: number
}

export function getAggregatedCapacityData(
  month: string,
  window: "single" | "3mo" | "6mo",
  plantFilter: string[],
  resourceFilter: ResourceType[],
): AggregatedCapacityHours[] {
  const months = getLast12Months()
  const targetMonthIdx = months.indexOf(month)
  if (targetMonthIdx === -1) return []

  let windowMonths: string[] = []
  if (window === "single") {
    windowMonths = [month]
  } else if (window === "3mo") {
    windowMonths = months.slice(Math.max(0, targetMonthIdx - 2), targetMonthIdx + 1)
  } else {
    windowMonths = months.slice(Math.max(0, targetMonthIdx - 5), targetMonthIdx + 1)
  }

  const plants = plantFilter.length > 0 ? plantFilter : Array.from(new Set(plantCapacityHoursData.map((s) => s.plant)))

  return plants.map((plant) => {
    const snapshots = plantCapacityHoursData.filter((s) => {
      const monthMatch = windowMonths.includes(s.month)
      const plantMatch = s.plant === plant
      const resourceMatch = resourceFilter.length === 0 || resourceFilter.includes(s.resource_type)
      return monthMatch && plantMatch && resourceMatch
    })

    const labor_demonstrated =
      snapshots.filter((s) => s.resource_type === "Labor").reduce((sum, s) => sum + s.demonstrated_hours, 0) /
      windowMonths.length

    const autoclave_demonstrated =
      snapshots
        .filter((s) => s.resource_type === "Machine:Autoclave")
        .reduce((sum, s) => sum + s.demonstrated_hours, 0) / windowMonths.length

    const test_demonstrated =
      snapshots.filter((s) => s.resource_type === "Machine:Test").reduce((sum, s) => sum + s.demonstrated_hours, 0) /
      windowMonths.length

    const heattreat_demonstrated =
      snapshots
        .filter((s) => s.resource_type === "Machine:HeatTreat")
        .reduce((sum, s) => sum + s.demonstrated_hours, 0) / windowMonths.length

    const total_required = snapshots.reduce((sum, s) => sum + s.required_hours, 0) / windowMonths.length

    return {
      plant,
      labor_demonstrated: Number(labor_demonstrated.toFixed(1)),
      autoclave_demonstrated: Number(autoclave_demonstrated.toFixed(1)),
      test_demonstrated: Number(test_demonstrated.toFixed(1)),
      heattreat_demonstrated: Number(heattreat_demonstrated.toFixed(1)),
      total_required: Number(total_required.toFixed(1)),
    }
  })
}

// Get KPI pills data
export function getCapacityKPIs(
  month: string,
  plantFilter: string[],
  resourceFilter: ResourceType[],
): {
  plantsOver90: number
  avgUtilization: number
  topBottleneck: { plant: string; resource: string; utilization: number } | null
} {
  const data = getCapacityHeatmapData(month, plantFilter, resourceFilter)

  const utilizationMap = new Map<string, { plant: string; resource: string; utilization: number }>()

  data.forEach((s) => {
    const key = `${s.plant}|${s.resource_type}`
    utilizationMap.set(key, {
      plant: s.plant,
      resource: s.resource_type,
      utilization: s.utilization,
    })
  })

  const plantsOver90 = Array.from(utilizationMap.values()).filter((u) => u.utilization > 90).length

  const totalDemonstrated = data.reduce((sum, s) => sum + s.demonstrated_hours, 0)
  const totalRequired = data.reduce((sum, s) => sum + s.required_hours, 0)
  const avgUtilization = totalDemonstrated > 0 ? (totalRequired / totalDemonstrated) * 100 : 0

  const sorted = Array.from(utilizationMap.values()).sort((a, b) => b.utilization - a.utilization)
  const topBottleneck = sorted.length > 0 ? sorted[0] : null

  return {
    plantsOver90,
    avgUtilization: Math.round(avgUtilization),
    topBottleneck,
  }
}

// Resource type labels
export const resourceTypeLabels: Record<ResourceType, string> = {
  Labor: "Labor",
  "Machine:Autoclave": "Autoclave",
  "Machine:Test": "Test/NDT",
  "Machine:HeatTreat": "Heat Treat",
}
