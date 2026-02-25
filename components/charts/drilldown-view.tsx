"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, ArrowLeft } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { costsData, calculateDrilldownData } from "@/lib/data"
import type { DrilldownState } from "@/app/page"

type DrilldownViewProps = {
  drilldown: DrilldownState
  setDrilldown: (drilldown: DrilldownState) => void
  onBack: () => void
  onViewBOM: () => void
}

const LABOR_COLORS = ["#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe", "#dbeafe"]
const NON_LABOR_COLORS = ["#f97316", "#fb923c", "#fdba74", "#fed7aa", "#ffedd5"]

export function DrilldownView({ drilldown, setDrilldown, onBack, onViewBOM }: DrilldownViewProps) {
  if (!drilldown.selectedSubsystem) return null

  const subsystemData = costsData.find((d) => d.subsystem === drilldown.selectedSubsystem)
  if (!subsystemData) return null

  const drilldownData = calculateDrilldownData(subsystemData)

  const laborData = drilldownData.filter((d) => d.category === "Labor")
  const nonLaborData = drilldownData.filter((d) => d.category === "Non-Labor")

  const laborChartData = laborData.map((d) => ({
    name: d.subArea,
    value: d.cost,
    percentage: d.percentOfCategory,
  }))

  const nonLaborChartData = nonLaborData.map((d) => ({
    name: d.subArea,
    value: d.cost,
    percentage: d.percentOfCategory,
  }))

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      return (
        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
          <p className="font-semibold mb-1">{data.name}</p>
          <p className="text-sm">${data.value.toFixed(2)}M</p>
          <p className="text-sm text-gray-600">{data.payload.percentage.toFixed(1)}% of category</p>
        </div>
      )
    }
    return null
  }

  const handleSubAreaClick = (category: "Labor" | "Non-Labor", subArea: string) => {
    setDrilldown({
      ...drilldown,
      selectedCategory: category,
      selectedSubArea: subArea,
    })
  }

  // Filter table data if a sub-area is selected
  const tableData = drilldown.selectedCategory
    ? drilldownData.filter(
        (d) =>
          d.category === drilldown.selectedCategory &&
          (!drilldown.selectedSubArea || d.subArea === drilldown.selectedSubArea),
      )
    : drilldownData

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
          Overview
        </Button>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-semibold">{drilldown.selectedSubsystem}</span>
      </div>

      {/* Subsystem Header Card */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-orange-50">
        <h2 className="text-2xl font-bold mb-2">{drilldown.selectedSubsystem}</h2>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-gray-600">Total Cost: </span>
            <span className="font-bold text-lg">${(subsystemData.labor + subsystemData.nonLabor).toFixed(1)}M</span>
          </div>
          <div>
            <span className="text-gray-600">Labor: </span>
            <span className="font-semibold text-blue-600">${subsystemData.labor.toFixed(1)}M</span>
          </div>
          <div>
            <span className="text-gray-600">Non-Labor: </span>
            <span className="font-semibold text-orange-600">${subsystemData.nonLabor.toFixed(1)}M</span>
          </div>
        </div>
      </Card>

      {/* Charts Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Labor Sub-areas */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-blue-600">Labor Sub-Areas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={laborChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.percentage.toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                onClick={(data) => handleSubAreaClick("Labor", data.name)}
                cursor="pointer"
              >
                {laborChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={LABOR_COLORS[index % LABOR_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Non-Labor Sub-areas */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-orange-600">Non-Labor Sub-Areas</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={nonLaborChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.percentage.toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                onClick={(data) => handleSubAreaClick("Non-Labor", data.name)}
                cursor="pointer"
              >
                {nonLaborChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={NON_LABOR_COLORS[index % NON_LABOR_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detail Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Detail Breakdown</h3>
          {drilldown.selectedCategory && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                Filtered: {drilldown.selectedCategory}
                {drilldown.selectedSubArea && ` → ${drilldown.selectedSubArea}`}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDrilldown({ ...drilldown, selectedCategory: null, selectedSubArea: null })}
              >
                Clear Filter
              </Button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 font-semibold">Sub-Area</th>
                <th className="text-left p-3 font-semibold">Category</th>
                <th className="text-right p-3 font-semibold">Cost ($M)</th>
                <th className="text-right p-3 font-semibold">% of Category</th>
                <th className="text-right p-3 font-semibold">% of Subsystem</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3">{row.subArea}</td>
                  <td className="p-3">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        row.category === "Labor" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {row.category}
                    </span>
                  </td>
                  <td className="p-3 text-right font-mono">${row.cost.toFixed(2)}</td>
                  <td className="p-3 text-right">{row.percentOfCategory.toFixed(1)}%</td>
                  <td className="p-3 text-right">{row.percentOfSubsystem.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex gap-3">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Overview
          </Button>
          <Button onClick={onViewBOM}>
            View Indented BOM for {drilldown.selectedSubArea || drilldown.selectedSubsystem}
          </Button>
        </div>
      </Card>
    </div>
  )
}
