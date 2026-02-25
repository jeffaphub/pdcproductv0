"use client"

import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingDown, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from "recharts"

type ProductTile = {
  id: string
  name: string
  budget: number
  actual: number
  isClickable: boolean
}

const products: ProductTile[] = [
  {
    id: "1001",
    name: "Airplane PN 1001",
    budget: 2850000,
    actual: 2920000,
    isClickable: true,
  },
  {
    id: "1002",
    name: "Airplane PN 1002",
    budget: 3100000,
    actual: 2980000,
    isClickable: false,
  },
  {
    id: "1003",
    name: "Helicopter PN 2001",
    budget: 1850000,
    actual: 1920000,
    isClickable: false,
  },
  {
    id: "1004",
    name: "Helicopter PN 2002",
    budget: 1950000,
    actual: 1880000,
    isClickable: false,
  },
  {
    id: "1005",
    name: "UAV PN 3001",
    budget: 850000,
    actual: 920000,
    isClickable: false,
  },
  {
    id: "1006",
    name: "UAV PN 3002",
    budget: 920000,
    actual: 880000,
    isClickable: false,
  },
]

const kpis = [
  {
    label: "Total Budget",
    value: 11520000,
    format: "currency",
  },
  {
    label: "Total Actual",
    value: 11500000,
    format: "currency",
  },
  {
    label: "Overall Variance",
    value: -20000,
    format: "currency",
    isVariance: true,
  },
  {
    label: "On-Time Delivery",
    value: 87.5,
    format: "percent",
  },
  {
    label: "Quality Rate",
    value: 94.2,
    format: "percent",
  },
]

type Issue = {
  id: string
  description: string
  impact: number
  assignedTo: string
  priority: "high" | "medium" | "low"
  status: "open" | "in-progress"
}

const issues: Issue[] = [
  {
    id: "ISS-001",
    description: "Wing assembly overtime exceeding budget by 15%",
    impact: 45000,
    assignedTo: "Sarah Chen",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "ISS-002",
    description: "Raw material scrap rate above target for Fuselage",
    impact: 32000,
    assignedTo: "Mike Rodriguez",
    priority: "high",
    status: "open",
  },
  {
    id: "ISS-003",
    description: "NDT inspection delays causing schedule slip",
    impact: 28000,
    assignedTo: "Jennifer Park",
    priority: "medium",
    status: "in-progress",
  },
  {
    id: "ISS-004",
    description: "Fastener costs 20% over budget due to supplier change",
    impact: 18500,
    assignedTo: "David Kim",
    priority: "medium",
    status: "open",
  },
  {
    id: "ISS-005",
    description: "Learning curve not achieving expected improvement",
    impact: 52000,
    assignedTo: "Sarah Chen",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "ISS-006",
    description: "Special process heat treating taking longer than planned",
    impact: 15000,
    assignedTo: "Tom Anderson",
    priority: "low",
    status: "open",
  },
  {
    id: "ISS-007",
    description: "Purchased part delivery delays impacting assembly",
    impact: 38000,
    assignedTo: "Mike Rodriguez",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "ISS-008",
    description: "Rework hours increasing due to first-pass yield issues",
    impact: 41000,
    assignedTo: "Jennifer Park",
    priority: "high",
    status: "open",
  },
]

type MROData = {
  month: string
  maintenance: number
  repair: number
  operations: number
}

const plantAMRO: MROData[] = [
  { month: "Jan", maintenance: 145, repair: 89, operations: 234 },
  { month: "Feb", maintenance: 152, repair: 95, operations: 241 },
  { month: "Mar", maintenance: 138, repair: 102, operations: 228 },
  { month: "Apr", maintenance: 165, repair: 88, operations: 256 },
  { month: "May", maintenance: 171, repair: 94, operations: 263 },
  { month: "Jun", maintenance: 158, repair: 108, operations: 245 },
  { month: "Jul", maintenance: 149, repair: 91, operations: 238 },
  { month: "Aug", maintenance: 162, repair: 97, operations: 251 },
  { month: "Sep", maintenance: 155, repair: 103, operations: 247 },
  { month: "Oct", maintenance: 168, repair: 86, operations: 259 },
  { month: "Nov", maintenance: 174, repair: 99, operations: 268 },
  { month: "Dec", maintenance: 181, repair: 105, operations: 275 },
]

const plantBMRO: MROData[] = [
  { month: "Jan", maintenance: 128, repair: 76, operations: 198 },
  { month: "Feb", maintenance: 135, repair: 82, operations: 205 },
  { month: "Mar", maintenance: 122, repair: 88, operations: 192 },
  { month: "Apr", maintenance: 141, repair: 74, operations: 215 },
  { month: "May", maintenance: 148, repair: 79, operations: 223 },
  { month: "Jun", maintenance: 139, repair: 91, operations: 208 },
  { month: "Jul", maintenance: 132, repair: 77, operations: 201 },
  { month: "Aug", maintenance: 145, repair: 83, operations: 218 },
  { month: "Sep", maintenance: 138, repair: 89, operations: 211 },
  { month: "Oct", maintenance: 151, repair: 72, operations: 226 },
  { month: "Nov", maintenance: 157, repair: 85, operations: 234 },
  { month: "Dec", maintenance: 164, repair: 92, operations: 241 },
]

function calculateMROSummary(data: MROData[]) {
  const latest = data[data.length - 1]
  const previous = data[data.length - 2]

  return {
    maintenance: {
      current: latest.maintenance,
      change: latest.maintenance - previous.maintenance,
    },
    repair: {
      current: latest.repair,
      change: latest.repair - previous.repair,
    },
    operations: {
      current: latest.operations,
      change: latest.operations - previous.operations,
    },
  }
}

function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }
  return `$${(value / 1000).toFixed(0)}K`
}

function KPICard({ kpi }: { kpi: (typeof kpis)[0] }) {
  let displayValue = ""
  let isNegative = false

  if (kpi.format === "currency") {
    isNegative = kpi.value < 0
    displayValue = formatCurrency(Math.abs(kpi.value))
  } else if (kpi.format === "percent") {
    displayValue = `${kpi.value.toFixed(1)}%`
  }

  const valueColor = kpi.isVariance ? (kpi.value < 0 ? "text-green-600" : "text-red-600") : "text-gray-900"

  return (
    <Card className="p-6">
      <p className="text-sm text-gray-500 mb-2">{kpi.label}</p>
      <p className={`text-3xl font-bold ${valueColor}`}>
        {kpi.isVariance && kpi.value > 0 && "+"}
        {displayValue}
      </p>
    </Card>
  )
}

function ProductTileCard({ product }: { product: ProductTile }) {
  const variance = product.actual - product.budget
  const variancePercent = ((variance / product.budget) * 100).toFixed(1)
  const isOverBudget = variance > 0

  const content = (
    <Card
      className={`p-6 transition-all ${
        product.isClickable
          ? "hover:shadow-lg hover:scale-[1.02] cursor-pointer border-2 border-blue-200"
          : "border border-gray-200"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
            {product.isClickable && (
              <span className="inline-block mt-1 text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                View Details
              </span>
            )}
          </div>
          {product.isClickable && <ArrowRight className="w-5 h-5 text-blue-600" />}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Budget</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(product.budget)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Actual</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(product.actual)}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Variance</span>
            <div className="flex items-center gap-2">
              {isOverBudget ? (
                <TrendingUp className="w-4 h-4 text-red-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-green-500" />
              )}
              <span className={`text-lg font-semibold ${isOverBudget ? "text-red-600" : "text-green-600"}`}>
                {isOverBudget ? "+" : ""}
                {formatCurrency(Math.abs(variance))}
              </span>
              <span className={`text-sm ${isOverBudget ? "text-red-600" : "text-green-600"}`}>
                ({isOverBudget ? "+" : ""}
                {variancePercent}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )

  if (product.isClickable) {
    return <Link href="/dashboard">{content}</Link>
  }

  return content
}

function getParetoData() {
  const productVariances = products.map((product) => ({
    name: product.name.replace("Airplane ", "").replace("Helicopter ", "").replace("UAV ", ""),
    variance: product.actual - product.budget,
  }))

  productVariances.sort((a, b) => Math.abs(b.variance) - Math.abs(a.variance))

  const totalVariance = productVariances.reduce((sum, item) => sum + Math.abs(item.variance), 0)
  let cumulativeSum = 0

  return productVariances.map((item) => {
    cumulativeSum += Math.abs(item.variance)
    const cumulativePercent = Math.round((cumulativeSum / totalVariance) * 1000) / 10

    return {
      name: item.name,
      variance: item.variance / 1000,
      cumulativePercent: cumulativePercent,
    }
  })
}

export default function LandingPage() {
  const paretoData = getParetoData()
  const plantASummary = calculateMROSummary(plantAMRO)
  const plantBSummary = calculateMROSummary(plantBMRO)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop Floor Dashboard</h1>
          <p className="text-gray-600">Real-time overview of production performance and issues</p>
        </div>

        <div className="mb-6 flex gap-4">
          <Link href="/shop-floor">
            <Button className="gap-2 bg-green-800 hover:bg-green-900 text-white">
              View Shop Floor Operations
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Performance Indicators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {kpis.map((kpi, index) => (
              <KPICard key={index} kpi={kpi} />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Portfolio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductTileCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Program Variance Analysis (Pareto)</h2>
          <Card className="p-6">
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={paretoData} margin={{ top: 20, right: 30, left: 20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 12 }} />
                <YAxis
                  yAxisId="left"
                  label={{ value: "Variance ($K)", angle: -90, position: "insideLeft" }}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  label={{ value: "Cumulative %", angle: 90, position: "insideRight" }}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value: number, name: string) => {
                    if (name === "variance") {
                      return [`$${value.toFixed(1)}K`, "Variance"]
                    }
                    return [`${value.toFixed(1)}%`, "Cumulative %"]
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: "1px" }}
                  formatter={(value) => {
                    if (value === "variance") return "Variance ($K)"
                    if (value === "cumulativePercent") return "Cumulative %"
                    return value
                  }}
                />
                <Bar yAxisId="left" dataKey="variance" fill="#3b82f6" name="variance" />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="cumulativePercent"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="cumulativePercent"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Plant MRO Trends (Last 12 Months)</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Plant A */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Plant A - MRO Operations</h3>

              {/* Summary Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Maintenance</p>
                  <p className="text-2xl font-bold text-gray-900">{plantASummary.maintenance.current}K</p>
                  <p className={`text-sm ${plantASummary.maintenance.change >= 0 ? "text-red-600" : "text-green-600"}`}>
                    {plantASummary.maintenance.change >= 0 ? "+" : ""}
                    {plantASummary.maintenance.change}K
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Repair</p>
                  <p className="text-2xl font-bold text-gray-900">{plantASummary.repair.current}K</p>
                  <p className={`text-sm ${plantASummary.repair.change >= 0 ? "text-red-600" : "text-green-600"}`}>
                    {plantASummary.repair.change >= 0 ? "+" : ""}
                    {plantASummary.repair.change}K
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Operations</p>
                  <p className="text-2xl font-bold text-gray-900">{plantASummary.operations.current}K</p>
                  <p className={`text-sm ${plantASummary.operations.change >= 0 ? "text-red-600" : "text-green-600"}`}>
                    {plantASummary.operations.change >= 0 ? "+" : ""}
                    {plantASummary.operations.change}K
                  </p>
                </div>
              </div>

              {/* Trend Chart */}
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={plantAMRO} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis label={{ value: "Cost ($K)", angle: -90, position: "insideLeft" }} tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: number) => [`$${value}K`, ""]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line type="monotone" dataKey="maintenance" stroke="#3b82f6" strokeWidth={2} name="Maintenance" />
                  <Line type="monotone" dataKey="repair" stroke="#ef4444" strokeWidth={2} name="Repair" />
                  <Line type="monotone" dataKey="operations" stroke="#10b981" strokeWidth={2} name="Operations" />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>

            {/* Plant B */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Plant B - MRO Operations</h3>

              {/* Summary Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Maintenance</p>
                  <p className="text-2xl font-bold text-gray-900">{plantBSummary.maintenance.current}K</p>
                  <p className={`text-sm ${plantBSummary.maintenance.change >= 0 ? "text-red-600" : "text-green-600"}`}>
                    {plantBSummary.maintenance.change >= 0 ? "+" : ""}
                    {plantBSummary.maintenance.change}K
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Repair</p>
                  <p className="text-2xl font-bold text-gray-900">{plantBSummary.repair.current}K</p>
                  <p className={`text-sm ${plantBSummary.repair.change >= 0 ? "text-red-600" : "text-green-600"}`}>
                    {plantBSummary.repair.change >= 0 ? "+" : ""}
                    {plantBSummary.repair.change}K
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Operations</p>
                  <p className="text-2xl font-bold text-gray-900">{plantBSummary.operations.current}K</p>
                  <p className={`text-sm ${plantBSummary.operations.change >= 0 ? "text-red-600" : "text-green-600"}`}>
                    {plantBSummary.operations.change >= 0 ? "+" : ""}
                    {plantBSummary.operations.change}K
                  </p>
                </div>
              </div>

              {/* Trend Chart */}
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={plantBMRO} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis label={{ value: "Cost ($K)", angle: -90, position: "insideLeft" }} tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: number) => [`$${value}K`, ""]}
                    labelFormatter={(label) => `Month: ${label}`}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line type="monotone" dataKey="maintenance" stroke="#3b82f6" strokeWidth={2} name="Maintenance" />
                  <Line type="monotone" dataKey="repair" stroke="#ef4444" strokeWidth={2} name="Repair" />
                  <Line type="monotone" dataKey="operations" stroke="#10b981" strokeWidth={2} name="Operations" />
                </ComposedChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Issues Requiring Attention</h2>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Issue ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Impact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Assigned To
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {issues.map((issue) => (
                    <tr key={issue.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{issue.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{issue.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600">
                        {formatCurrency(issue.impact)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{issue.assignedTo}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            issue.priority === "high"
                              ? "bg-red-100 text-red-800"
                              : issue.priority === "medium"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {issue.priority === "high" && <AlertCircle className="w-3 h-3" />}
                          {issue.priority.charAt(0).toUpperCase() + issue.priority.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            issue.status === "in-progress" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {issue.status === "in-progress" && <CheckCircle2 className="w-3 h-3" />}
                          {issue.status === "in-progress" ? "In Progress" : "Open"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
