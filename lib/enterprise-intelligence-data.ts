// Enterprise Capacity & Capability Intelligence Data Structures
import { opActualsData, capacityCalendarData } from "./shop-floor-data"

// New data tables for bidPipeline and marketIntel
export type BidPipeline = {
  oppID: string
  customer: string
  productFamily: string
  subsystem: string
  capabilityNeeded: string
  plantPreference: string
  winProbPct: number
  startMonth: string
  endMonth: string
  laborHrsBySkill: Record<string, number>
  equipMinByType: Record<string, number>
  toolingNeed: string
  estRevenue: number
  estGMarginPct: number
}

export type MarketIntel = {
  market: string
  program: string
  year: number
  budget_$: number
  growthPct: number
  capabilityTag: string
  signalStrength: number
}

// Mock data for bidPipeline
export const bidPipelineData: BidPipeline[] = [
  {
    oppID: "BID-2025-001",
    customer: "AeroDefense Inc",
    productFamily: "Fighter Jet",
    subsystem: "Wing",
    capabilityNeeded: "Wing Assembly",
    plantPreference: "Plant-A",
    winProbPct: 75,
    startMonth: "2025-03",
    endMonth: "2025-12",
    laborHrsBySkill: { Advanced: 500, Intermediate: 800 },
    equipMinByType: { Assembly: 15000, Fastening: 8000 },
    toolingNeed: "Wing Jigs",
    estRevenue: 12500000,
    estGMarginPct: 18,
  },
  {
    oppID: "BID-2025-002",
    customer: "Commercial Aviation Co",
    productFamily: "Transport Aircraft",
    subsystem: "Fuselage",
    capabilityNeeded: "Fuselage Integration",
    plantPreference: "Plant-A",
    winProbPct: 60,
    startMonth: "2025-04",
    endMonth: "2026-02",
    laborHrsBySkill: { Advanced: 700, Intermediate: 1200 },
    equipMinByType: { Assembly: 20000, Welding: 10000 },
    toolingNeed: "Fuselage Fixtures",
    estRevenue: 18000000,
    estGMarginPct: 16,
  },
  {
    oppID: "BID-2025-003",
    customer: "Global Defense Systems",
    productFamily: "Military Helicopter",
    subsystem: "Landing Gear",
    capabilityNeeded: "Landing Gear",
    plantPreference: "Plant-B",
    winProbPct: 45,
    startMonth: "2025-05",
    endMonth: "2025-11",
    laborHrsBySkill: { Advanced: 400, Intermediate: 600 },
    equipMinByType: { Machining: 12000, "Heat Treat": 5000 },
    toolingNeed: "Gear Machining Fixtures",
    estRevenue: 8500000,
    estGMarginPct: 20,
  },
  {
    oppID: "BID-2025-004",
    customer: "Regional Carrier",
    productFamily: "Regional Jet",
    subsystem: "Wing",
    capabilityNeeded: "Wing Assembly",
    plantPreference: "Plant-A",
    winProbPct: 85,
    startMonth: "2025-02",
    endMonth: "2025-10",
    laborHrsBySkill: { Advanced: 600, Intermediate: 900 },
    equipMinByType: { Assembly: 18000, NDT: 6000 },
    toolingNeed: "Wing Assembly Tools",
    estRevenue: 15000000,
    estGMarginPct: 19,
  },
  {
    oppID: "BID-2025-005",
    customer: "Defense Contractor Alpha",
    productFamily: "UAV System",
    subsystem: "Avionics",
    capabilityNeeded: "Avionics",
    plantPreference: "Plant-B",
    winProbPct: 55,
    startMonth: "2025-06",
    endMonth: "2026-01",
    laborHrsBySkill: { Advanced: 350, Expert: 200 },
    equipMinByType: { Test: 8000, Assembly: 5000 },
    toolingNeed: "Avionics Test Equipment",
    estRevenue: 9500000,
    estGMarginPct: 22,
  },
]

// Mock data for marketIntel
export const marketIntelData: MarketIntel[] = [
  {
    market: "Commercial Aviation",
    program: "Next-Gen Single Aisle",
    year: 2025,
    budget_$: 450000000,
    growthPct: 8.5,
    capabilityTag: "Wing Assembly",
    signalStrength: 5,
  },
  {
    market: "Defense",
    program: "Advanced Fighter Program",
    year: 2025,
    budget_$: 850000000,
    growthPct: 12.3,
    capabilityTag: "Fuselage Integration",
    signalStrength: 4,
  },
  {
    market: "Business Aviation",
    program: "Premium Business Jet",
    year: 2025,
    budget_$: 120000000,
    growthPct: 5.2,
    capabilityTag: "Cabin Interior",
    signalStrength: 3,
  },
  {
    market: "Military Rotorcraft",
    program: "Heavy Lift Helicopter",
    year: 2025,
    budget_$: 320000000,
    growthPct: 6.8,
    capabilityTag: "Landing Gear",
    signalStrength: 4,
  },
  {
    market: "UAV/Drone",
    program: "Long Endurance ISR",
    year: 2025,
    budget_$: 180000000,
    growthPct: 15.7,
    capabilityTag: "Avionics",
    signalStrength: 5,
  },
  {
    market: "Space Systems",
    program: "Satellite Components",
    year: 2025,
    budget_$: 95000000,
    growthPct: 18.2,
    capabilityTag: "Heat Treat",
    signalStrength: 3,
  },
]

// Capability tags mapped to operations
export const capabilityTags = [
  "Wing Assembly",
  "Fuselage Integration",
  "Landing Gear",
  "Avionics",
  "Autoclave",
  "NDT",
  "Heat Treat",
  "Seal/Adhesive",
  "Test",
]

// Calculate average cycle time per work center
export function calculateAvgCycleMin(workCenterID: string, subsystem?: string): number {
  const relevantOps = opActualsData.filter((op) => {
    if (op.WorkCenterID !== workCenterID) return false
    if (subsystem && op.Subsystem !== subsystem) return false
    return true
  })

  if (relevantOps.length === 0) return 0

  const totalWeightedCycle = relevantOps.reduce((sum, op) => {
    const weight = op.UnitsBuilt > 0 ? op.UnitsBuilt : 1
    return sum + op.CycleMin * weight
  }, 0)

  const totalWeight = relevantOps.reduce((sum, op) => sum + (op.UnitsBuilt > 0 ? op.UnitsBuilt : 1), 0)

  return totalWeight > 0 ? totalWeightedCycle / totalWeight : 0
}

// Calculate efficiency factor from opActuals data
export function calculateEfficiencyFactor(workCenterID: string): number {
  const relevantOps = opActualsData.filter((op) => op.WorkCenterID === workCenterID)

  if (relevantOps.length === 0) return 0.92 // Default fallback

  const avgEfficiency =
    relevantOps.reduce((sum, op) => {
      return sum + (op.PerformancePct / 100) * (op.QualityPct / 100)
    }, 0) / relevantOps.length

  return avgEfficiency
}

// Calculate demonstrated minutes for a work center in a month
export function calculateDemonstratedMin(plantID: string, workCenterID: string, month: string): number {
  const capRow = capacityCalendarData.find(
    (c) => c.PlantID === plantID && c.WorkCenterID === workCenterID && c.Month === month,
  )

  if (!capRow) return 0

  const efficiencyFactor = calculateEfficiencyFactor(workCenterID)
  return capRow.AvailableMin * efficiencyFactor
}

// Calculate demonstrated capacity in UNITS
export function calculateDemonstratedCapacityUnits(
  plantID: string,
  workCenterID: string,
  month: string,
  subsystem?: string,
): number {
  const demonstratedMin = calculateDemonstratedMin(plantID, workCenterID, month)
  const avgCycleMin = calculateAvgCycleMin(workCenterID, subsystem)

  if (avgCycleMin === 0) return 0
  return Math.floor(demonstratedMin / avgCycleMin)
}

// Calculate committed load in UNITS
export function calculateCommittedUnits(plantID: string, workCenterID: string, month: string): number {
  const relevantOps = opActualsData.filter((op) => {
    // Assuming we have a month field or can derive from date
    return op.PlantID === plantID && op.WorkCenterID === workCenterID
  })

  return relevantOps.reduce((sum, op) => sum + op.UnitsBuilt, 0)
}

// Calculate spare capacity in UNITS
export function calculateSpareUnits(plantID: string, workCenterID: string, month: string, subsystem?: string): number {
  const capUnits = calculateDemonstratedCapacityUnits(plantID, workCenterID, month, subsystem)
  const committedUnits = calculateCommittedUnits(plantID, workCenterID, month)
  return Math.max(0, capUnits - committedUnits)
}

// Calculate utilization percentage (units-based)
export function calculateUtilizationPct(
  plantID: string,
  workCenterID: string,
  month: string,
  subsystem?: string,
): number {
  const capUnits = calculateDemonstratedCapacityUnits(plantID, workCenterID, month, subsystem)
  const committedUnits = calculateCommittedUnits(plantID, workCenterID, month)

  if (capUnits === 0) return 0
  return (committedUnits / capUnits) * 100
}

// Determine capability maturity level (1-5)
export function getCapabilityMaturity(plantID: string, capability: string): number {
  // Find operations that match this capability
  const relevantOps = opActualsData.filter(
    (op) => op.PlantID === plantID && op.OperationName.toLowerCase().includes(capability.toLowerCase()),
  )

  if (relevantOps.length === 0) return 1 // No experience

  // Established (3) if we have data
  let maturity = 3

  // Advanced (4) if last operation has high metrics
  const lastOp = relevantOps[relevantOps.length - 1]
  if (lastOp && lastOp.AvailabilityPct > 92 && lastOp.QualityPct > 97) {
    maturity = 4
  }

  // Expert (5) if 3+ ops with high metrics
  const highQualityOps = relevantOps.filter((op) => op.AvailabilityPct > 92 && op.QualityPct > 97)
  if (highQualityOps.length >= 3) {
    maturity = 5
  }

  return maturity
}

// Scenario capacity calculations
export type ScenarioType = "Baseline" | "Optimistic" | "Pessimistic"

export function calculateScenarioCapacity(
  plantID: string,
  month: string,
  scenario: ScenarioType,
): {
  capUnits: number
  loadUnits: number
  utilizationPct: number
} {
  // Get all work centers for this plant
  const workCenters = Array.from(
    new Set(opActualsData.filter((op) => op.PlantID === plantID).map((op) => op.WorkCenterID)),
  )

  let totalCapUnits = 0
  let totalLoadUnits = 0

  workCenters.forEach((wcID) => {
    const capUnits = calculateDemonstratedCapacityUnits(plantID, wcID, month)
    const committedUnits = calculateCommittedUnits(plantID, wcID, month)

    totalCapUnits += capUnits
    totalLoadUnits += committedUnits
  })

  // Add probability-weighted pipeline based on scenario
  bidPipelineData.forEach((bid) => {
    if (bid.plantPreference !== plantID) return
    if (bid.startMonth > month || bid.endMonth < month) return

    let weight = 0
    if (scenario === "Baseline") {
      weight = bid.winProbPct / 100
    } else if (scenario === "Optimistic") {
      weight = bid.winProbPct >= 40 && bid.winProbPct <= 70 ? 0.5 : bid.winProbPct / 100
    } else if (scenario === "Pessimistic") {
      weight = 0 // No pipeline
    }

    // Estimate units from equipment minutes
    const totalEquipMin = Object.values(bid.equipMinByType).reduce((sum, min) => sum + min, 0)
    const avgCycleMin = 5000 // Assume average cycle time if not specified
    const estimatedUnits = Math.floor(totalEquipMin / avgCycleMin)

    totalLoadUnits += estimatedUnits * weight
  })

  const utilizationPct = totalCapUnits > 0 ? (totalLoadUnits / totalCapUnits) * 100 : 0

  return { capUnits: totalCapUnits, loadUnits: totalLoadUnits, utilizationPct }
}

// Detect conflicts
export function detectConflicts(
  plantID: string,
  months: string[],
  scenario: ScenarioType,
): {
  hardConflicts: Array<{ month: string; utilizationPct: number }>
  softConflicts: Array<{ oppID: string; capability: string; maturityLevel: number }>
} {
  const hardConflicts: Array<{ month: string; utilizationPct: number }> = []
  const softConflicts: Array<{ oppID: string; capability: string; maturityLevel: number }> = []

  // Check for hard conflicts (>120% utilization)
  months.forEach((month) => {
    const { utilizationPct } = calculateScenarioCapacity(plantID, month, scenario)
    if (utilizationPct > 120) {
      hardConflicts.push({ month, utilizationPct })
    }
  })

  // Check for soft conflicts (capability level < 3)
  bidPipelineData.forEach((bid) => {
    if (bid.plantPreference !== plantID) return
    const maturityLevel = getCapabilityMaturity(plantID, bid.capabilityNeeded)
    if (maturityLevel < 3) {
      softConflicts.push({ oppID: bid.oppID, capability: bid.capabilityNeeded, maturityLevel })
    }
  })

  return { hardConflicts, softConflicts }
}

// Calculate targetable opportunity
export function calculateTargetableOpportunity(): number {
  // Get cost overage from existing product cost data
  const costOveragePerUnit = 0.5 // Mock: $500k overage per unit

  // Future order qty from bidPipeline
  const futureOrderQty = bidPipelineData.reduce((sum, bid) => {
    const probability = bid.winProbPct / 100
    // Estimate units from revenue (assuming $10M per unit)
    const estimatedUnits = Math.floor(bid.estRevenue / 10000000)
    return sum + estimatedUnits * probability
  }, 0)

  return costOveragePerUnit * futureOrderQty * 1000000 // Convert to dollars
}

// Generate months for next 12 months
export function getNext12Months(): string[] {
  const months: string[] = []
  const baseDate = new Date("2024-01-01")

  for (let i = 0; i < 12; i++) {
    const date = new Date(baseDate)
    date.setMonth(baseDate.getMonth() + i)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    months.push(`${year}-${month}`)
  }

  return months
}
