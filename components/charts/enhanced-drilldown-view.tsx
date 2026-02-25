"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { ChevronRight, Download, TrendingUp, TrendingDown } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts"
import {
  materials,
  vendors,
  calculateLaborCost,
  calculateNonLaborCost,
  calculateTotalLaborCost,
  calculateTotalNonLaborCost,
  generateDriverMetrics,
  generateTimeTrendData,
  calculateWaterfallData,
  getSubsystemData,
} from "@/lib/drilldown-data"
import { formatCurrency } from "@/lib/second-level-data"
import { SecondLevelLaborDrilldown } from "./second-level-labor-drilldown"
import { SecondLevelNonLaborDrilldown } from "./second-level-nonlabor-drilldown"
import { toSlug } from "@/lib/utils"
import { CostWaterfallPanel } from "./cost-waterfall-panel"

type EnhancedDrilldownViewProps = {
  subsystem: string
  onBack: () => void
}

export function EnhancedDrilldownView({ subsystem, onBack }: EnhancedDrilldownViewProps) {
  const subsystemData = getSubsystemData(subsystem)
  const hasDetailedData = subsystemData !== null

  const [selectedLaborOperation, setSelectedLaborOperation] = useState<string | null>(null)
  const [selectedNonLaborCategory, setSelectedNonLaborCategory] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string>("overview")

  const [learningCurve, setLearningCurve] = useState(87)
  const [scrapPct, setScrapPct] = useState(8)

  const subsystemSlug = toSlug(subsystem)
  const [selectedLaborOperationSlug, setSelectedLaborOperationSlug] = useState<string | null>(null)
  const [selectedNonLaborCategorySlug, setSelectedNonLaborCategorySlug] = useState<string | null>(null)

  if (selectedLaborOperation) {
    return (
      <SecondLevelLaborDrilldown
        subsystem={subsystem}
        operation={selectedLaborOperation}
        onBack={() => setSelectedLaborOperation(null)}
      />
    )
  }

  if (selectedNonLaborCategory) {
    return (
      <SecondLevelNonLaborDrilldown
        subsystem={subsystem}
        category={selectedNonLaborCategory}
        onBack={() => setSelectedNonLaborCategory(null)}
      />
    )
  }

  if (!hasDetailedData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm">
          <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
            Overview
          </Button>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="font-semibold">{subsystem}</span>
        </div>
        <Card className="p-12 text-center">
          <p className="text-gray-600 mb-4">
            Detailed driver analysis is currently only available for Wing, Fuselage, and Landing Gear subsystems.
          </p>
          <Button onClick={onBack}>Back to Overview</Button>
        </Card>
      </div>
    )
  }

  const { laborOps: baseLaborOps, laborStations, nonLaborCosts: baseNonLaborCosts } = subsystemData

  const adjustedLaborOps = baseLaborOps.map((op) => ({
    ...op,
    learningCurveSlope: learningCurve,
    actualHoursPerUnit: op.stdHoursPerUnit * (100 / learningCurve),
  }))

  const adjustedNonLaborCosts = baseNonLaborCosts.map((item) => ({
    ...item,
    scrapPct: item.category === "Raw Material" ? scrapPct : item.scrapPct,
  }))

  const totalLaborCost = calculateTotalLaborCost(adjustedLaborOps)
  const totalNonLaborCost = calculateTotalNonLaborCost(adjustedNonLaborCosts)
  const totalCost = totalLaborCost + totalNonLaborCost

  const totalActualHours = adjustedLaborOps.reduce((sum, op) => sum + op.actualHoursPerUnit, 0)
  const totalStdHours = adjustedLaborOps.reduce((sum, op) => sum + op.stdHoursPerUnit, 0)
  const avgLoadedRate = adjustedLaborOps.reduce((sum, op) => sum + calculateLaborCost(op), 0) / totalActualHours
  const avgOvertimePct =
    adjustedLaborOps.reduce((sum, op) => sum + op.overtimePct * op.actualHoursPerUnit, 0) / totalActualHours
  const avgYieldPct =
    adjustedLaborOps.reduce((sum, op) => sum + op.yieldPct * op.actualHoursPerUnit, 0) / totalActualHours
  const reworkPct = 100 - avgYieldPct

  const materialItems = adjustedNonLaborCosts.filter((item) => item.category === "Raw Material")
  const avgBuyToFly =
    materialItems.reduce((sum, item) => sum + item.buyToFlyRatio * calculateNonLaborCost(item), 0) /
    materialItems.reduce((sum, item) => sum + calculateNonLaborCost(item), 0)
  const materialYieldPct = (1 / avgBuyToFly) * 100

  const avgScrapPct =
    materialItems.reduce((sum, item) => sum + item.scrapPct * calculateNonLaborCost(item), 0) /
    materialItems.reduce((sum, item) => sum + calculateNonLaborCost(item), 0)

  const specialProcessCost =
    adjustedNonLaborCosts
      .filter((item) => item.category === "Special Process")
      .reduce((sum, item) => sum + calculateNonLaborCost(item), 0) / 1000

  const toolingNRECost =
    adjustedNonLaborCosts
      .filter((item) => item.category === "NRE/Tooling")
      .reduce((sum, item) => sum + calculateNonLaborCost(item), 0) / 1000

  const driverMetrics = generateDriverMetrics(adjustedLaborOps, adjustedNonLaborCosts)

  const timeTrendData = generateTimeTrendData()

  const laborChartData = adjustedLaborOps
    .map((op) => ({
      operation: op.operation,
      operationSlug: toSlug(op.operation),
      cost: calculateLaborCost(op) / 1000,
      hours: op.actualHoursPerUnit,
      rate: op.loadedRatePerHour,
      overtimePct: op.overtimePct,
      yieldPct: op.yieldPct,
      deltaVsStd: op.actualHoursPerUnit - op.stdHoursPerUnit,
    }))
    .sort((a, b) => b.cost - a.cost)

  const nonLaborByCategory = adjustedNonLaborCosts.reduce(
    (acc, item) => {
      const cost = calculateNonLaborCost(item) / 1000
      if (!acc[item.category]) {
        acc[item.category] = {
          category: item.category,
          categorySlug: toSlug(item.category),
          cost: 0,
          items: [],
        }
      }
      acc[item.category].cost += cost
      acc[item.category].items.push({ ...item, extendedCost: cost })
      return acc
    },
    {} as Record<string, { category: string; categorySlug: string; cost: number; items: any[] }>,
  )

  const nonLaborChartData = Object.values(nonLaborByCategory).sort((a, b) => b.cost - a.cost)

  const priorUnitCost = 3.8 // Prior period cost
  const waterfallData = calculateWaterfallData(adjustedLaborOps, adjustedNonLaborCosts, priorUnitCost)

  const exportDriverTable = () => {
    const headers = [
      "Driver Type",
      "Operation/Category",
      "Driver",
      "Metric",
      "Current",
      "Target",
      "Delta",
      "Delta %",
      "Cost Impact ($K)",
      "Sensitivity",
      "Owner",
      "Mitigation",
    ]
    const rows = driverMetrics.map((m) => [
      m.driverType,
      m.operationCategory,
      m.driver,
      m.metric,
      m.currentValue.toFixed(2),
      m.targetValue.toFixed(2),
      m.deltaVsTarget.toFixed(2),
      m.deltaPct.toFixed(1),
      m.costImpact.toFixed(2),
      m.sensitivity.toFixed(3),
      m.owner,
      m.mitigationIdea,
    ])

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${subsystem}_driver_analysis.csv`
    a.click()
  }

  const handleCostWaterfallNavigation = (mode: "labor" | "nonlabor", driverSlug: string) => {
    if (mode === "labor") {
      // Find the operation label from the slug
      const operation = adjustedLaborOps.find((op) => toSlug(op.operation) === driverSlug)
      if (operation) {
        setSelectedLaborOperation(operation.operation)
      }
    } else {
      // Map driver slug to category
      if (driverSlug.startsWith("purchased-")) {
        setSelectedNonLaborCategory("Purchased Part")
      } else if (driverSlug.startsWith("material-")) {
        setSelectedNonLaborCategory("Raw Material")
      } else if (driverSlug.startsWith("process-")) {
        setSelectedNonLaborCategory("Special Process")
      } else if (driverSlug.startsWith("fastener-")) {
        setSelectedNonLaborCategory("Fastener")
      } else if (driverSlug === "logistics") {
        setSelectedNonLaborCategory("Logistics")
      } else if (driverSlug.startsWith("tooling-")) {
        setSelectedNonLaborCategory("NRE/Tooling")
      } else if (driverSlug.startsWith("subpart-")) {
        setSelectedNonLaborCategory("Sub-Part")
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
          Overview
        </Button>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-semibold">{subsystem}</span>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="waterfall">Cost Waterfall</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Labor Hours/Unit</div>
              <div className="text-xl font-bold">{totalActualHours.toFixed(2)}</div>
              <div className="text-xs text-gray-500">
                Std: {totalStdHours.toFixed(2)} (
                {totalActualHours > totalStdHours ? (
                  <span className="text-red-600">+{((totalActualHours / totalStdHours - 1) * 100).toFixed(1)}%</span>
                ) : (
                  <span className="text-green-600">{((totalActualHours / totalStdHours - 1) * 100).toFixed(1)}%</span>
                )}
                )
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Avg Loaded Rate</div>
              <div className="text-xl font-bold">${avgLoadedRate.toFixed(0)}/hr</div>
              <div className="text-xs text-gray-500">Blended all ops</div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Overtime %</div>
              <div className="text-xl font-bold">{avgOvertimePct.toFixed(1)}%</div>
              <div className="text-xs text-gray-500">Target: 5%</div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">First-Pass Yield</div>
              <div className="text-xl font-bold">{avgYieldPct.toFixed(1)}%</div>
              <div className="text-xs text-gray-500">Rework: {reworkPct.toFixed(1)}%</div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Material Yield</div>
              <div className="text-xl font-bold">{materialYieldPct.toFixed(1)}%</div>
              <div className="text-xs text-gray-500">BTF: {avgBuyToFly.toFixed(2)}x</div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Scrap %</div>
              <div className="text-xl font-bold">{avgScrapPct.toFixed(1)}%</div>
              <div className="text-xs text-gray-500">Target: 2%</div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Special Process</div>
              <div className="text-2xl font-bold">${specialProcessCost.toFixed(0)}K</div>
              <div className="text-xs text-gray-500">Per unit</div>
            </Card>

            <Card className="p-4">
              <div className="text-xs text-gray-600 mb-1">Tooling/NRE</div>
              <div className="text-xl font-bold">${toolingNRECost.toFixed(0)}K</div>
              <div className="text-xs text-gray-500">Amortized</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Labor Cost Drivers (Pareto)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={laborChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="operation" angle={-45} textAnchor="end" height={100} fontSize={12} />
                  <YAxis label={{ value: "Cost ($K)", angle: -90, position: "insideLeft" }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload
                        return (
                          <div className="bg-white p-3 border border-gray-200 rounded shadow-lg text-sm">
                            <p className="font-semibold mb-1">{data.operation}</p>
                            <p>Cost: {formatCurrency(data.cost * 1000, 1)}</p>
                            <p>Hours/Unit: {data.hours.toFixed(2)}</p>
                            <p>Rate: ${data.rate}/hr</p>
                            <p>Overtime: {data.overtimePct.toFixed(1)}%</p>
                            <p>FPY: {data.yieldPct.toFixed(1)}%</p>
                            <p className={data.deltaVsStd > 0 ? "text-red-600" : "text-green-600"}>
                              Δ vs Std: {data.deltaVsStd > 0 ? "+" : ""}
                              {data.deltaVsStd.toFixed(2)} hr
                            </p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Bar
                    dataKey="cost"
                    fill="#3b82f6"
                    label={{ position: "top", fontSize: 10, formatter: (v: number) => formatCurrency(v * 1000, 1) }}
                    onClick={(data) => {
                      setSelectedLaborOperation(data.operation)
                      setSelectedLaborOperationSlug(data.operationSlug)
                    }}
                    cursor="pointer"
                  />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 mt-2">Click a bar to drill into operation details</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Non-Labor Cost Drivers</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={nonLaborChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} fontSize={12} />
                  <YAxis label={{ value: "Cost ($K)", angle: -90, position: "insideLeft" }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload
                        return (
                          <div className="bg-white p-3 border border-gray-200 rounded shadow-lg text-sm max-w-xs">
                            <p className="font-semibold mb-2">{data.category}</p>
                            <p className="mb-1">Total: {formatCurrency(data.cost * 1000, 1)}</p>
                            <div className="text-xs text-gray-600 space-y-1">
                              {data.items.slice(0, 3).map((item: any, i: number) => (
                                <div key={i}>
                                  {item.driver}: {formatCurrency(item.extendedCost * 1000, 1)}
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Bar
                    dataKey="cost"
                    fill="#f97316"
                    label={{ position: "top", fontSize: 10, formatter: (v: number) => formatCurrency(v * 1000, 1) }}
                    onClick={(data) => {
                      setSelectedNonLaborCategory(data.category)
                      setSelectedNonLaborCategorySlug(data.categorySlug)
                    }}
                    cursor="pointer"
                  />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 mt-2">Click a bar to drill into category details</p>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Cost Driver Trends (Last 12 Units)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={timeTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="unit" fontSize={11} angle={-20} textAnchor="end" height={60} />
                <YAxis
                  yAxisId="left"
                  label={{ value: "Hours & %", angle: -90, position: "insideLeft" }}
                  fontSize={11}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  label={{ value: "$ & Index", angle: 90, position: "insideRight" }}
                  fontSize={11}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg text-sm">
                          <p className="font-semibold mb-2">{label}</p>
                          {payload.map((entry, index) => (
                            <p key={index} style={{ color: entry.color }}>
                              {entry.name}: {typeof entry.value === "number" ? entry.value.toFixed(2) : entry.value}
                            </p>
                          ))}
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="laborHoursPerUnit"
                  stroke="#3b82f6"
                  name="Labor Hrs/Unit"
                  strokeWidth={2}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="avgRate"
                  stroke="#8b5cf6"
                  name="Avg Rate ($/hr)"
                  strokeWidth={2}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="materialPriceIndex"
                  stroke="#f97316"
                  name="Material Price Index"
                  strokeWidth={2}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="scrapPct"
                  stroke="#ef4444"
                  name="Scrap %"
                  strokeWidth={2}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="specialProcessCost"
                  stroke="#10b981"
                  name="Special Process $"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Detailed Driver Analysis</h3>
              <Button onClick={exportDriverTable} size="sm" variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left p-2 font-semibold">Type</th>
                    <th className="text-left p-2 font-semibold">Operation/Category</th>
                    <th className="text-left p-2 font-semibold">Driver</th>
                    <th className="text-left p-2 font-semibold">Metric</th>
                    <th className="text-right p-2 font-semibold">Current</th>
                    <th className="text-right p-2 font-semibold">Target</th>
                    <th className="text-right p-2 font-semibold">Δ</th>
                    <th className="text-right p-2 font-semibold">Δ%</th>
                    <th className="text-right p-2 font-semibold">Cost Impact ($K)</th>
                    <th className="text-right p-2 font-semibold">Sensitivity</th>
                    <th className="text-left p-2 font-semibold">Owner</th>
                    <th className="text-left p-2 font-semibold">Mitigation</th>
                  </tr>
                </thead>
                <tbody>
                  {driverMetrics.map((metric, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            metric.driverType === "Labor"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {metric.driverType}
                        </span>
                      </td>
                      <td className="p-2">{metric.operationCategory}</td>
                      <td className="p-2 text-xs">{metric.driver}</td>
                      <td className="p-2 text-xs text-gray-600">{metric.metric}</td>
                      <td className="p-2 text-right font-mono">{metric.currentValue.toFixed(2)}</td>
                      <td className="p-2 text-right font-mono text-gray-600">{metric.targetValue.toFixed(2)}</td>
                      <td className="p-2 text-right font-mono">
                        <span className={metric.deltaVsTarget > 0 ? "text-red-600" : "text-green-600"}>
                          {metric.deltaVsTarget > 0 ? "+" : ""}
                          {metric.deltaVsTarget.toFixed(2)}
                        </span>
                      </td>
                      <td className="p-2 text-right font-mono">
                        <span className={metric.deltaPct > 0 ? "text-red-600" : "text-green-600"}>
                          {metric.deltaPct > 0 ? "+" : ""}
                          {metric.deltaPct.toFixed(1)}%
                        </span>
                      </td>
                      <td className="p-2 text-right font-mono font-semibold">
                        {metric.costImpact > 0 ? (
                          <span className="text-red-600 flex items-center justify-end gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {metric.costImpact.toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-green-600 flex items-center justify-end gap-1">
                            <TrendingDown className="h-3 w-3" />
                            {Math.abs(metric.costImpact).toFixed(2)}
                          </span>
                        )}
                      </td>
                      <td className="p-2 text-right font-mono text-xs text-gray-600">
                        {metric.sensitivity.toFixed(3)}
                      </td>
                      <td className="p-2 text-xs">{metric.owner}</td>
                      <td className="p-2 text-xs text-gray-600">{metric.mitigationIdea}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card className="p-6 bg-blue-50">
            <h3 className="text-lg font-semibold mb-4">What-If Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Learning Curve Slope</label>
                  <span className="text-sm font-mono">{learningCurve}%</span>
                </div>
                <Slider
                  value={[learningCurve]}
                  onValueChange={(v) => setLearningCurve(v[0])}
                  min={80}
                  max={95}
                  step={1}
                  className="mb-2"
                />
                <p className="text-xs text-gray-600">
                  Impact: {learningCurve < 87 ? "Reduces" : "Increases"} labor hours by{" "}
                  {Math.abs(((100 / learningCurve - 100 / 87) * totalStdHours).toFixed(2))} hrs/unit
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Material Scrap %</label>
                  <span className="text-sm font-mono">{scrapPct}%</span>
                </div>
                <Slider
                  value={[scrapPct]}
                  onValueChange={(v) => setScrapPct(v[0])}
                  min={0}
                  max={15}
                  step={0.5}
                  className="mb-2"
                />
                <p className="text-xs text-gray-600">
                  Impact: {scrapPct < 8 ? "Saves" : "Adds"} $
                  {Math.abs(
                    (materialItems.reduce((sum, item) => sum + item.qtyPerUnit * item.unitPrice, 0) * (scrapPct - 8)) /
                      100,
                  ).toFixed(0)}{" "}
                  per unit
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-white rounded border">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Adjusted Unit Cost:</span>
                <span className="text-2xl font-bold text-blue-600">${totalCost.toFixed(2)}M</span>
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Labor: ${totalLaborCost.toFixed(2)}M | Non-Labor: ${totalNonLaborCost.toFixed(2)}M
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <Tabs defaultValue="routing">
              <TabsList>
                <TabsTrigger value="routing">Routing/Stations</TabsTrigger>
                <TabsTrigger value="bom">Indented BOM</TabsTrigger>
              </TabsList>

              <TabsContent value="routing" className="mt-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left p-3 font-semibold">Station ID</th>
                        <th className="text-left p-3 font-semibold">Station Name</th>
                        <th className="text-right p-3 font-semibold">Takt Time (min)</th>
                        <th className="text-right p-3 font-semibold">Crew Size</th>
                        <th className="text-right p-3 font-semibold">Uptime %</th>
                        <th className="text-center p-3 font-semibold">Bottleneck</th>
                      </tr>
                    </thead>
                    <tbody>
                      {laborStations.map((station, index) => (
                        <tr
                          key={index}
                          className={`border-b ${station.bottleneckFlag ? "bg-red-50" : "hover:bg-gray-50"}`}
                        >
                          <td className="p-3 font-mono">{station.stationId}</td>
                          <td className="p-3">{station.stationName}</td>
                          <td className="p-3 text-right">{station.taktTimeMin}</td>
                          <td className="p-3 text-right">{station.crewSize}</td>
                          <td className="p-3 text-right">{station.uptimePct.toFixed(1)}%</td>
                          <td className="p-3 text-center">
                            {station.bottleneckFlag && (
                              <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700">
                                Bottleneck
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="bom" className="mt-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left p-2 font-semibold">Category</th>
                        <th className="text-left p-2 font-semibold">Part/Material</th>
                        <th className="text-left p-2 font-semibold">Spec</th>
                        <th className="text-right p-2 font-semibold">Qty/Unit</th>
                        <th className="text-left p-2 font-semibold">UoM</th>
                        <th className="text-right p-2 font-semibold">Unit Price</th>
                        <th className="text-right p-2 font-semibold">Scrap%</th>
                        <th className="text-right p-2 font-semibold">BTF</th>
                        <th className="text-right p-2 font-semibold">Ext Cost</th>
                        <th className="text-left p-2 font-semibold">Vendor</th>
                        <th className="text-center p-2 font-semibold">NADCAP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adjustedNonLaborCosts.map((item, index) => {
                        const material = materials.find((m) => m.material === item.driver.split(" ")[0])
                        const vendor = vendors.find((v) => v.vendor === item.vendor)
                        const extCost = calculateNonLaborCost(item)

                        return (
                          <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="p-2 text-xs">{item.category}</td>
                            <td className="p-2">{item.driver}</td>
                            <td className="p-2 text-xs text-gray-600">{material?.spec || "-"}</td>
                            <td className="p-2 text-right font-mono">{item.qtyPerUnit.toFixed(2)}</td>
                            <td className="p-2 text-xs">{item.uom}</td>
                            <td className="p-2 text-right font-mono">${item.unitPrice.toFixed(2)}</td>
                            <td className="p-2 text-right">{item.scrapPct.toFixed(1)}%</td>
                            <td className="p-2 text-right">{item.buyToFlyRatio.toFixed(2)}x</td>
                            <td className="p-2 text-right font-mono font-semibold">${extCost.toFixed(0)}</td>
                            <td className="p-2 text-xs">{item.vendor}</td>
                            <td className="p-2 text-center">
                              {item.nadcap === "Y" && (
                                <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                                  Y
                                </span>
                              )}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </TabsContent>

        <TabsContent value="waterfall" className="mt-6">
          <CostWaterfallPanel subsystem={subsystem} onNavigateToDriver={handleCostWaterfallNavigation} />
        </TabsContent>
      </Tabs>

      <div className="flex gap-3">
        <Button onClick={onBack} variant="outline">
          Back to Overview
        </Button>
      </div>
    </div>
  )
}
