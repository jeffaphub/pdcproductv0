import { Card } from "@/components/ui/card"
import { costsData } from "@/lib/data"
import type { FilterState, DrilldownState } from "@/app/dashboard/page"

type KPITilesProps = {
  filters: FilterState
  drilldown: DrilldownState
}

export function KPITiles({ filters, drilldown }: KPITilesProps) {
  // Filter data based on current filters
  const filteredData = costsData.filter((row) => filters.subsystems.includes(row.subsystem))

  let currentUnitCost = 0
  filteredData.forEach((row) => {
    currentUnitCost += row.labor
    currentUnitCost += row.nonLabor
  })

  const targetUnitCost = 9.9
  const gapToTarget = currentUnitCost - targetUnitCost
  const gapPercentage = (gapToTarget / targetUnitCost) * 100
  const ytdSavings = 0.5
  const potentialSavings = 1.2

  // Calculate drilldown context if applicable
  let drilldownContext = null
  if (drilldown.selectedSubsystem) {
    const subsystemData = costsData.find((d) => d.subsystem === drilldown.selectedSubsystem)
    if (subsystemData) {
      drilldownContext = {
        subsystem: drilldown.selectedSubsystem,
        labor: subsystemData.labor,
        nonLabor: subsystemData.nonLabor,
      }
    }
  }

  const kpis = [
    {
      title: "Current Unit Cost",
      value: currentUnitCost,
      color: "text-red-600",
      borderColor: "border-t-gray-300",
    },
    {
      title: "Target Unit Cost",
      value: targetUnitCost,
      color: "text-blue-600",
      borderColor: "border-t-gray-300",
    },
    {
      title: "Gap to Target",
      value: gapToTarget,
      percentage: gapPercentage,
      color: "text-orange-600",
      borderColor: "border-t-gray-300",
    },
    {
      title: "YTD Savings",
      value: ytdSavings,
      color: "text-green-600",
      borderColor: "border-t-gray-300",
    },
    {
      title: "Potential Savings",
      value: potentialSavings,
      color: "text-green-600",
      borderColor: "border-t-gray-300",
    },
  ]

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((kpi, index) => (
          <Card key={index} className={`p-6 border-t-4 ${kpi.borderColor} shadow-sm`}>
            <div className="text-xs uppercase tracking-wide text-gray-500 mb-3 font-medium">{kpi.title}</div>
            <div className={`text-3xl font-bold ${kpi.color} text-center`}>
              ${kpi.value.toFixed(1)}M
              {kpi.percentage !== undefined && (
                <span className="text-lg ml-1">
                  ({kpi.percentage > 0 ? "+" : ""}
                  {kpi.percentage.toFixed(1)}%)
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>

      {drilldownContext && (
        <div className="text-sm text-gray-600 px-2">
          Focused on: <span className="font-semibold">{drilldownContext.subsystem}</span> • Labor:{" "}
          <span className="font-semibold">${drilldownContext.labor.toFixed(1)}M</span> • Non-Labor:{" "}
          <span className="font-semibold">${drilldownContext.nonLabor.toFixed(1)}M</span>
        </div>
      )}
    </div>
  )
}
