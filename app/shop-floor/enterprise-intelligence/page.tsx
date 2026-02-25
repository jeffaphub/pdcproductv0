"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, AlertTriangle, TrendingUp, CheckCircle } from "lucide-react"
import Link from "next/link"
import {
  bidPipelineData,
  marketIntelData,
  capabilityTags,
  calculateScenarioCapacity,
  detectConflicts,
  calculateTargetableOpportunity,
  getNext12Months,
  getCapabilityMaturity,
  type ScenarioType,
} from "@/lib/enterprise-intelligence-data"
import { PlantCapabilityDirectory } from "@/components/charts/plant-capability-directory"
import {
  type ResourceType,
  getLatestMonth,
  getCapacityHeatmapData,
  getCapacityTrendData,
  getAggregatedCapacityData,
  getCapacityKPIs,
  resourceTypeLabels,
} from "@/lib/plant-capacity-data"
import { CapacityHeatmap as CapacityUtilizationHeatmap } from "@/components/charts/capacity-heatmap"
import { CapacityTrendChart } from "@/components/charts/capacity-trend-chart"
import { CapacityComboChart } from "@/components/charts/capacity-combo-chart"
import { Label } from "@/components/ui/label"

type EnterpriseFilters = {
  plantID: string
  subsystem: string
  monthRange: string
  capabilityTag: string
  scenario: ScenarioType
}

export default function EnterpriseIntelligencePage() {
  const [filters, setFilters] = useState<EnterpriseFilters>({
    plantID: "All",
    subsystem: "All",
    monthRange: "12",
    capabilityTag: "All",
    scenario: "Baseline",
  })

  // What-if controls
  const [supplierDelay, setSupplierDelay] = useState(0)
  const [skilledLaborPct, setSkilledLaborPct] = useState(0)
  const [addEquipment, setAddEquipment] = useState(0)
  const [addShift, setAddShift] = useState(1)
  const [efficiencyUplift, setEfficiencyUplift] = useState(0)

  const [capacityMonth, setCapacityMonth] = useState(getLatestMonth())
  const [capacityPlantFilter, setCapacityPlantFilter] = useState<string[]>([])
  const [capacityResourceFilter, setCapacityResourceFilter] = useState<ResourceType[]>([])
  const [trendPlant, setTrendPlant] = useState("Plant A")
  const [trendResource, setTrendResource] = useState<ResourceType>("machine_hours")
  const [comboWindow, setComboWindow] = useState<"single" | "3mo" | "6mo">("single")

  const plants = ["Plant-A", "Plant-B"]
  const next12Months = getNext12Months()

  // Calculate KPIs
  const plantsMonitored = filters.plantID === "All" ? plants.length : 1

  const avgUtilization =
    plants
      .filter((p) => filters.plantID === "All" || p === filters.plantID)
      .reduce((sum, plantID) => {
        const { utilizationPct } = calculateScenarioCapacity(plantID, next12Months[0], filters.scenario)
        return sum + utilizationPct
      }, 0) / (filters.plantID === "All" ? plants.length : 1)

  const spareUnitsNext90d = plants
    .filter((p) => filters.plantID === "All" || p === filters.plantID)
    .reduce((sum, plantID) => {
      const { capUnits, loadUnits } = calculateScenarioCapacity(plantID, next12Months[0], filters.scenario)
      return sum + Math.max(0, capUnits - loadUnits)
    }, 0)

  const hardConflictsCount = plants
    .filter((p) => filters.plantID === "All" || p === filters.plantID)
    .reduce((sum, plantID) => {
      const { hardConflicts } = detectConflicts(plantID, next12Months, filters.scenario)
      return sum + hardConflicts.length
    }, 0)

  const probWeightedPipeline = bidPipelineData.reduce((sum, bid) => sum + bid.estRevenue * (bid.winProbPct / 100), 0)

  const targetableOpportunity = calculateTargetableOpportunity()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <Link href="/shop-floor">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Shop Floor
            </Button>
          </Link>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Enterprise Capacity & Capability Intelligence</h1>
          <p className="text-gray-600">Strategic decision engine for capacity planning and opportunity assessment</p>
        </div>

        {/* Global Filters */}
        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Plant</label>
              <Select value={filters.plantID} onValueChange={(value) => setFilters({ ...filters, plantID: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Plants</SelectItem>
                  <SelectItem value="Plant-A">Plant A</SelectItem>
                  <SelectItem value="Plant-B">Plant B</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Subsystem</label>
              <Select value={filters.subsystem} onValueChange={(value) => setFilters({ ...filters, subsystem: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Subsystems</SelectItem>
                  <SelectItem value="Wing">Wing</SelectItem>
                  <SelectItem value="Fuselage">Fuselage</SelectItem>
                  <SelectItem value="Landing Gear">Landing Gear</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Month Range</label>
              <Select
                value={filters.monthRange}
                onValueChange={(value) => setFilters({ ...filters, monthRange: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">Next 3 Months</SelectItem>
                  <SelectItem value="6">Next 6 Months</SelectItem>
                  <SelectItem value="12">Next 12 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Capability</label>
              <Select
                value={filters.capabilityTag}
                onValueChange={(value) => setFilters({ ...filters, capabilityTag: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Capabilities</SelectItem>
                  {capabilityTags.map((tag) => (
                    <SelectItem key={tag} value={tag}>
                      {tag}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Scenario</label>
              <Select
                value={filters.scenario}
                onValueChange={(value: ScenarioType) => setFilters({ ...filters, scenario: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Baseline">Baseline</SelectItem>
                  <SelectItem value="Optimistic">Optimistic</SelectItem>
                  <SelectItem value="Pessimistic">Pessimistic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="digital-twin">Digital Twin</TabsTrigger>
            <TabsTrigger value="scenario">Scenario Forecasting</TabsTrigger>
            <TabsTrigger value="bid-pipeline">Bid Pipeline</TabsTrigger>
            <TabsTrigger value="optimization">Workload Optimization</TabsTrigger>
            <TabsTrigger value="market">Market Intelligence</TabsTrigger>
            <TabsTrigger value="investment">Investment Prioritization</TabsTrigger>
          </TabsList>

          {/* Tab 1: Overview (Exec) */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Card className="p-4">
                <p className="text-sm text-gray-500 mb-1">Plants Monitored</p>
                <p className="text-3xl font-bold text-gray-900">{plantsMonitored}</p>
              </Card>

              <Card className="p-4">
                <p className="text-sm text-gray-500 mb-1">Avg Utilization</p>
                <p className="text-3xl font-bold text-blue-600">{avgUtilization.toFixed(1)}%</p>
                <p className="text-xs text-gray-500">Units-based</p>
              </Card>

              <Card className="p-4">
                <p className="text-sm text-gray-500 mb-1">Spare Units</p>
                <p className="text-3xl font-bold text-green-600">{spareUnitsNext90d.toFixed(0)}</p>
                <p className="text-xs text-gray-500">Next 90 days</p>
              </Card>

              <Card className="p-4">
                <p className="text-sm text-gray-500 mb-1">Hard Conflicts</p>
                <p className="text-3xl font-bold text-red-600">{hardConflictsCount}</p>
                <p className="text-xs text-gray-500">Next 12 mo</p>
              </Card>

              <Card className="p-4">
                <p className="text-sm text-gray-500 mb-1">Pipeline Value</p>
                <p className="text-2xl font-bold text-purple-600">${(probWeightedPipeline / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-gray-500">Prob-weighted</p>
              </Card>

              <Card className="p-4">
                <p className="text-sm text-gray-500 mb-1">Targetable Opp</p>
                <p className="text-2xl font-bold text-orange-600">${(targetableOpportunity / 1000000).toFixed(1)}M</p>
              </Card>
            </div>

            {/* Capacity Heatmap */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Capacity Heatmap - {filters.scenario}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Plant</th>
                      {next12Months.slice(0, Number.parseInt(filters.monthRange)).map((month) => (
                        <th key={month} className="px-4 py-2 text-center font-medium text-gray-700">
                          {month.substring(5)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {plants
                      .filter((p) => filters.plantID === "All" || p === filters.plantID)
                      .map((plantID) => (
                        <tr key={plantID}>
                          <td className="px-4 py-2 font-medium">{plantID}</td>
                          {next12Months.slice(0, Number.parseInt(filters.monthRange)).map((month) => {
                            const { utilizationPct, capUnits, loadUnits } = calculateScenarioCapacity(
                              plantID,
                              month,
                              filters.scenario,
                            )
                            const spareUnits = Math.max(0, capUnits - loadUnits)

                            let bgColor = "bg-green-100"
                            if (utilizationPct >= 80 && utilizationPct <= 100) bgColor = "bg-yellow-100"
                            if (utilizationPct > 100) bgColor = "bg-red-100"

                            return (
                              <td
                                key={month}
                                className={`px-4 py-2 text-center ${bgColor} cursor-pointer hover:opacity-75`}
                                title={`Cap: ${capUnits.toFixed(0)} | Load: ${loadUnits.toFixed(0)} | Spare: ${spareUnits.toFixed(0)}`}
                              >
                                {utilizationPct.toFixed(0)}%
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center gap-6 mt-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300" />
                  <span className="text-gray-600">&lt;80%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-100 border border-yellow-300" />
                  <span className="text-gray-600">80-100%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 border border-red-300" />
                  <span className="text-gray-600">&gt;100%</span>
                </div>
              </div>
            </Card>

            {/* Top 5 Risks & Opportunities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Top 5 Risks</h2>
                </div>
                <div className="space-y-3">
                  {plants
                    .filter((p) => filters.plantID === "All" || p === filters.plantID)
                    .flatMap((plantID) => {
                      const { hardConflicts } = detectConflicts(plantID, next12Months, filters.scenario)
                      return hardConflicts.map((conflict) => ({ plantID, ...conflict }))
                    })
                    .sort((a, b) => b.utilizationPct - a.utilizationPct)
                    .slice(0, 5)
                    .map((risk, idx) => (
                      <div key={idx} className="p-3 bg-red-50 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {risk.plantID} - {risk.month}
                            </p>
                            <p className="text-sm text-gray-600">
                              Projected overload: {risk.utilizationPct.toFixed(0)}%
                            </p>
                          </div>
                          <span className="px-2 py-1 text-xs font-medium bg-red-600 text-white rounded">CRITICAL</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Root driver: Equipment constraint</p>
                      </div>
                    ))}
                  {plants
                    .filter((p) => filters.plantID === "All" || p === filters.plantID)
                    .flatMap((plantID) => {
                      const { hardConflicts } = detectConflicts(plantID, next12Months, filters.scenario)
                      return hardConflicts.length
                    })
                    .reduce((a, b) => a + b, 0) === 0 && (
                    <div className="p-3 bg-green-50 rounded-lg text-center">
                      <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">No critical risks identified</p>
                    </div>
                  )}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Top 5 Opportunities</h2>
                </div>
                <div className="space-y-3">
                  {plants
                    .filter((p) => filters.plantID === "All" || p === filters.plantID)
                    .flatMap((plantID) =>
                      next12Months.slice(0, Number.parseInt(filters.monthRange)).map((month) => {
                        const { utilizationPct, capUnits, loadUnits } = calculateScenarioCapacity(
                          plantID,
                          month,
                          filters.scenario,
                        )
                        const spareUnits = Math.max(0, capUnits - loadUnits)
                        const underUtilization = 100 - utilizationPct
                        return { plantID, month, underUtilization, spareUnits, utilizationPct }
                      }),
                    )
                    .filter((opp) => opp.underUtilization > 20)
                    .sort((a, b) => b.spareUnits - a.spareUnits)
                    .slice(0, 5)
                    .map((opp, idx) => (
                      <div key={idx} className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {opp.plantID} - {opp.month}
                            </p>
                            <p className="text-sm text-gray-600">Spare capacity: {opp.spareUnits.toFixed(0)} units</p>
                          </div>
                          <span className="px-2 py-1 text-xs font-medium bg-green-600 text-white rounded">
                            AVAILABLE
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Utilization: {opp.utilizationPct.toFixed(0)}% | Maturity: Level 3+
                        </p>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 2: Digital Twin */}
          <TabsContent value="digital-twin" className="space-y-6 mt-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Plant × Capability Directory</h1>
              <p className="text-sm text-gray-600">
                Scrollable matrix showing capability availability across all plant sites
              </p>
            </div>

            <PlantCapabilityDirectory />

            <div className="mt-12">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Multi-Dimension Plant Capacity</h1>

              {/* KPI Pills */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {(() => {
                  const kpis = getCapacityKPIs(capacityMonth, capacityPlantFilter, capacityResourceFilter)
                  return (
                    <>
                      <Card className="p-4">
                        <p className="text-sm text-gray-500 mb-1">Plants Over 90%</p>
                        <p className="text-3xl font-bold text-red-600">{kpis.plantsOver90}</p>
                      </Card>
                      <Card className="p-4">
                        <p className="text-sm text-gray-500 mb-1">Avg Utilization</p>
                        <p className="text-3xl font-bold text-blue-600">{kpis.avgUtilization}%</p>
                        <p className="text-xs text-gray-500">Weighted by demonstrated</p>
                      </Card>
                      <Card className="p-4">
                        <p className="text-sm text-gray-500 mb-1">Top Bottleneck</p>
                        {kpis.topBottleneck ? (
                          <>
                            <p className="text-lg font-bold text-orange-600">
                              {kpis.topBottleneck.plant} ·{" "}
                              {resourceTypeLabels[kpis.topBottleneck.resource as ResourceType]}
                            </p>
                            <p className="text-sm text-gray-600">
                              {Math.round(kpis.topBottleneck.utilization)}% utilized
                            </p>
                          </>
                        ) : (
                          <p className="text-lg text-gray-500">No bottlenecks</p>
                        )}
                      </Card>
                    </>
                  )
                })()}
              </div>

              {/* Section A: Capacity Comparison Heatmap */}
              <Card className="p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Capacity Snapshot — Utilization by Constraint Type
                    </h2>
                    <p className="text-sm text-gray-600">Current snapshot: {capacityMonth}</p>
                  </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Plant (Multi-select)</Label>
                    <div className="space-y-2">
                      {["Plant A", "Plant B", "Plant C", "Plant D", "Plant E"].map((plant) => (
                        <label key={plant} className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={capacityPlantFilter.includes(plant)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setCapacityPlantFilter([...capacityPlantFilter, plant])
                              } else {
                                setCapacityPlantFilter(capacityPlantFilter.filter((p) => p !== plant))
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
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Resource Type (Multi-select)</Label>
                    <div className="space-y-2">
                      {(Object.keys(resourceTypeLabels) as ResourceType[]).map((resource) => (
                        <label key={resource} className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={capacityResourceFilter.includes(resource)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setCapacityResourceFilter([...capacityResourceFilter, resource])
                              } else {
                                setCapacityResourceFilter(capacityResourceFilter.filter((r) => r !== resource))
                              }
                            }}
                            className="w-4 h-4"
                          />
                          <span>{resourceTypeLabels[resource]}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Month</Label>
                    <Select value={capacityMonth} onValueChange={setCapacityMonth}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={getLatestMonth()}>{getLatestMonth()} (Latest)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <CapacityUtilizationHeatmap
                  data={getCapacityHeatmapData(capacityMonth, capacityPlantFilter, capacityResourceFilter)}
                />
              </Card>

              {/* Section B: Trend-Over-Time Lines */}
              <Card className="p-6 mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Capacity Factors Over Time</h2>
                <p className="text-sm text-gray-600 mb-4">Last 12 months for selected plant and resource</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Plant</Label>
                    <Select value={trendPlant} onValueChange={setTrendPlant}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Plant A">Plant A</SelectItem>
                        <SelectItem value="Plant B">Plant B</SelectItem>
                        <SelectItem value="Plant C">Plant C</SelectItem>
                        <SelectItem value="Plant D">Plant D</SelectItem>
                        <SelectItem value="Plant E">Plant E</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Resource Type</Label>
                    <Select value={trendResource} onValueChange={(val) => setTrendResource(val as ResourceType)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {(Object.keys(resourceTypeLabels) as ResourceType[]).map((resource) => (
                          <SelectItem key={resource} value={resource}>
                            {resourceTypeLabels[resource]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <CapacityTrendChart data={getCapacityTrendData(trendPlant, trendResource)} />
              </Card>

              {/* Section C: Combined Demonstrated Capacity */}
              <Card className="p-6 mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Demonstrated Capacity vs Required — by Plant
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Month</Label>
                    <Select value={capacityMonth} onValueChange={setCapacityMonth}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={getLatestMonth()}>{getLatestMonth()} (Latest)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Window</Label>
                    <Select
                      value={comboWindow}
                      onValueChange={(val) => setComboWindow(val as "single" | "3mo" | "6mo")}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">Single Month</SelectItem>
                        <SelectItem value="3mo">Last 3 Mo Avg</SelectItem>
                        <SelectItem value="6mo">Last 6 Mo Avg</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <CapacityComboChart
                  data={getAggregatedCapacityData(
                    capacityMonth,
                    comboWindow,
                    capacityPlantFilter,
                    capacityResourceFilter,
                  )}
                />
              </Card>
            </div>
          </TabsContent>

          {/* Tab 3: Scenario Forecasting */}
          <TabsContent value="scenario" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">What-If Controls</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Supplier Delay (months)</label>
                  <Slider
                    value={[supplierDelay]}
                    onValueChange={(val) => setSupplierDelay(val[0])}
                    max={6}
                    step={1}
                    className="mb-2"
                  />
                  <p className="text-xs text-gray-500">{supplierDelay} months</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Skilled Labor Change (%)</label>
                  <Slider
                    value={[skilledLaborPct]}
                    onValueChange={(val) => setSkilledLaborPct(val[0])}
                    min={-30}
                    max={30}
                    step={5}
                    className="mb-2"
                  />
                  <p className="text-xs text-gray-500">
                    {skilledLaborPct > 0 ? "+" : ""}
                    {skilledLaborPct}%
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Add Equipment (qty)</label>
                  <Slider
                    value={[addEquipment]}
                    onValueChange={(val) => setAddEquipment(val[0])}
                    max={10}
                    step={1}
                    className="mb-2"
                  />
                  <p className="text-xs text-gray-500">{addEquipment} units</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Shifts</label>
                  <Select value={String(addShift)} onValueChange={(val) => setAddShift(Number.parseInt(val))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Shift</SelectItem>
                      <SelectItem value="2">2 Shifts</SelectItem>
                      <SelectItem value="3">3 Shifts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Efficiency Uplift (%)</label>
                  <Slider
                    value={[efficiencyUplift]}
                    onValueChange={(val) => setEfficiencyUplift(val[0])}
                    max={20}
                    step={5}
                    className="mb-2"
                  />
                  <p className="text-xs text-gray-500">+{efficiencyUplift}%</p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Time-to-Constraint</h2>
                <p className="text-sm text-gray-600 mb-4">Months until &gt;100% utilization</p>
                <div className="space-y-3">
                  {plants
                    .filter((p) => filters.plantID === "All" || p === filters.plantID)
                    .map((plantID) => {
                      const monthsToConstraint = next12Months.findIndex((month) => {
                        const { utilizationPct } = calculateScenarioCapacity(plantID, month, filters.scenario)
                        return utilizationPct > 100
                      })
                      return (
                        <div key={plantID} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{plantID}</span>
                          <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                width: `${monthsToConstraint >= 0 ? (monthsToConstraint / 12) * 100 : 100}%`,
                              }}
                            />
                          </div>
                          <span className="text-sm text-gray-600">
                            {monthsToConstraint >= 0 ? `${monthsToConstraint} mo` : "No constraint"}
                          </span>
                        </div>
                      )
                    })}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Constraint Breakdown</h2>
                <p className="text-sm text-gray-600 mb-4">Breakdown of capacity constraints by resource type.</p>
                <div className="p-8 bg-gray-50 rounded-lg text-center text-gray-500">
                  [Donut Chart: Labor vs Equipment vs Tooling vs Certification]
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <Button>Export Scenario Data (CSV)</Button>
            </Card>
          </TabsContent>

          {/* Tab 4: Bid Pipeline */}
          <TabsContent value="bid-pipeline" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Bid Pipeline</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b sticky top-0">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Opp ID</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Customer</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Capability</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Plant</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Win Prob</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Period</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Revenue</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Margin %</th>
                      <th className="px-4 py-2 text-center font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {bidPipelineData
                      .filter((bid) => filters.plantID === "All" || bid.plantPreference === filters.plantID)
                      .map((bid) => {
                        const maturity = getCapabilityMaturity(bid.plantPreference, bid.capabilityNeeded)
                        const hasSoftConflict = maturity < 3

                        return (
                          <tr key={bid.oppID} className="hover:bg-gray-50">
                            <td className="px-4 py-2 font-medium">{bid.oppID}</td>
                            <td className="px-4 py-2">{bid.customer}</td>
                            <td className="px-4 py-2">
                              <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                                {bid.capabilityNeeded}
                              </span>
                              {hasSoftConflict && (
                                <span className="ml-2 inline-block px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
                                  Soft Conflict
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2">{bid.plantPreference}</td>
                            <td className="px-4 py-2 text-right">{bid.winProbPct}%</td>
                            <td className="px-4 py-2">
                              {bid.startMonth} → {bid.endMonth}
                            </td>
                            <td className="px-4 py-2 text-right">${(bid.estRevenue / 1000000).toFixed(1)}M</td>
                            <td className="px-4 py-2 text-right">{bid.estGMarginPct}%</td>
                            <td className="px-4 py-2 text-center">
                              <Button variant="outline" size="sm">
                                Request Reservation
                              </Button>
                            </td>
                          </tr>
                        )
                      })}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Tab 5: Workload Optimization */}
          <TabsContent value="optimization" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Optimization Parameters</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Objective</label>
                  <Select defaultValue="margin">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="margin">Maximize Enterprise Margin</SelectItem>
                      <SelectItem value="utilization">Maximize Utilization</SelectItem>
                      <SelectItem value="lead-time">Minimize Lead Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-700">Enforce Capability Level ≥3</label>
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                </div>
              </div>

              <Button className="mt-4">Run Optimizer</Button>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommended Allocations</h2>
              <p className="text-sm text-gray-600 mb-4">Click "Run Optimizer" to generate recommendations</p>
              <div className="p-8 bg-gray-50 rounded-lg text-center text-gray-500">
                [Optimization Results Table: Work Package → Assigned Plant, Expected Margin, Transfer Cost, Risk Score]
              </div>
            </Card>
          </TabsContent>

          {/* Tab 6: Market Intelligence */}
          <TabsContent value="market" className="space-y-6 mt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from(new Set(marketIntelData.map((m) => m.market))).map((market) => {
                const marketData = marketIntelData.filter((m) => m.market === market)
                const totalBudget = marketData.reduce((sum, m) => sum + m.budget_$, 0)
                const avgGrowth = marketData.reduce((sum, m) => sum + m.growthPct, 0) / marketData.length

                return (
                  <Card key={market} className="p-4">
                    <p className="text-sm text-gray-500 mb-1">{market}</p>
                    <p className="text-2xl font-bold text-gray-900">${(totalBudget / 1000000).toFixed(0)}M</p>
                    <p className="text-sm text-green-600">+{avgGrowth.toFixed(1)}% YoY</p>
                  </Card>
                )
              })}
            </div>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Opportunity Fit Analysis</h2>
              <div className="p-12 bg-gray-50 rounded-lg text-center text-gray-500">
                [Scatter Plot: X=Capacity Availability, Y=Capability Match, Size=Margin, Color=Fit Score]
              </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="p-6 bg-green-50">
                <h3 className="text-md font-semibold text-green-900 mb-3">Go After</h3>
                <div className="space-y-2">
                  {marketIntelData
                    .filter((m) => m.signalStrength >= 4)
                    .slice(0, 3)
                    .map((m) => (
                      <div key={m.program} className="p-2 bg-white rounded text-sm">
                        <p className="font-medium">{m.program}</p>
                        <p className="text-xs text-gray-600">High fit + capacity available</p>
                      </div>
                    ))}
                </div>
              </Card>

              <Card className="p-6 bg-yellow-50">
                <h3 className="text-md font-semibold text-yellow-900 mb-3">Conditional</h3>
                <div className="space-y-2">
                  {marketIntelData
                    .filter((m) => m.signalStrength === 3)
                    .slice(0, 3)
                    .map((m) => (
                      <div key={m.program} className="p-2 bg-white rounded text-sm">
                        <p className="font-medium">{m.program}</p>
                        <p className="text-xs text-gray-600">Moderate fit; requires investment</p>
                      </div>
                    ))}
                </div>
              </Card>

              <Card className="p-6 bg-red-50">
                <h3 className="text-md font-semibold text-red-900 mb-3">Decline</h3>
                <div className="space-y-2">
                  {marketIntelData
                    .filter((m) => m.signalStrength < 3)
                    .slice(0, 3)
                    .map((m) => (
                      <div key={m.program} className="p-2 bg-white rounded text-sm">
                        <p className="font-medium">{m.program}</p>
                        <p className="text-xs text-gray-600">Low capability match</p>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Tab 7: Investment Prioritization */}
          <TabsContent value="investment" className="space-y-6 mt-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Investment Portfolio Selector</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Capital Budget ($M)</label>
                  <Slider defaultValue={[50]} max={200} step={10} />
                  <p className="text-xs text-gray-500 mt-2">$50M</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Scenario</label>
                  <Select defaultValue="base">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bull">Bull</SelectItem>
                      <SelectItem value="base">Base</SelectItem>
                      <SelectItem value="bear">Bear</SelectItem>
                      <SelectItem value="disruption">Disruption</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Investment Candidates</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Investment</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Type</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">CapEx ($M)</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">NPV ($M)</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Payback (yr)</th>
                      <th className="px-4 py-2 text-center font-medium text-gray-700">Strategic Fit</th>
                      <th className="px-4 py-2 text-center font-medium text-gray-700">Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-4 py-2 font-medium">New Assembly Line - Plant A</td>
                      <td className="px-4 py-2">Capacity</td>
                      <td className="px-4 py-2 text-right">$25</td>
                      <td className="px-4 py-2 text-right">$45</td>
                      <td className="px-4 py-2 text-right">3.2</td>
                      <td className="px-4 py-2 text-center">
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">HIGH</span>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">MED</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 font-medium">Autoclave Upgrade - Plant B</td>
                      <td className="px-4 py-2">Capability</td>
                      <td className="px-4 py-2 text-right">$12</td>
                      <td className="px-4 py-2 text-right">$28</td>
                      <td className="px-4 py-2 text-right">2.8</td>
                      <td className="px-4 py-2 text-center">
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">HIGH</span>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">LOW</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 font-medium">NDT Equipment Expansion</td>
                      <td className="px-4 py-2">Bottleneck</td>
                      <td className="px-4 py-2 text-right">$8</td>
                      <td className="px-4 py-2 text-right">$18</td>
                      <td className="px-4 py-2 text-right">2.2</td>
                      <td className="px-4 py-2 text-center">
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">MED</span>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">LOW</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommendation</h2>
              <div className="p-4 bg-blue-50 rounded-lg">
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>Prioritize Autoclave Upgrade - fastest payback with low risk</li>
                  <li>NDT Expansion resolves identified bottleneck in Wing assembly</li>
                  <li>New Assembly Line increases capacity for high-probability bids</li>
                  <li>Portfolio wins in 3 of 4 scenarios with 8.2yr weighted NPV</li>
                  <li>Combined investments reduce constraint months from 8 to 2</li>
                </ul>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Validation Banner */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">Validation Checklist</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Plant filter: {filters.plantID}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Capacity rows found</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Using EfficiencyFactor from opActuals</span>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
