"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, ChevronRight, Users, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"
import {
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  ComposedChart,
} from "recharts"
import {
  opActualsData,
  qualityEventsData,
  capacityCalendarData,
  inventorySnapshotsData,
  safetyIncidentsData,
  downtimeData,
  calculateWeightedOEE,
  calculateThroughput,
  calculateAvgCycleTime,
  calculateFPY,
  calculateTRIR,
} from "@/lib/shop-floor-data"
import { EmployeeScorecard } from "@/components/employee-scorecard"
import { workStations, apuInstallationEmployees, type WorkStation } from "@/lib/labor-mix-data"

type ShopFloorFilters = {
  plantID: string
  subsystem: string
  workOrder: string
  dateRange: string
}

type DrillState = {
  level: "overview" | "operation"
  selectedOperation: string | null
}

export default function ShopFloorPage() {
  const [filters, setFilters] = useState<ShopFloorFilters>({
    plantID: "All",
    subsystem: "All",
    workOrder: "All",
    dateRange: "Last 90 days",
  })

  const [drillState, setDrillState] = useState<DrillState>({
    level: "overview",
    selectedOperation: null,
  })

  const [selectedStation, setSelectedStation] = useState<WorkStation | null>(null)
  const [shift1Collapsed, setShift1Collapsed] = useState(false)
  const [shift2Collapsed, setShift2Collapsed] = useState(false)
  const [employeeActions, setEmployeeActions] = useState<Map<string, string>>(new Map())
  const [sortBy, setSortBy] = useState<"seniority" | "skill" | "title">("seniority")

  const filteredOps = opActualsData.filter((op) => {
    if (filters.plantID !== "All" && op.PlantID !== filters.plantID) return false
    if (filters.subsystem !== "All" && op.Subsystem !== filters.subsystem) return false
    if (filters.workOrder !== "All" && op.WorkOrder !== filters.workOrder) return false
    return true
  })

  const oeeValue = calculateWeightedOEE(filteredOps)
  const throughput = calculateThroughput(filteredOps)
  const avgCycleTime = calculateAvgCycleTime(filteredOps)
  const fpyValue = calculateFPY(filteredOps)

  const relevantQualityEvents = qualityEventsData.filter((qe) => {
    if (filters.subsystem !== "All" && qe.Subsystem !== filters.subsystem) return false
    if (filters.workOrder !== "All" && qe.WorkOrder !== filters.workOrder) return false
    return true
  })
  const totalScrapQty = relevantQualityEvents.reduce((sum, qe) => sum + qe.ScrapQty, 0)
  const totalInputQty = filteredOps.reduce((sum, op) => sum + op.UnitsBuilt, 0)
  const scrapPct = totalInputQty > 0 ? (totalScrapQty / totalInputQty) * 100 : 0

  const avgUtilization =
    filteredOps.length > 0 ? filteredOps.reduce((sum, op) => sum + op.AvailabilityPct, 0) / filteredOps.length : 0

  const relevantInventory = inventorySnapshotsData.filter((inv) => {
    if (filters.plantID !== "All" && inv.PlantID !== filters.plantID) return false
    if (filters.subsystem !== "All" && inv.Subsystem !== filters.subsystem) return false
    return true
  })
  const wipQty = relevantInventory.reduce((sum, inv) => sum + inv.WIP_Qty, 0)

  const relevantSafety = safetyIncidentsData.filter((si) => {
    if (filters.plantID !== "All" && si.PlantID !== filters.plantID) return false
    return true
  })
  const trirValue = calculateTRIR(relevantSafety)

  const oeeByOperationMap = filteredOps.reduce(
    (acc, op) => {
      if (!acc[op.OperationName]) {
        acc[op.OperationName] = {
          totalAvail: 0,
          totalPerf: 0,
          totalQual: 0,
          totalOEE: 0,
          totalHrs: 0,
          totalCrew: 0,
          totalCycle: 0,
          totalTakt: 0,
          count: 0,
        }
      }
      const weight = op.ActualHrs
      acc[op.OperationName].totalAvail += op.AvailabilityPct * weight
      acc[op.OperationName].totalPerf += op.PerformancePct * weight
      acc[op.OperationName].totalQual += op.QualityPct * weight
      const oeeCalc = (op.AvailabilityPct / 100) * (op.PerformancePct / 100) * (op.QualityPct / 100) * 100
      acc[op.OperationName].totalOEE += oeeCalc * weight
      acc[op.OperationName].totalHrs += weight
      acc[op.OperationName].totalCrew += op.CrewSize
      acc[op.OperationName].totalCycle += op.CycleMin
      acc[op.OperationName].totalTakt += op.TaktMin
      acc[op.OperationName].count += 1
      return acc
    },
    {} as Record<
      string,
      {
        totalAvail: number
        totalPerf: number
        totalQual: number
        totalOEE: number
        totalHrs: number
        totalCrew: number
        totalCycle: number
        totalTakt: number
        count: number
      }
    >,
  )

  const oeeByOperation = Object.entries(oeeByOperationMap).map(([name, data]) => ({
    name,
    availability: data.totalHrs > 0 ? data.totalAvail / data.totalHrs : 0,
    performance: data.totalHrs > 0 ? data.totalPerf / data.totalHrs : 0,
    quality: data.totalHrs > 0 ? data.totalQual / data.totalHrs : 0,
    oee: data.totalHrs > 0 ? data.totalOEE / data.totalHrs : 0,
    avgCrew: data.count > 0 ? data.totalCrew / data.count : 0,
    avgCycle: data.count > 0 ? data.totalCycle / data.count : 0,
    avgTakt: data.count > 0 ? data.totalTakt / data.count : 0,
  }))

  const defectCounts = relevantQualityEvents.reduce(
    (acc, qe) => {
      acc[qe.DefectType] = (acc[qe.DefectType] || 0) + qe.DefectCount
      return acc
    },
    {} as Record<string, number>,
  )

  const defectPareto = Object.entries(defectCounts)
    .map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count)

  const handleOperationClick = (operationName: string) => {
    setDrillState({
      level: "operation",
      selectedOperation: operationName,
    })
  }

  const handleClearDrill = () => {
    setDrillState({
      level: "overview",
      selectedOperation: null,
    })
  }

  const handleStationClick = (station: WorkStation) => {
    if (station.type === "active") {
      setSelectedStation(station)
    }
  }

  const handleClearStation = () => {
    setSelectedStation(null)
  }

  const handleEmployeeAction = (employeeId: string, action: string) => {
    setEmployeeActions((prev) => {
      const newMap = new Map(prev)
      if (action === "reinstate") {
        newMap.delete(employeeId)
      } else {
        newMap.set(employeeId, action)
      }
      return newMap
    })
  }

  const sortEmployees = (employees: typeof apuInstallationEmployees) => {
    return [...employees].sort((a, b) => {
      if (sortBy === "seniority") {
        return b.seniority - a.seniority // Descending - highest seniority first
      } else if (sortBy === "skill") {
        return a.skillLevel.localeCompare(b.skillLevel) // Alphabetical
      } else if (sortBy === "title") {
        // Team Lead first, then Operators
        if (a.title === "Team Lead" && b.title !== "Team Lead") return -1
        if (a.title !== "Team Lead" && b.title === "Team Lead") return 1
        return a.name.localeCompare(b.name) // Then by name
      }
      return 0
    })
  }

  const drillOps = drillState.selectedOperation
    ? filteredOps.filter((op) => op.OperationName === drillState.selectedOperation)
    : filteredOps

  const relevantDowntime = downtimeData.filter((dt) => {
    if (filters.plantID !== "All" && dt.PlantID !== filters.plantID) return false
    if (filters.subsystem !== "All" && dt.Subsystem !== filters.subsystem) return false
    if (drillState.selectedOperation && dt.OperationName !== drillState.selectedOperation) return false
    return true
  })

  const totalDownMin = relevantDowntime.reduce((sum, dt) => sum + dt.DownMin, 0)
  const topReasonCode = relevantDowntime.length > 0 ? relevantDowntime[0].ReasonCode : "N/A"

  const CustomOEETooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
          <p className="font-semibold text-gray-900 mb-2">{data.name}</p>
          <div className="space-y-1 text-sm">
            <p className="text-green-600">Availability: {data.availability.toFixed(1)}%</p>
            <p className="text-blue-600">Performance: {data.performance.toFixed(1)}%</p>
            <p className="text-purple-600">Quality: {data.quality.toFixed(1)}%</p>
            <p className="text-orange-600 font-semibold">OEE: {data.oee.toFixed(1)}%</p>
            <div className="border-t border-gray-200 mt-2 pt-2">
              <p className="text-gray-600">Crew Size: {data.avgCrew.toFixed(1)}</p>
              <p className="text-gray-600">Cycle: {data.avgCycle.toFixed(1)} min</p>
              <p className="text-gray-600">Takt: {data.avgTakt.toFixed(1)} min</p>
            </div>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop Floor Operations</h1>
          <p className="text-gray-600">Real-time manufacturing metrics and performance monitoring</p>
        </div>

        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Plant / Site</label>
              <Select value={filters.plantID} onValueChange={(value) => setFilters({ ...filters, plantID: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Sites</SelectItem>
                  <SelectItem value="Plant-A">Plant A</SelectItem>
                  <SelectItem value="Plant-B">Plant B</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Product / Subsystem</label>
              <Select value={filters.subsystem} onValueChange={(value) => setFilters({ ...filters, subsystem: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Products</SelectItem>
                  <SelectItem value="Wing">Wing</SelectItem>
                  <SelectItem value="Fuselage">Fuselage</SelectItem>
                  <SelectItem value="Landing Gear">Landing Gear</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Work Order</label>
              <Select value={filters.workOrder} onValueChange={(value) => setFilters({ ...filters, workOrder: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Work Orders</SelectItem>
                  <SelectItem value="WO-1001">WO-1001</SelectItem>
                  <SelectItem value="WO-2001">WO-2001</SelectItem>
                  <SelectItem value="WO-3001">WO-3001</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Date Range</label>
              <Select value={filters.dateRange} onValueChange={(value) => setFilters({ ...filters, dateRange: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Last 30 days">Last 30 days</SelectItem>
                  <SelectItem value="Last 90 days">Last 90 days</SelectItem>
                  <SelectItem value="Last 6 months">Last 6 months</SelectItem>
                  <SelectItem value="Last year">Last year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="operations" className="w-full">
          <TabsList>
            <TabsTrigger value="operations">Operations</TabsTrigger>
            <TabsTrigger value="labor-mix">Labor Mix</TabsTrigger>
            <TabsTrigger value="enterprise-intelligence" asChild>
              <Link href="/shop-floor/enterprise-intelligence">Enterprise Intelligence</Link>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="operations" className="space-y-6 mt-6">
            {drillState.level === "operation" && (
              <div className="flex items-center gap-2 text-sm">
                <button onClick={handleClearDrill} className="text-blue-600 hover:underline">
                  Overview
                </button>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900 font-medium">{drillState.selectedOperation}</span>
                <Button onClick={handleClearDrill} variant="outline" size="sm" className="ml-4 bg-transparent">
                  Clear Drill
                </Button>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              <Card className="p-4" id="sf_oee_tile">
                <p className="text-sm text-gray-500 mb-1">OEE %</p>
                <p className="text-2xl font-bold text-gray-900">{oeeValue.toFixed(1)}%</p>
              </Card>

              <Card className="p-4" id="sf_throughput_tile">
                <p className="text-sm text-gray-500 mb-1">Throughput</p>
                <p className="text-2xl font-bold text-gray-900">{throughput}</p>
                <p className="text-xs text-gray-500">units</p>
              </Card>

              <Card className="p-4" id="sf_cycle_tile">
                <p className="text-sm text-gray-500 mb-1">Avg Cycle</p>
                <p className="text-2xl font-bold text-gray-900">{avgCycleTime.toFixed(0)}</p>
                <p className="text-xs text-gray-500">min</p>
              </Card>

              <Card className="p-4" id="sf_fpy_tile">
                <p className="text-sm text-gray-500 mb-1">FPY %</p>
                <p className="text-2xl font-bold text-gray-900">{fpyValue.toFixed(1)}%</p>
              </Card>

              <Card className="p-4" id="sf_scrap_tile">
                <p className="text-sm text-gray-500 mb-1">Scrap %</p>
                <p className="text-2xl font-bold text-gray-900">{scrapPct.toFixed(1)}%</p>
              </Card>

              <Card className="p-4" id="sf_utilization_tile">
                <p className="text-sm text-gray-500 mb-1">Utilization</p>
                <p className="text-2xl font-bold text-gray-900">{avgUtilization.toFixed(1)}%</p>
              </Card>

              <Card className="p-4" id="sf_wip_tile">
                <p className="text-sm text-gray-500 mb-1">WIP Qty</p>
                <p className="text-2xl font-bold text-gray-900">{wipQty}</p>
              </Card>

              <Card className="p-4" id="sf_trir_tile">
                <p className="text-sm text-gray-500 mb-1">TRIR</p>
                <p className="text-2xl font-bold text-gray-900">{trirValue.toFixed(1)}</p>
              </Card>
            </div>

            <Card className="p-6" id="sf_oee_chart">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">OEE by Operation</h2>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart
                  data={oeeByOperation}
                  onClick={(data) => data?.activeLabel && handleOperationClick(data.activeLabel)}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} />
                  <Tooltip content={<CustomOEETooltip />} />
                  <Legend />
                  <Bar dataKey="availability" fill="#10b981" name="Availability %" />
                  <Bar dataKey="performance" fill="#3b82f6" name="Performance %" />
                  <Bar dataKey="quality" fill="#8b5cf6" name="Quality %" />
                  <Line
                    type="monotone"
                    dataKey="oee"
                    stroke="#f97316"
                    strokeWidth={2}
                    name="OEE % (line)"
                    dot={{ fill: "#f97316", r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
              <p className="text-sm text-gray-500 mt-2">Click on a bar to drill down to station details</p>
            </Card>

            {relevantQualityEvents.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6" id="sf_quality_pareto">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Defect Pareto</h2>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={defectPareto}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="type" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#ef4444" name="Defect Count" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-6" id="sf_quality_cards">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Quality Metrics</h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">First Pass Yield</p>
                      <p className="text-3xl font-bold text-blue-600">{fpyValue.toFixed(1)}%</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Scrap Rate</p>
                      <p className="text-3xl font-bold text-red-600">{scrapPct.toFixed(1)}%</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Total Scrap Cost</p>
                      <p className="text-3xl font-bold text-orange-600">
                        ${relevantQualityEvents.reduce((sum, qe) => sum + qe.Scrap_$, 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="p-6 bg-yellow-50 border-yellow-200">
                <p className="text-yellow-800">Quality events data not loaded. Showing FPY from operations data.</p>
              </Card>
            )}

            <Card className="p-6" id="sf_routing_table">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {drillState.selectedOperation ? `${drillState.selectedOperation} Details` : "Operations Routing"}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Operation</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Line/Cell</th>
                      <th className="px-4 py-2 text-left font-medium text-gray-700">Work Center</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Takt (min)</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Cycle (min)</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Crew</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Avail %</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Perf %</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">Qual %</th>
                      <th className="px-4 py-2 text-right font-medium text-gray-700">OEE %</th>
                      <th className="px-4 py-2 text-center font-medium text-gray-700">Bottleneck</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {drillOps.map((op, idx) => {
                      const isBottleneck = op.CycleMin >= op.TaktMin
                      return (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-2">{op.OperationName}</td>
                          <td className="px-4 py-2">{op.LineOrCell}</td>
                          <td className="px-4 py-2">{op.WorkCenterID}</td>
                          <td className="px-4 py-2 text-right">{op.TaktMin.toFixed(0)}</td>
                          <td className="px-4 py-2 text-right">{op.CycleMin.toFixed(0)}</td>
                          <td className="px-4 py-2 text-right">{op.CrewSize}</td>
                          <td className="px-4 py-2 text-right">{op.AvailabilityPct.toFixed(1)}</td>
                          <td className="px-4 py-2 text-right">{op.PerformancePct.toFixed(1)}</td>
                          <td className="px-4 py-2 text-right">{op.QualityPct.toFixed(1)}</td>
                          <td className="px-4 py-2 text-right font-semibold">{op.OEEPct.toFixed(1)}</td>
                          <td className="px-4 py-2 text-center">
                            {isBottleneck && (
                              <span className="inline-block px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
                                Yes
                              </span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {relevantDowntime.length > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Downtime Summary</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Total Downtime</p>
                      <p className="text-lg font-bold text-gray-900">{totalDownMin} min</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Top Reason</p>
                      <p className="text-lg font-bold text-gray-900">{topReasonCode}</p>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            <Card className="p-6" id="sf_capacity_chart">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Capacity & Utilization</h2>

              {(() => {
                const currentMonth = "2024-01"

                const relevantCapacity = capacityCalendarData.filter((cap) => {
                  if (filters.plantID !== "All" && cap.PlantID !== filters.plantID) return false
                  if (cap.Month !== currentMonth) return false
                  return true
                })

                if (relevantCapacity.length === 0) {
                  return (
                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                      <p className="text-yellow-800 font-medium">
                        No capacity rows for this selection. Load capacity_calendar for the current month.
                      </p>
                    </div>
                  )
                }

                const capacityRowCount = relevantCapacity.length
                const monthCoverage = currentMonth

                const capacityChartData = relevantCapacity.map((cap) => {
                  const workCenterDowntime = downtimeData.filter(
                    (dt) =>
                      dt.PlantID === cap.PlantID &&
                      dt.WorkCenterID === cap.WorkCenterID &&
                      dt.Date.startsWith(cap.Month),
                  )
                  const totalDownMin = workCenterDowntime.reduce((sum, dt) => sum + dt.DownMin, 0)

                  const runtimeMin = Math.max(0, cap.ScheduledMin - totalDownMin)

                  const workCenterOps = filteredOps.filter((op) => op.WorkCenterID === cap.WorkCenterID)
                  let taktMin_center = 0
                  if (workCenterOps.length > 0) {
                    taktMin_center = Math.max(...workCenterOps.map((op) => op.TaktMin))
                    if (taktMin_center === 0) {
                      const avgTakt = workCenterOps.reduce((sum, op) => sum + op.TaktMin, 0) / workCenterOps.length
                      taktMin_center = avgTakt
                    }
                  }

                  const unitsCapacity = taktMin_center > 0 ? cap.AvailableMin / taktMin_center : 0
                  const unitsScheduled = taktMin_center > 0 ? cap.ScheduledMin / taktMin_center : 0
                  const unitsActual = taktMin_center > 0 ? runtimeMin / taktMin_center : 0

                  const utilizationPct = cap.AvailableMin > 0 ? (runtimeMin / cap.AvailableMin) * 100 : 0
                  const scheduleAdherencePct = cap.ScheduledMin > 0 ? (runtimeMin / cap.ScheduledMin) * 100 : 0

                  return {
                    workCenter: cap.WorkCenterID,
                    unitsCapacity,
                    unitsScheduled,
                    unitsActual,
                    availableMin: cap.AvailableMin,
                    scheduledMin: cap.ScheduledMin,
                    runtimeMin,
                    taktMin: taktMin_center,
                    utilizationPct,
                    scheduleAdherencePct,
                  }
                })

                const CustomCapacityTooltip = ({ active, payload }: any) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
                        <p className="font-semibold text-gray-900 mb-2">{data.workCenter}</p>
                        <div className="space-y-1 text-sm">
                          <p className="font-semibold text-gray-700">Units:</p>
                          <p className="text-blue-600">Capacity: {data.unitsCapacity.toFixed(1)}</p>
                          <p className="text-green-600">Scheduled: {data.unitsScheduled.toFixed(1)}</p>
                          <p className="text-purple-600">Actual: {data.unitsActual.toFixed(1)}</p>
                          <div className="border-t border-gray-200 mt-2 pt-2">
                            <p className="font-semibold text-gray-700">Minutes:</p>
                            <p className="text-gray-600">Available: {data.availableMin.toFixed(0)}</p>
                            <p className="text-gray-600">Scheduled: {data.scheduledMin.toFixed(0)}</p>
                            <p className="text-gray-600">Runtime: {data.runtimeMin.toFixed(0)}</p>
                          </div>
                          <div className="border-t border-gray-200 mt-2 pt-2">
                            <p className="text-gray-600">Takt: {data.taktMin.toFixed(1)} min/unit</p>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                }

                return (
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Validation Checklist:</h3>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span className="text-gray-700">PlantID from filter: {filters.plantID}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span className="text-gray-700">Capacity rows found: {capacityRowCount}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span className="text-gray-700">Month coverage: {monthCoverage}</span>
                        </div>
                      </div>
                    </div>

                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={capacityChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="workCenter" />
                        <YAxis label={{ value: "Units", angle: -90, position: "insideLeft" }} />
                        <Tooltip content={<CustomCapacityTooltip />} />
                        <Legend />
                        <Bar dataKey="unitsCapacity" fill="#3b82f6" name="Units Capacity" />
                        <Bar dataKey="unitsScheduled" fill="#10b981" name="Units Scheduled" />
                        <Bar dataKey="unitsActual" fill="#8b5cf6" name="Units Actual" />
                      </BarChart>
                    </ResponsiveContainer>

                    <p className="text-sm text-gray-500 italic text-center">
                      Capacity = available; Loading = planned; Actual = runtime.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {capacityChartData.map((data, idx) => (
                        <div key={`util-${idx}`} className="space-y-2">
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">{data.workCenter}</p>
                            <p className="text-xl font-bold text-blue-600">{data.utilizationPct.toFixed(1)}%</p>
                            <p className="text-xs text-gray-500">Utilization</p>
                          </div>
                          <div className="p-3 bg-green-50 rounded-lg">
                            <p className="text-xs text-gray-600 mb-1">{data.workCenter}</p>
                            <p className="text-xl font-bold text-green-600">{data.scheduleAdherencePct.toFixed(1)}%</p>
                            <p className="text-xs text-gray-500">Schedule Adherence</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })()}
            </Card>

            {inventorySnapshotsData.length > 0 && (
              <Card className="p-6" id="sf_inventory_chart">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Inventory & Turns</h2>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">WIP Quantity</p>
                    <p className="text-3xl font-bold text-blue-600">{wipQty}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">FG Quantity</p>
                    <p className="text-3xl font-bold text-green-600">
                      {relevantInventory.reduce((sum, inv) => sum + inv.FG_Qty, 0)}
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Inventory Turns</p>
                    <p className="text-3xl font-bold text-purple-600">
                      {(() => {
                        const totalCOGS = relevantInventory.reduce((sum, inv) => sum + inv.COGS_$, 0)
                        const avgOnHand =
                          relevantInventory.reduce((sum, inv) => sum + inv.OnHand_$, 0) / relevantInventory.length
                        return avgOnHand > 0 ? (totalCOGS / avgOnHand).toFixed(1) : "0.0"
                      })()}
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {safetyIncidentsData.length > 0 && (
              <Card className="p-6" id="sf_safety_chart">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Safety Metrics</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">TRIR</p>
                    <p className="text-3xl font-bold text-red-600">{trirValue.toFixed(1)}</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Near Miss Rate</p>
                    <p className="text-3xl font-bold text-yellow-600">
                      {(() => {
                        const totalNearMisses = relevantSafety.reduce((sum, si) => sum + si.NearMisses, 0)
                        const totalHours = relevantSafety.reduce((sum, si) => sum + si.HoursWorked, 0)
                        return totalHours > 0 ? ((totalNearMisses * 200000) / totalHours).toFixed(1) : "0.0"
                      })()}
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="labor-mix" className="space-y-6 mt-6">
            {!selectedStation ? (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Manufacturing Workflow</h2>
                  <p className="text-gray-600">Click on a work station to view labor mix details</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {workStations.map((station) => (
                    <Card
                      key={station.id}
                      className={`p-6 transition-all ${
                        station.type === "active"
                          ? "cursor-pointer hover:shadow-lg hover:scale-105 border-2 border-blue-300 bg-blue-50"
                          : "bg-gray-100 border border-gray-300"
                      }`}
                      onClick={() => handleStationClick(station)}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                            station.type === "active" ? "bg-blue-200" : "bg-gray-300"
                          }`}
                        >
                          <Users
                            className={`w-8 h-8 ${station.type === "active" ? "text-blue-600" : "text-gray-500"}`}
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">{station.name}</h3>
                          {station.type === "active" && station.employeeCount && (
                            <p className="text-sm text-blue-600 font-medium">{station.employeeCount} Employees</p>
                          )}
                          {station.type === "dummy" && <p className="text-sm text-gray-500">Click to view (Demo)</p>}
                        </div>
                      </div>
                      {station.type === "active" && (
                        <div className="mt-4 pt-4 border-t border-blue-200">
                          <p className="text-xs text-blue-600 font-medium">Click to view employee scorecards →</p>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedStation.name}</h2>
                    <p className="text-gray-600">
                      Showing {apuInstallationEmployees.length} employees across Shift 1 and Shift 2
                    </p>
                  </div>
                  <Button onClick={handleClearStation} variant="outline">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Workflow
                  </Button>
                </div>

                {(() => {
                  const sortedEmployees = sortEmployees(apuInstallationEmployees)
                  const shift1Employees = sortedEmployees.filter((e) => e.shift === "Shift 1")
                  const shift2Employees = sortedEmployees.filter((e) => e.shift === "Shift 2")

                  const activeEmployees = sortedEmployees.filter((e) => !employeeActions.has(e.id))
                  const activeShift1 = shift1Employees.filter((e) => !employeeActions.has(e.id))
                  const activeShift2 = shift2Employees.filter((e) => !employeeActions.has(e.id))

                  const avgSeniority =
                    activeEmployees.length > 0
                      ? activeEmployees.reduce((sum, e) => sum + e.seniority, 0) / activeEmployees.length
                      : 0

                  const avgLaborRate =
                    activeEmployees.length > 0
                      ? activeEmployees.reduce((sum, e) => sum + e.laborRate, 0) / activeEmployees.length
                      : 0

                  return (
                    <>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Card className="p-4">
                          <p className="text-sm text-gray-500 mb-1">Total Employees</p>
                          <p className="text-3xl font-bold text-gray-900">{activeEmployees.length}</p>
                          {employeeActions.size > 0 && (
                            <p className="text-xs text-red-600 mt-1">({employeeActions.size} excluded)</p>
                          )}
                        </Card>
                        <Card className="p-4">
                          <p className="text-sm text-gray-500 mb-1">Team Leads</p>
                          <p className="text-3xl font-bold text-blue-600">
                            {activeEmployees.filter((e) => e.title === "Team Lead").length}
                          </p>
                        </Card>
                        <Card className="p-4">
                          <p className="text-sm text-gray-500 mb-1">Avg Seniority</p>
                          <p className="text-3xl font-bold text-green-600">{avgSeniority.toFixed(1)} yrs</p>
                        </Card>
                        <Card className="p-4">
                          <p className="text-sm text-gray-500 mb-1">Avg Labor Rate</p>
                          <p className="text-3xl font-bold text-purple-600">${avgLaborRate.toFixed(0)}/hr</p>
                        </Card>
                      </div>

                      <Card className="p-4">
                        <div className="flex items-center gap-4">
                          <label className="text-sm font-medium text-gray-700">Sort by:</label>
                          <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                            <SelectTrigger className="w-48">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="seniority">Seniority (Highest First)</SelectItem>
                              <SelectItem value="skill">Skill Level</SelectItem>
                              <SelectItem value="title">Title (Team Lead First)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </Card>

                      <div className="space-y-4">
                        <div
                          className="flex items-center justify-between border-b-2 border-blue-500 pb-2 cursor-pointer"
                          onClick={() => setShift1Collapsed(!shift1Collapsed)}
                        >
                          <div className="flex items-center gap-2">
                            <h3 className="text-xl font-bold text-gray-900">Shift 1</h3>
                            {shift1Collapsed ? (
                              <ChevronDown className="w-5 h-5 text-gray-600" />
                            ) : (
                              <ChevronUp className="w-5 h-5 text-gray-600" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            {activeShift1.length} Active
                            {shift1Employees.length - activeShift1.length > 0 &&
                              ` (${shift1Employees.length - activeShift1.length} excluded)`}
                          </span>
                        </div>
                        {!shift1Collapsed && (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {shift1Employees.map((employee) => (
                              <EmployeeScorecard
                                key={employee.id}
                                employee={employee}
                                action={employeeActions.get(employee.id) || null}
                                onActionSelect={handleEmployeeAction}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div
                          className="flex items-center justify-between border-b-2 border-purple-500 pb-2 cursor-pointer"
                          onClick={() => setShift2Collapsed(!shift2Collapsed)}
                        >
                          <div className="flex items-center gap-2">
                            <h3 className="text-xl font-bold text-gray-900">Shift 2</h3>
                            {shift2Collapsed ? (
                              <ChevronDown className="w-5 h-5 text-gray-600" />
                            ) : (
                              <ChevronUp className="w-5 h-5 text-gray-600" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                            {activeShift2.length} Active
                            {shift2Employees.length - activeShift2.length > 0 &&
                              ` (${shift2Employees.length - activeShift2.length} excluded)`}
                          </span>
                        </div>
                        {!shift2Collapsed && (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {shift2Employees.map((employee) => (
                              <EmployeeScorecard
                                key={employee.id}
                                employee={employee}
                                action={employeeActions.get(employee.id) || null}
                                onActionSelect={handleEmployeeAction}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )
                })()}
              </>
            )}
          </TabsContent>

          {/* Enterprise Intelligence Tab Content */}
          <TabsContent value="enterprise-intelligence" className="space-y-6 mt-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Enterprise Intelligence</h2>
              <p className="text-gray-600">Advanced analytics and insights</p>
            </div>
            {/* Add your Enterprise Intelligence content here */}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
