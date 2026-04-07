// Cost Waterfall (Actual vs Target) data structures and utilities

import {
  getDetailDataBySlug,
  calculateLaborOpDetailCost,
  calculatePurchasedPartCost,
  calculateRawMaterialCost,
  calculateSpecialProcessCost,
  calculateFastenerCost,
  calculateSubPartCost,
  type LaborOpDetail,
  type PurchasedPartDetail,
  type RawMaterialDetail,
  type SpecialProcessDetail,
  type FastenerDetail,
  type LogisticsDetail,
  type NREToolingDetail,
  type SubPartDetail,
} from "./second-level-data"

export type CostDriverBreakdown = {
  subsystemSlug: "wing" | "fuselage" | "landing-gear"
  mode: "labor" | "nonlabor"
  driverSlug: string
  driverLabel: string
  actualPerUnit_$: number
  targetPerUnit_$: number
}

export type CostTotals = {
  actualTotalPerUnit_$: number
  targetTotalPerUnit_$: number
  overagePerUnit_$: number
}

export type ProductForecast = {
  subsystemSlug: "wing" | "fuselage" | "landing-gear"
  horizonLabel: string
  futureQtyUnits: number
  lifecycleStage: "Ramp" | "Mature" | "Late"
}

export const productForecastSeed: ProductForecast[] = [
  {
    subsystemSlug: "fuselage",
    horizonLabel: "Firm + Planned (12 mo)",
    futureQtyUnits: 540,
    lifecycleStage: "Ramp",
  },
  { subsystemSlug: "wing", horizonLabel: "Firm + Planned (12 mo)", futureQtyUnits: 560, lifecycleStage: "Mature" },
  {
    subsystemSlug: "landing-gear",
    horizonLabel: "Firm + Planned (12 mo)",
    futureQtyUnits: 560,
    lifecycleStage: "Mature",
  },
]

// Target calculation helpers
function toTargetLabor(op: LaborOpDetail): number {
  // Target = stdHrs × loadedRate (no overtime)
  return op.stdHrsPerUnit * op.loadedRatePerHr
}

function toTargetPurchasedPart(part: PurchasedPartDetail): number {
  // Sole source = no reduction, non-sole source = 3% reduction
  const reduction = part.soleSource ? 0 : 0.03
  return part.unitPrice * (1 - reduction) * part.qtyPerUnit
}

function toTargetRawMaterial(material: RawMaterialDetail, lifecycleStage: string): number {
  // Target scrap = min(2%, current)
  const targetScrap = Math.min(2, material.scrapPct)
  // Target buy-to-fly = 1.2 if current > 1.2, else current
  const targetBTF = material.buyToFlyRatio > 1.2 ? 1.2 : material.buyToFlyRatio
  // 5% price reduction for materials
  const targetPrice = material.unitPrice * 0.95
  return targetPrice * material.qtyPerUnit * targetBTF * (1 + targetScrap / 100)
}

function toTargetSpecialProcess(process: SpecialProcessDetail, lifecycleStage: string): number {
  // Ramp stage = -5%, otherwise current
  const reduction = lifecycleStage === "Ramp" ? 0.05 : 0
  return process.ratePerCycle * process.cyclesPerUnit * (1 - reduction)
}

function toTargetFastener(fastener: FastenerDetail): number {
  // No reduction for fasteners
  return fastener.unitPrice * fastener.qty
}

function toTargetLogistics(logistics: LogisticsDetail): number {
  // No reduction for logistics
  return logistics.costPerUnit
}

function toTargetNRETooling(tooling: NREToolingDetail): number {
  // No reduction for tooling
  return tooling.amortizationPerUnit + tooling.maintenancePerUnit
}

function toTargetSubPart(subPart: SubPartDetail): number {
  // 5% reduction for sub-parts
  return subPart.priceToBuild * subPart.qtyPerUnit * 0.95
}

export function buildBreakdown(
  subsystemSlug: "wing" | "fuselage" | "landing-gear",
  mode: "labor" | "nonlabor",
): CostDriverBreakdown[] {
  const detailData = getDetailDataBySlug(subsystemSlug)
  if (!detailData) return []

  const forecast = productForecastSeed.find((f) => f.subsystemSlug === subsystemSlug)!
  const breakdowns: CostDriverBreakdown[] = []

  if (mode === "labor") {
    // Group by operation
    const opGroups = detailData.laborOpDetails.reduce(
      (acc, op) => {
        if (!acc[op.operationSlug]) {
          acc[op.operationSlug] = { label: op.operation, ops: [] }
        }
        acc[op.operationSlug].ops.push(op)
        return acc
      },
      {} as Record<string, { label: string; ops: LaborOpDetail[] }>,
    )

    Object.entries(opGroups).forEach(([slug, group]) => {
      const totalActual = group.ops.reduce((sum, op) => sum + calculateLaborOpDetailCost(op), 0)
      const totalTarget = group.ops.reduce((sum, op) => sum + toTargetLabor(op), 0)

      breakdowns.push({
        subsystemSlug,
        mode: "labor",
        driverSlug: slug,
        driverLabel: group.label,
        actualPerUnit_$: totalActual,
        targetPerUnit_$: totalTarget,
      })
    })
  } else {
    // Non-labor: purchased parts
    detailData.purchasedPartDetails.forEach((part) => {
      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: `purchased-${part.partNo.toLowerCase()}`,
        driverLabel: `Purchased: ${part.partName}`,
        actualPerUnit_$: calculatePurchasedPartCost(part),
        targetPerUnit_$: toTargetPurchasedPart(part),
      })
    })

    // Raw materials
    detailData.rawMaterialDetails.forEach((material) => {
      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: `material-${material.materialSpec.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
        driverLabel: `Material: ${material.materialSpec} ${material.form}`,
        actualPerUnit_$: calculateRawMaterialCost(material),
        targetPerUnit_$: toTargetRawMaterial(material, forecast.lifecycleStage),
      })
    })

    // Special processes
    detailData.specialProcessDetails.forEach((process) => {
      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: `process-${process.process.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
        driverLabel: `Process: ${process.process}`,
        actualPerUnit_$: calculateSpecialProcessCost(process),
        targetPerUnit_$: toTargetSpecialProcess(process, forecast.lifecycleStage),
      })
    })

    // Fasteners (group by family)
    const fastenerGroups = detailData.fastenerDetails.reduce(
      (acc, fastener) => {
        if (!acc[fastener.family]) {
          acc[fastener.family] = []
        }
        acc[fastener.family].push(fastener)
        return acc
      },
      {} as Record<string, FastenerDetail[]>,
    )

    Object.entries(fastenerGroups).forEach(([family, fasteners]) => {
      const totalActual = fasteners.reduce((sum, f) => sum + calculateFastenerCost(f), 0)
      const totalTarget = fasteners.reduce((sum, f) => sum + toTargetFastener(f), 0)

      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: `fastener-${family.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
        driverLabel: `Fastener: ${family}`,
        actualPerUnit_$: totalActual,
        targetPerUnit_$: totalTarget,
      })
    })

    // Logistics
    detailData.logisticsDetails.forEach((logistics) => {
      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: "logistics",
        driverLabel: "Logistics",
        actualPerUnit_$: logistics.costPerUnit,
        targetPerUnit_$: toTargetLogistics(logistics),
      })
    })

    // NRE/Tooling
    detailData.nreToolingDetails.forEach((tooling) => {
      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: `tooling-${tooling.toolId.toLowerCase()}`,
        driverLabel: `Tooling: ${tooling.description}`,
        actualPerUnit_$: tooling.amortizationPerUnit + tooling.maintenancePerUnit,
        targetPerUnit_$: toTargetNRETooling(tooling),
      })
    })

    // Sub-parts
    detailData.subPartDetails.forEach((subPart) => {
      breakdowns.push({
        subsystemSlug,
        mode: "nonlabor",
        driverSlug: `subpart-${subPart.partNo.toLowerCase()}`,
        driverLabel: `Sub-Part: ${subPart.partName}`,
        actualPerUnit_$: calculateSubPartCost(subPart),
        targetPerUnit_$: toTargetSubPart(subPart),
      })
    })
  }

  return breakdowns
}

export function calculateTotals(breakdowns: CostDriverBreakdown[]): CostTotals {
  return {
    actualTotalPerUnit_$: breakdowns.reduce((sum, b) => sum + b.actualPerUnit_$, 0),
    targetTotalPerUnit_$: breakdowns.reduce((sum, b) => sum + b.targetPerUnit_$, 0),
    overagePerUnit_$: breakdowns.reduce((sum, b) => sum + (b.actualPerUnit_$ - b.targetPerUnit_$), 0),
  }
}

export function sortByAbsoluteImpact(breakdowns: CostDriverBreakdown[]): CostDriverBreakdown[] {
  return [...breakdowns].sort((a, b) => {
    const deltaA = Math.abs(a.actualPerUnit_$ - a.targetPerUnit_$)
    const deltaB = Math.abs(b.actualPerUnit_$ - b.targetPerUnit_$)
    return deltaB - deltaA
  })
}

export function getCostDriverBreakdown(subsystem: string) {
  const subsystemSlug = subsystem.toLowerCase().replace(/\s+/g, "-") as "wing" | "fuselage" | "landing-gear"

  // Get forecast data
  const forecast = productForecastSeed.find((f) => f.subsystemSlug === subsystemSlug)
  if (!forecast) {
    return {
      drivers: [],
      totals: {
        actualTotalPerUnit_$: 0,
        targetTotalPerUnit_$: 0,
        overagePerUnit_$: 0,
      },
      futureQty: 0,
      lifecycleStage: "Mature" as const,
    }
  }

  // Build labor and non-labor breakdowns
  const laborBreakdowns = buildBreakdown(subsystemSlug, "labor")
  const nonLaborBreakdowns = buildBreakdown(subsystemSlug, "nonlabor")

  // Combine and sort by absolute impact
  const allBreakdowns = sortByAbsoluteImpact([...laborBreakdowns, ...nonLaborBreakdowns])

  const drivers = allBreakdowns.map((breakdown) => {
    const delta = breakdown.actualPerUnit_$ - breakdown.targetPerUnit_$
    const deltaPercent = breakdown.targetPerUnit_$ > 0 ? (delta / breakdown.targetPerUnit_$) * 100 : 0
    const targetableOpportunity = delta > 0 ? delta * forecast.futureQtyUnits : 0

    return {
      driverLabel: breakdown.driverLabel,
      driverSlug: breakdown.driverSlug,
      isLabor: breakdown.mode === "labor",
      actualPerUnit_$: breakdown.actualPerUnit_$,
      targetPerUnit_$: breakdown.targetPerUnit_$,
      delta_$: delta,
      deltaPercent,
      targetableOpportunity_$: targetableOpportunity,
      owner: breakdown.mode === "labor" ? "Manufacturing" : "Supply Chain",
    }
  })

  const totals = calculateTotals(drivers)

  return {
    drivers,
    totals,
    futureQty: forecast.futureQtyUnits,
    lifecycleStage: forecast.lifecycleStage,
  }
}
