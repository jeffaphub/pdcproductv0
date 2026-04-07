"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronRight } from "lucide-react"
import type { DrilldownState } from "@/app/page"

type IndentedBOMProps = {
  drilldown: DrilldownState
  onBack: () => void
}

// Generate dummy BOM data based on selected subsystem
const generateBOMData = (subsystem: string | null) => {
  if (!subsystem) {
    return [{ wbs: "Root Assembly", level: 0, qty: 1, labor: 10.7, nonLabor: 8.5, total: 19.2 }]
  }

  // Generate realistic sub-components
  const bomData = [
    { wbs: subsystem, level: 0, qty: 1, labor: 2.5, nonLabor: 1.8, total: 4.3 },
    { wbs: `${subsystem} - Main Structure`, level: 1, qty: 1, labor: 1.2, nonLabor: 0.9, total: 2.1 },
    { wbs: `${subsystem} - Fasteners`, level: 2, qty: 150, labor: 0.3, nonLabor: 0.2, total: 0.5 },
    { wbs: `${subsystem} - Panels`, level: 2, qty: 8, labor: 0.6, nonLabor: 0.5, total: 1.1 },
    { wbs: `${subsystem} - Assembly Labor`, level: 1, qty: 1, labor: 0.8, nonLabor: 0.0, total: 0.8 },
    { wbs: `${subsystem} - Coating/Finish`, level: 1, qty: 1, labor: 0.3, nonLabor: 0.6, total: 0.9 },
    { wbs: `${subsystem} - Quality Control`, level: 1, qty: 1, labor: 0.2, nonLabor: 0.3, total: 0.5 },
  ]

  return bomData
}

export function IndentedBOM({ drilldown, onBack }: IndentedBOMProps) {
  const bomData = generateBOMData(drilldown.selectedSubsystem)

  return (
    <div className="space-y-4">
      {drilldown.selectedSubsystem && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Button variant="link" className="p-0 h-auto font-normal" onClick={onBack}>
              Overview
            </Button>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold">{drilldown.selectedSubsystem}</span>
          </div>
          <Button onClick={onBack} variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Overview
          </Button>
        </div>
      )}

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left p-3 font-semibold">WBS / Part</th>
              <th className="text-center p-3 font-semibold">Level</th>
              <th className="text-right p-3 font-semibold">Qty</th>
              <th className="text-right p-3 font-semibold">Labor ($M)</th>
              <th className="text-right p-3 font-semibold">Non-Labor ($M)</th>
              <th className="text-right p-3 font-semibold">Total ($M)</th>
            </tr>
          </thead>
          <tbody>
            {bomData.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3" style={{ paddingLeft: `${row.level * 24 + 12}px` }}>
                  {row.level > 0 && <span className="text-gray-400 mr-2">└─</span>}
                  {row.wbs}
                </td>
                <td className="p-3 text-center">{row.level}</td>
                <td className="p-3 text-right font-mono">{row.qty}</td>
                <td className="p-3 text-right font-mono text-blue-600">${row.labor.toFixed(1)}</td>
                <td className="p-3 text-right font-mono text-orange-600">${row.nonLabor.toFixed(1)}</td>
                <td className="p-3 text-right font-mono font-semibold">${row.total.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50 font-semibold">
            <tr>
              <td colSpan={3} className="p-3">
                Total
              </td>
              <td className="p-3 text-right text-blue-600">
                ${bomData.reduce((sum, row) => sum + row.labor, 0).toFixed(1)}
              </td>
              <td className="p-3 text-right text-orange-600">
                ${bomData.reduce((sum, row) => sum + row.nonLabor, 0).toFixed(1)}
              </td>
              <td className="p-3 text-right">${bomData.reduce((sum, row) => sum + row.total, 0).toFixed(1)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
