"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, Download, AlertCircle } from "lucide-react"
import {
  getDetailDataBySlug,
  calculatePurchasedPartCost,
  calculateRawMaterialCost,
  calculateSpecialProcessCost,
  calculateFastenerCost,
  calculateSubPartCost,
  formatCurrency,
} from "@/lib/second-level-data"
import { toSlug } from "@/lib/utils"

type SecondLevelNonLaborDrilldownProps = {
  subsystem: string
  category: string
  onBack: () => void
}

export function SecondLevelNonLaborDrilldown({ subsystem, category, onBack }: SecondLevelNonLaborDrilldownProps) {
  const subsystemSlug = toSlug(subsystem)
  const categorySlug = toSlug(category)

  const detailData = getDetailDataBySlug(subsystemSlug)

  if (!detailData) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm">
          <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
            Back
          </Button>
        </div>
        <Card className="p-12 text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">No detail data available for {subsystem}.</p>
          <Button onClick={onBack}>Back to Drilldown</Button>
        </Card>
      </div>
    )
  }

  const renderPurchasedPart = () => {
    const details = detailData.purchasedPartDetails.filter((d) => d.subsystemSlug === subsystemSlug)

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • Purchased Part</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + calculatePurchasedPartCost(d), 0)

    const exportCSV = () => {
      const headers = [
        "Part No",
        "Part Name",
        "Supplier",
        "Country",
        "Currency",
        "Unit Price",
        "Qty/Unit",
        "MOQ",
        "Lead Time",
        "OTD%",
        "PPM",
        "Sole Source",
        "Vendors",
        "Complexity",
        "Should Cost",
        "PPV",
        "Ext Cost",
      ]
      const rows = details.map((d) => [
        d.partNo,
        d.partName,
        d.supplier,
        d.countryOfOrigin,
        d.currency,
        d.unitPrice,
        d.qtyPerUnit,
        d.moq,
        d.leadTimeDays,
        d.onTimeDeliveryPct,
        d.qualityPpm,
        d.soleSource ? "Yes" : "No",
        d.approvedVendors,
        d.complexityFactor,
        d.shouldCost,
        d.unitPrice - d.shouldCost,
        calculatePurchasedPartCost(d),
      ])

      const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
      const blob = new Blob([csv], { type: "text/csv" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${subsystem}_purchased_parts.csv`
      a.click()
    }

    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Purchased Parts Detail</h3>
          <Button onClick={exportCSV} size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Part No</th>
                <th className="text-left p-2 font-semibold">Part Name</th>
                <th className="text-left p-2 font-semibold">Supplier</th>
                <th className="text-left p-2 font-semibold">Country</th>
                <th className="text-right p-2 font-semibold">Unit Price</th>
                <th className="text-right p-2 font-semibold">Qty/Unit</th>
                <th className="text-right p-2 font-semibold">Lead Time</th>
                <th className="text-right p-2 font-semibold">OTD%</th>
                <th className="text-right p-2 font-semibold">PPM</th>
                <th className="text-center p-2 font-semibold">Sole Source</th>
                <th className="text-center p-2 font-semibold">Vendors</th>
                <th className="text-center p-2 font-semibold">Complexity</th>
                <th className="text-right p-2 font-semibold">Should Cost</th>
                <th className="text-right p-2 font-semibold">PPV</th>
                <th className="text-right p-2 font-semibold">Ext Cost</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const extCost = calculatePurchasedPartCost(detail)
                const ppv = detail.unitPrice - detail.shouldCost
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-mono text-xs">{detail.partNo}</td>
                    <td className="p-2">{detail.partName}</td>
                    <td className="p-2 text-xs">{detail.supplier}</td>
                    <td className="p-2 text-xs">{detail.countryOfOrigin}</td>
                    <td className="p-2 text-right font-mono">
                      {detail.currency} {detail.unitPrice.toFixed(0)}
                    </td>
                    <td className="p-2 text-right">{detail.qtyPerUnit}</td>
                    <td className="p-2 text-right">{detail.leadTimeDays}d</td>
                    <td className="p-2 text-right">{detail.onTimeDeliveryPct}%</td>
                    <td className="p-2 text-right">{detail.qualityPpm}</td>
                    <td className="p-2 text-center">
                      {detail.soleSource && (
                        <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-yellow-100 text-yellow-700">
                          Yes
                        </span>
                      )}
                    </td>
                    <td className="p-2 text-center">
                      <span
                        className={`font-semibold ${detail.approvedVendors === 1 ? "text-red-600" : "text-green-600"}`}
                      >
                        {detail.approvedVendors}
                      </span>
                    </td>
                    <td className="p-2 text-center">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          detail.complexityFactor >= 4
                            ? "bg-red-100 text-red-700"
                            : detail.complexityFactor >= 3
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {detail.complexityFactor}
                      </span>
                    </td>
                    <td className="p-2 text-right font-mono text-gray-600">${detail.shouldCost.toFixed(0)}</td>
                    <td className="p-2 text-right font-mono">
                      <span className={ppv > 0 ? "text-red-600" : "text-green-600"}>${ppv.toFixed(0)}</span>
                    </td>
                    <td className="p-2 text-right font-mono font-semibold">{formatCurrency(extCost, 1)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={14} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  const renderRawMaterial = () => {
    const details = detailData.rawMaterialDetails.filter((d) => d.subsystemSlug === subsystemSlug)

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • Raw Material</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + calculateRawMaterialCost(d), 0)

    const exportCSV = () => {
      const headers = [
        "Material Spec",
        "Form",
        "Supplier",
        "Region",
        "UoM",
        "Unit Price",
        "Qty/Unit",
        "BTF Ratio",
        "Scrap%",
        "NADCAP",
        "Ext Cost",
      ]
      const rows = details.map((d) => [
        d.materialSpec,
        d.form,
        d.supplier,
        d.region,
        d.uom,
        d.unitPrice,
        d.qtyPerUnit,
        d.buyToFlyRatio,
        d.scrapPct,
        d.nadcap ? "Yes" : "No",
        calculateRawMaterialCost(d),
      ])

      const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
      const blob = new Blob([csv], { type: "text/csv" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${subsystem}_raw_materials.csv`
      a.click()
    }

    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Raw Materials Detail</h3>
          <Button onClick={exportCSV} size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Material Spec</th>
                <th className="text-left p-2 font-semibold">Form</th>
                <th className="text-left p-2 font-semibold">Supplier</th>
                <th className="text-left p-2 font-semibold">Region</th>
                <th className="text-right p-2 font-semibold">Unit Price</th>
                <th className="text-right p-2 font-semibold">Qty/Unit</th>
                <th className="text-right p-2 font-semibold">BTF Ratio</th>
                <th className="text-right p-2 font-semibold">Scrap%</th>
                <th className="text-center p-2 font-semibold">NADCAP</th>
                <th className="text-right p-2 font-semibold">Ext Cost</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const extCost = calculateRawMaterialCost(detail)
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{detail.materialSpec}</td>
                    <td className="p-2 text-xs">{detail.form}</td>
                    <td className="p-2 text-xs">{detail.supplier}</td>
                    <td className="p-2 text-xs">{detail.region}</td>
                    <td className="p-2 text-right font-mono">
                      ${detail.unitPrice}/{detail.uom}
                    </td>
                    <td className="p-2 text-right">{detail.qtyPerUnit.toFixed(1)}</td>
                    <td className="p-2 text-right">
                      <span className={detail.buyToFlyRatio > 2 ? "text-red-600" : ""}>
                        {detail.buyToFlyRatio.toFixed(2)}x
                      </span>
                    </td>
                    <td className="p-2 text-right">
                      <span className={detail.scrapPct > 5 ? "text-red-600" : ""}>{detail.scrapPct.toFixed(1)}%</span>
                    </td>
                    <td className="p-2 text-center">
                      {detail.nadcap && (
                        <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                          Y
                        </span>
                      )}
                    </td>
                    <td className="p-2 text-right font-mono font-semibold">{formatCurrency(extCost, 1)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={9} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  const renderSpecialProcess = () => {
    const details = detailData.specialProcessDetails.filter((d) => d.subsystemSlug === subsystemSlug)

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • Special Process</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + calculateSpecialProcessCost(d), 0)

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Special Processes Detail</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Process</th>
                <th className="text-center p-2 font-semibold">In-House</th>
                <th className="text-left p-2 font-semibold">Vendor</th>
                <th className="text-right p-2 font-semibold">Rate/Cycle</th>
                <th className="text-right p-2 font-semibold">Cycles/Unit</th>
                <th className="text-right p-2 font-semibold">Queue Hr</th>
                <th className="text-right p-2 font-semibold">Touch Hr</th>
                <th className="text-right p-2 font-semibold">Queue%</th>
                <th className="text-center p-2 font-semibold">NADCAP</th>
                <th className="text-right p-2 font-semibold">Ext Cost</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const extCost = calculateSpecialProcessCost(detail)
                const queuePct = (detail.queueHr / (detail.queueHr + detail.touchHr)) * 100
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{detail.process}</td>
                    <td className="p-2 text-center">
                      {detail.inHouse ? (
                        <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                          Yes
                        </span>
                      ) : (
                        <span className="text-gray-400">No</span>
                      )}
                    </td>
                    <td className="p-2 text-xs">{detail.vendor || "-"}</td>
                    <td className="p-2 text-right font-mono">${detail.ratePerCycle}</td>
                    <td className="p-2 text-right">{detail.cyclesPerUnit}</td>
                    <td className="p-2 text-right">{detail.queueHr.toFixed(1)}</td>
                    <td className="p-2 text-right">{detail.touchHr.toFixed(1)}</td>
                    <td className="p-2 text-right">
                      <span className={queuePct > 40 ? "text-red-600" : ""}>{queuePct.toFixed(0)}%</span>
                    </td>
                    <td className="p-2 text-center">
                      {detail.nadcap && (
                        <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700">
                          Y
                        </span>
                      )}
                    </td>
                    <td className="p-2 text-right font-mono font-semibold">{formatCurrency(extCost, 1)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={9} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  const renderFasteners = () => {
    const details = detailData.fastenerDetails.filter((d) => d.subsystemSlug === subsystemSlug)

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • Fasteners</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + calculateFastenerCost(d), 0)

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Fasteners Detail</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Family</th>
                <th className="text-left p-2 font-semibold">Size</th>
                <th className="text-left p-2 font-semibold">Coating</th>
                <th className="text-left p-2 font-semibold">Supplier</th>
                <th className="text-left p-2 font-semibold">Country</th>
                <th className="text-right p-2 font-semibold">Qty</th>
                <th className="text-right p-2 font-semibold">Unit Price</th>
                <th className="text-right p-2 font-semibold">Ext Cost</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const extCost = calculateFastenerCost(detail)
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{detail.family}</td>
                    <td className="p-2 text-xs">{detail.size}</td>
                    <td className="p-2 text-xs">{detail.coating}</td>
                    <td className="p-2 text-xs">{detail.supplier}</td>
                    <td className="p-2 text-xs">{detail.countryOfOrigin}</td>
                    <td className="p-2 text-right">{detail.qty}</td>
                    <td className="p-2 text-right font-mono">${detail.unitPrice.toFixed(2)}</td>
                    <td className="p-2 text-right font-mono font-semibold">{formatCurrency(extCost, 1)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={7} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  const renderLogistics = () => {
    const details = detailData.logisticsDetails.filter((d) => d.subsystemSlug === subsystemSlug)

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • Logistics/Packaging</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + d.costPerUnit, 0)

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Logistics/Packaging Detail</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Mode</th>
                <th className="text-left p-2 font-semibold">Incoterm</th>
                <th className="text-left p-2 font-semibold">Origin</th>
                <th className="text-left p-2 font-semibold">Destination</th>
                <th className="text-right p-2 font-semibold">Distance (km)</th>
                <th className="text-right p-2 font-semibold">Weight (kg)</th>
                <th className="text-right p-2 font-semibold">Carbon (kg CO2e)</th>
                <th className="text-right p-2 font-semibold">Cost/Unit</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-2">{detail.mode}</td>
                  <td className="p-2 text-xs">{detail.incoterm}</td>
                  <td className="p-2 text-xs">{detail.origin}</td>
                  <td className="p-2 text-xs">{detail.destination}</td>
                  <td className="p-2 text-right">{detail.distanceKm.toLocaleString()}</td>
                  <td className="p-2 text-right">{detail.weightKg.toFixed(1)}</td>
                  <td className="p-2 text-right">{detail.carbonKgCo2e.toFixed(0)}</td>
                  <td className="p-2 text-right font-mono font-semibold">{formatCurrency(detail.costPerUnit, 1)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={7} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  const renderNRETooling = () => {
    const details = detailData.nreToolingDetails.filter((d) => d.subsystemSlug === subsystemSlug)

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • NRE/Tooling</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + d.amortizationPerUnit + d.maintenancePerUnit, 0)

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">NRE/Tooling Detail</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Tool ID</th>
                <th className="text-left p-2 font-semibold">Description</th>
                <th className="text-right p-2 font-semibold">Capital Cost</th>
                <th className="text-right p-2 font-semibold">Life Units</th>
                <th className="text-right p-2 font-semibold">Units Built</th>
                <th className="text-right p-2 font-semibold">Amort/Unit</th>
                <th className="text-right p-2 font-semibold">Maint/Unit</th>
                <th className="text-right p-2 font-semibold">Total/Unit</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const totalPerUnit = detail.amortizationPerUnit + detail.maintenancePerUnit
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-mono text-xs">{detail.toolId}</td>
                    <td className="p-2">{detail.description}</td>
                    <td className="p-2 text-right font-mono">{formatCurrency(detail.capitalCost, 0)}</td>
                    <td className="p-2 text-right">{detail.lifeUnits}</td>
                    <td className="p-2 text-right">{detail.unitsBuiltToDate}</td>
                    <td className="p-2 text-right font-mono">${detail.amortizationPerUnit}</td>
                    <td className="p-2 text-right font-mono">${detail.maintenancePerUnit}</td>
                    <td className="p-2 text-right font-mono font-semibold">{formatCurrency(totalPerUnit, 1)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={7} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  const renderSubPart = () => {
    const details = detailData.subPartDetails?.filter((d) => d.subsystemSlug === subsystemSlug) || []

    if (details.length === 0) {
      return (
        <Card className="p-12 text-center border-2 border-dashed border-gray-300">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2 font-semibold">No rows found for {subsystem} • Sub-Part</p>
          <p className="text-sm text-gray-500 mb-4">Check spelling/casing or upload detail rows for this category.</p>
          <Button variant="secondary">Upload CSV</Button>
        </Card>
      )
    }

    const totalCost = details.reduce((sum, d) => sum + calculateSubPartCost(d), 0)

    const exportCSV = () => {
      const headers = [
        "Part No",
        "Part Name",
        "Qty/Unit",
        "Internal Lead Time (days)",
        "Price to Build",
        "Part Owner",
        "Ext Cost",
      ]
      const rows = details.map((d) => [
        d.partNo,
        d.partName,
        d.qtyPerUnit,
        d.internalLeadTimeDays,
        d.priceToBuild,
        d.partOwner,
        calculateSubPartCost(d),
      ])

      const csv = [headers, ...rows].map((row) => row.join(",")).join("\n")
      const blob = new Blob([csv], { type: "text/csv" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${subsystem}_sub_parts.csv`
      a.click()
    }

    return (
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Sub-Parts Detail (In-House Manufactured)</h3>
          <Button onClick={exportCSV} size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-2 font-semibold">Part No</th>
                <th className="text-left p-2 font-semibold">Part Name</th>
                <th className="text-right p-2 font-semibold">Qty/Unit</th>
                <th className="text-right p-2 font-semibold">Internal Lead Time</th>
                <th className="text-right p-2 font-semibold">Price to Build</th>
                <th className="text-left p-2 font-semibold">Part Owner</th>
                <th className="text-right p-2 font-semibold">Ext Cost</th>
              </tr>
            </thead>
            <tbody>
              {details.map((detail, index) => {
                const extCost = calculateSubPartCost(detail)
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-mono text-xs">{detail.partNo}</td>
                    <td className="p-2">{detail.partName}</td>
                    <td className="p-2 text-right">{detail.qtyPerUnit.toFixed(1)}</td>
                    <td className="p-2 text-right">{detail.internalLeadTimeDays} days</td>
                    <td className="p-2 text-right font-mono">${detail.priceToBuild.toFixed(2)}</td>
                    <td className="p-2">
                      <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                        {detail.partOwner}
                      </span>
                    </td>
                    <td className="p-2 text-right font-mono font-semibold">{formatCurrency(extCost, 1)}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2">
              <tr>
                <td colSpan={6} className="p-2 font-semibold">
                  Total
                </td>
                <td className="p-2 text-right font-mono font-bold text-lg">{formatCurrency(totalCost, 1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
          Overview
        </Button>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-medium">{subsystem}</span>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-medium">Non-Labor</span>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <span className="font-semibold">{category}</span>
      </div>

      {/* Context Line */}
      <Card className="p-4 bg-orange-50">
        <p className="text-sm">
          <span className="font-semibold">Focused on:</span> {subsystem} • Non-Labor • {category}
        </p>
      </Card>

      {/* Render category-specific view */}
      {category === "Purchased Part" && renderPurchasedPart()}
      {category === "Raw Material" && renderRawMaterial()}
      {category === "Special Process" && renderSpecialProcess()}
      {category === "Fasteners" && renderFasteners()}
      {category === "Logistics/Packaging" && renderLogistics()}
      {category === "NRE/Tooling" && renderNRETooling()}
      {category === "Sub-Part" && renderSubPart()}

      <Button onClick={onBack} variant="outline">
        Back to Drilldown
      </Button>
    </div>
  )
}
