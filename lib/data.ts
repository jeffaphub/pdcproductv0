export type CostData = {
  subsystem: string
  labor: number
  nonLabor: number
}

export type SubcomponentData = {
  name: string
  labor: number
  nonLabor: number
}

export type SubsystemWithComponents = {
  subsystem: string
  labor: number
  nonLabor: number
  subcomponents: SubcomponentData[]
}

export type AllocationRule = {
  category: "Labor" | "Non-Labor"
  subArea: string
  share: number
}

export const costsData: CostData[] = [
  { subsystem: "Fuselage", labor: 2.4, nonLabor: 0.9 },
  { subsystem: "Wing", labor: 3.4, nonLabor: 0.7 },
  { subsystem: "Avionics", labor: 2.6, nonLabor: 0.7 },
  { subsystem: "Landing Gear", labor: 2.4, nonLabor: 2.6 },
  { subsystem: "Tail Section", labor: 3.9, nonLabor: 3.5 },
  { subsystem: "Engine", labor: 3.2, nonLabor: 1.9 },
  { subsystem: "Hydraulics", labor: 3.0, nonLabor: 3.0 },
  { subsystem: "Electrical", labor: 3.5, nonLabor: 1.5 },
  { subsystem: "Fuel System", labor: 3.6, nonLabor: 1.9 },
  { subsystem: "Cabin Interior", labor: 2.1, nonLabor: 3.2 },
  { subsystem: "Cockpit", labor: 1.8, nonLabor: 0.5 },
  { subsystem: "Navigation", labor: 0.9, nonLabor: 0.6 },
  { subsystem: "Control Surfaces", labor: 1.2, nonLabor: 1.5 },
  { subsystem: "APU", labor: 2.8, nonLabor: 2.4 },
  { subsystem: "Landing Lights", labor: 1.1, nonLabor: 3.2 },
]

export const allocationRules: AllocationRule[] = [
  { category: "Labor", subArea: "Assembly", share: 0.45 },
  { category: "Labor", subArea: "Welding", share: 0.2 },
  { category: "Labor", subArea: "Layup", share: 0.2 },
  { category: "Labor", subArea: "Overtime", share: 0.15 },
  { category: "Non-Labor", subArea: "Raw Materials", share: 0.6 },
  { category: "Non-Labor", subArea: "NDT", share: 0.2 },
  { category: "Non-Labor", subArea: "Heat Treating", share: 0.2 },
]

export type DrilldownData = {
  subArea: string
  category: "Labor" | "Non-Labor"
  cost: number
  percentOfCategory: number
  percentOfSubsystem: number
}

export function calculateDrilldownData(subsystemData: CostData): DrilldownData[] {
  const result: DrilldownData[] = []
  const subsystemTotal = subsystemData.labor + subsystemData.nonLabor

  // Calculate Labor sub-areas
  const laborRules = allocationRules.filter((r) => r.category === "Labor")
  laborRules.forEach((rule) => {
    const cost = subsystemData.labor * rule.share
    result.push({
      subArea: rule.subArea,
      category: "Labor",
      cost,
      percentOfCategory: rule.share * 100,
      percentOfSubsystem: (cost / subsystemTotal) * 100,
    })
  })

  // Calculate Non-Labor sub-areas
  const nonLaborRules = allocationRules.filter((r) => r.category === "Non-Labor")
  nonLaborRules.forEach((rule) => {
    const cost = subsystemData.nonLabor * rule.share
    result.push({
      subArea: rule.subArea,
      category: "Non-Labor",
      cost,
      percentOfCategory: rule.share * 100,
      percentOfSubsystem: (cost / subsystemTotal) * 100,
    })
  })

  return result
}

export const subsystemsWithComponents: SubsystemWithComponents[] = [
  {
    subsystem: "Fuselage",
    labor: 2.4,
    nonLabor: 0.9,
    subcomponents: [
      { name: "Forward Section", labor: 0.8, nonLabor: 0.3 },
      { name: "Center Section", labor: 0.9, nonLabor: 0.35 },
      { name: "Aft Section", labor: 0.7, nonLabor: 0.25 },
    ],
  },
  {
    subsystem: "Wing",
    labor: 3.4,
    nonLabor: 0.7,
    subcomponents: [
      { name: "Main Spar", labor: 1.2, nonLabor: 0.25 },
      { name: "Ribs", labor: 0.8, nonLabor: 0.15 },
      { name: "Skin Panels", labor: 0.6, nonLabor: 0.12 },
      { name: "Flaps", labor: 0.4, nonLabor: 0.08 },
      { name: "Ailerons", labor: 0.4, nonLabor: 0.1 },
    ],
  },
  {
    subsystem: "Avionics",
    labor: 2.6,
    nonLabor: 0.7,
    subcomponents: [
      { name: "Flight Control Computer", labor: 0.9, nonLabor: 0.25 },
      { name: "Navigation System", labor: 0.8, nonLabor: 0.2 },
      { name: "Communication System", labor: 0.6, nonLabor: 0.15 },
      { name: "Display Units", labor: 0.3, nonLabor: 0.1 },
    ],
  },
  {
    subsystem: "Landing Gear",
    labor: 2.4,
    nonLabor: 2.6,
    subcomponents: [
      { name: "Main Gear Struts", labor: 1.0, nonLabor: 1.2 },
      { name: "Nose Gear", labor: 0.7, nonLabor: 0.8 },
      { name: "Wheels & Brakes", labor: 0.4, nonLabor: 0.4 },
      { name: "Actuators", labor: 0.3, nonLabor: 0.2 },
    ],
  },
  {
    subsystem: "Tail Section",
    labor: 3.9,
    nonLabor: 3.5,
    subcomponents: [
      { name: "Vertical Stabilizer", labor: 1.5, nonLabor: 1.3 },
      { name: "Horizontal Stabilizer", labor: 1.4, nonLabor: 1.2 },
      { name: "Rudder", labor: 0.6, nonLabor: 0.6 },
      { name: "Elevator", labor: 0.4, nonLabor: 0.4 },
    ],
  },
  {
    subsystem: "Engine",
    labor: 3.2,
    nonLabor: 1.9,
    subcomponents: [
      { name: "Core Assembly", labor: 1.5, nonLabor: 0.9 },
      { name: "Fan Section", labor: 0.8, nonLabor: 0.5 },
      { name: "Turbine Blades", labor: 0.6, nonLabor: 0.3 },
      { name: "Exhaust System", labor: 0.3, nonLabor: 0.2 },
    ],
  },
  {
    subsystem: "Hydraulics",
    labor: 3.0,
    nonLabor: 3.0,
    subcomponents: [
      { name: "Hydraulic Pumps", labor: 1.2, nonLabor: 1.2 },
      { name: "Actuators", labor: 0.9, nonLabor: 0.9 },
      { name: "Fluid Lines", labor: 0.6, nonLabor: 0.6 },
      { name: "Reservoirs", labor: 0.3, nonLabor: 0.3 },
    ],
  },
  {
    subsystem: "Electrical",
    labor: 3.5,
    nonLabor: 1.5,
    subcomponents: [
      { name: "Wiring Harness", labor: 1.5, nonLabor: 0.6 },
      { name: "Power Distribution", labor: 0.9, nonLabor: 0.4 },
      { name: "Generators", labor: 0.7, nonLabor: 0.3 },
      { name: "Battery System", labor: 0.4, nonLabor: 0.2 },
    ],
  },
  {
    subsystem: "Fuel System",
    labor: 3.6,
    nonLabor: 1.9,
    subcomponents: [
      { name: "Fuel Tanks", labor: 1.4, nonLabor: 0.8 },
      { name: "Fuel Pumps", labor: 0.9, nonLabor: 0.5 },
      { name: "Fuel Lines", labor: 0.8, nonLabor: 0.4 },
      { name: "Fuel Management System", labor: 0.5, nonLabor: 0.2 },
    ],
  },
  {
    subsystem: "Cabin Interior",
    labor: 2.1,
    nonLabor: 3.2,
    subcomponents: [
      { name: "Seats", labor: 0.6, nonLabor: 1.2 },
      { name: "Overhead Bins", labor: 0.5, nonLabor: 0.8 },
      { name: "Galley", labor: 0.5, nonLabor: 0.7 },
      { name: "Lavatories", labor: 0.5, nonLabor: 0.5 },
    ],
  },
  {
    subsystem: "Cockpit",
    labor: 1.8,
    nonLabor: 0.5,
    subcomponents: [
      { name: "Instrument Panel", labor: 0.8, nonLabor: 0.2 },
      { name: "Control Yoke", labor: 0.5, nonLabor: 0.15 },
      { name: "Seats", labor: 0.3, nonLabor: 0.1 },
      { name: "Pedals", labor: 0.2, nonLabor: 0.05 },
    ],
  },
  {
    subsystem: "Navigation",
    labor: 0.9,
    nonLabor: 0.6,
    subcomponents: [
      { name: "GPS System", labor: 0.4, nonLabor: 0.25 },
      { name: "Inertial Reference", labor: 0.3, nonLabor: 0.2 },
      { name: "Radio Altimeter", labor: 0.2, nonLabor: 0.15 },
    ],
  },
  {
    subsystem: "Control Surfaces",
    labor: 1.2,
    nonLabor: 1.5,
    subcomponents: [
      { name: "Spoilers", labor: 0.5, nonLabor: 0.6 },
      { name: "Trim Tabs", labor: 0.4, nonLabor: 0.5 },
      { name: "Slats", labor: 0.3, nonLabor: 0.4 },
    ],
  },
  {
    subsystem: "APU",
    labor: 2.8,
    nonLabor: 2.4,
    subcomponents: [
      { name: "APU Core", labor: 1.5, nonLabor: 1.3 },
      { name: "Starter System", labor: 0.7, nonLabor: 0.6 },
      { name: "Exhaust System", labor: 0.6, nonLabor: 0.5 },
    ],
  },
  {
    subsystem: "Landing Lights",
    labor: 1.1,
    nonLabor: 3.2,
    subcomponents: [
      { name: "Nose Landing Light", labor: 0.4, nonLabor: 1.2 },
      { name: "Wing Landing Lights", labor: 0.5, nonLabor: 1.5 },
      { name: "Taxi Lights", labor: 0.2, nonLabor: 0.5 },
    ],
  },
]

export type BuildCostData = {
  buildNumber: number
  subsystem?: string // Make subsystem optional for backward compatibility
  current: number
  target: number
}

export type VarianceData = {
  buildNumber: number
  subsystem: string
  labor: number
  mixChange: number
  routingChange: number
  priceChange: number
  totalVariance: number
}

// Generate cost trend data for 100 builds with learning curve effect and dynamic target
export const buildCostData: BuildCostData[] = []
for (let i = 0; i < 100; i++) {
  const buildNumber = i + 1
  // Learning curve: cost decreases from 11.2M to 10.2M over 100 builds
  const baseCost = 10.2 + (11.2 - 10.2) * (1 - buildNumber / 100)
  const noise = Math.sin(buildNumber / 5) * 0.1 + Math.cos(buildNumber / 7) * 0.08
  const current = Number((baseCost + noise).toFixed(2))

  // Dynamic target that adjusts based on recent variance
  let target: number
  if (buildNumber === 1) {
    target = 9.9 // Initial target
  } else {
    // Get previous builds to calculate rolling average variance
    const lookbackWindow = Math.min(5, buildNumber - 1) // Look back 5 builds or less
    let recentVarianceSum = 0

    for (let j = Math.max(0, i - lookbackWindow); j < i; j++) {
      const prevBuild = buildCostData[j]
      recentVarianceSum += prevBuild.current - prevBuild.target
    }

    const avgRecentVariance = recentVarianceSum / lookbackWindow
    // Adjust target by 30% of the average recent variance
    const previousTarget = buildCostData[i - 1].target
    target = Number((previousTarget + avgRecentVariance * 0.3).toFixed(2))
  }

  buildCostData.push({
    buildNumber,
    current,
    target,
  })
}

export const subsystemBuildCostData: BuildCostData[] = []

// Fuselage data (100 builds)
for (let i = 0; i < 100; i++) {
  const buildNumber = i + 1
  const baseCost = 2.8 + (3.3 - 2.8) * (1 - buildNumber / 100)
  const noise = Math.sin(buildNumber / 6) * 0.05 + Math.cos(buildNumber / 8) * 0.03
  const current = Number((baseCost + noise).toFixed(2))

  let target: number
  if (buildNumber === 1) {
    target = 2.7
  } else {
    const lookbackWindow = Math.min(5, buildNumber - 1)
    let recentVarianceSum = 0

    for (let j = Math.max(0, i - lookbackWindow); j < i; j++) {
      const prevBuild = subsystemBuildCostData[j]
      recentVarianceSum += prevBuild.current - prevBuild.target
    }

    const avgRecentVariance = recentVarianceSum / lookbackWindow
    const previousTarget = subsystemBuildCostData[i - 1].target
    target = Number((previousTarget + avgRecentVariance * 0.3).toFixed(2))
  }

  subsystemBuildCostData.push({
    buildNumber,
    subsystem: "Fuselage",
    current,
    target,
  })
}

// Wing data (100 builds)
const fuselageLength = 100
for (let i = 0; i < 100; i++) {
  const buildNumber = i + 1
  const baseCost = 3.6 + (4.1 - 3.6) * (1 - buildNumber / 100)
  const noise = Math.sin(buildNumber / 5) * 0.06 + Math.cos(buildNumber / 7) * 0.04
  const current = Number((baseCost + noise).toFixed(2))

  let target: number
  if (buildNumber === 1) {
    target = 3.5
  } else {
    const lookbackWindow = Math.min(5, buildNumber - 1)
    let recentVarianceSum = 0

    for (let j = Math.max(0, i - lookbackWindow); j < i; j++) {
      const prevBuild = subsystemBuildCostData[fuselageLength + j]
      recentVarianceSum += prevBuild.current - prevBuild.target
    }

    const avgRecentVariance = recentVarianceSum / lookbackWindow
    const previousTarget = subsystemBuildCostData[fuselageLength + i - 1].target
    target = Number((previousTarget + avgRecentVariance * 0.3).toFixed(2))
  }

  subsystemBuildCostData.push({
    buildNumber,
    subsystem: "Wing",
    current,
    target,
  })
}

// Landing Gear data (100 builds)
const wingLength = 100
for (let i = 0; i < 100; i++) {
  const buildNumber = i + 1
  const baseCost = 4.5 + (5.0 - 4.5) * (1 - buildNumber / 100)
  const noise = Math.sin(buildNumber / 7) * 0.07 + Math.cos(buildNumber / 9) * 0.05
  const current = Number((baseCost + noise).toFixed(2))

  let target: number
  if (buildNumber === 1) {
    target = 4.3
  } else {
    const lookbackWindow = Math.min(5, buildNumber - 1)
    let recentVarianceSum = 0

    for (let j = Math.max(0, i - lookbackWindow); j < i; j++) {
      const prevBuild = subsystemBuildCostData[fuselageLength + wingLength + j]
      recentVarianceSum += prevBuild.current - prevBuild.target
    }

    const avgRecentVariance = recentVarianceSum / lookbackWindow
    const previousTarget = subsystemBuildCostData[fuselageLength + wingLength + i - 1].target
    target = Number((previousTarget + avgRecentVariance * 0.3).toFixed(2))
  }

  subsystemBuildCostData.push({
    buildNumber,
    subsystem: "Landing Gear",
    current,
    target,
  })
}

// Variance data for last 10 builds (91-100) for three subsystems
export const varianceData: VarianceData[] = [
  // Fuselage variance data (builds 91-100)
  {
    buildNumber: 91,
    subsystem: "Fuselage",
    labor: 0.15,
    mixChange: -0.05,
    routingChange: 0.08,
    priceChange: 0.12,
    totalVariance: 0.3,
  },
  {
    buildNumber: 92,
    subsystem: "Fuselage",
    labor: 0.12,
    mixChange: -0.03,
    routingChange: 0.06,
    priceChange: 0.1,
    totalVariance: 0.25,
  },
  {
    buildNumber: 93,
    subsystem: "Fuselage",
    labor: 0.1,
    mixChange: -0.02,
    routingChange: 0.05,
    priceChange: 0.08,
    totalVariance: 0.21,
  },
  {
    buildNumber: 94,
    subsystem: "Fuselage",
    labor: 0.08,
    mixChange: -0.01,
    routingChange: 0.04,
    priceChange: 0.07,
    totalVariance: 0.18,
  },
  {
    buildNumber: 95,
    subsystem: "Fuselage",
    labor: 0.07,
    mixChange: 0.0,
    routingChange: 0.03,
    priceChange: 0.06,
    totalVariance: 0.16,
  },
  {
    buildNumber: 96,
    subsystem: "Fuselage",
    labor: 0.06,
    mixChange: 0.01,
    routingChange: 0.02,
    priceChange: 0.05,
    totalVariance: 0.14,
  },
  {
    buildNumber: 97,
    subsystem: "Fuselage",
    labor: 0.05,
    mixChange: 0.01,
    routingChange: 0.02,
    priceChange: 0.04,
    totalVariance: 0.12,
  },
  {
    buildNumber: 98,
    subsystem: "Fuselage",
    labor: 0.04,
    mixChange: 0.02,
    routingChange: 0.01,
    priceChange: 0.03,
    totalVariance: 0.1,
  },
  {
    buildNumber: 99,
    subsystem: "Fuselage",
    labor: 0.03,
    mixChange: 0.02,
    routingChange: 0.01,
    priceChange: 0.02,
    totalVariance: 0.08,
  },
  {
    buildNumber: 100,
    subsystem: "Fuselage",
    labor: 0.02,
    mixChange: 0.02,
    routingChange: 0.0,
    priceChange: 0.02,
    totalVariance: 0.06,
  },

  // Wing variance data (builds 91-100)
  {
    buildNumber: 91,
    subsystem: "Wing",
    labor: 0.2,
    mixChange: -0.08,
    routingChange: 0.1,
    priceChange: 0.15,
    totalVariance: 0.37,
  },
  {
    buildNumber: 92,
    subsystem: "Wing",
    labor: 0.18,
    mixChange: -0.06,
    routingChange: 0.09,
    priceChange: 0.13,
    totalVariance: 0.34,
  },
  {
    buildNumber: 93,
    subsystem: "Wing",
    labor: 0.16,
    mixChange: -0.05,
    routingChange: 0.08,
    priceChange: 0.11,
    totalVariance: 0.3,
  },
  {
    buildNumber: 94,
    subsystem: "Wing",
    labor: 0.14,
    mixChange: -0.04,
    routingChange: 0.07,
    priceChange: 0.1,
    totalVariance: 0.27,
  },
  {
    buildNumber: 95,
    subsystem: "Wing",
    labor: 0.12,
    mixChange: -0.03,
    routingChange: 0.06,
    priceChange: 0.09,
    totalVariance: 0.24,
  },
  {
    buildNumber: 96,
    subsystem: "Wing",
    labor: 0.1,
    mixChange: -0.02,
    routingChange: 0.05,
    priceChange: 0.08,
    totalVariance: 0.21,
  },
  {
    buildNumber: 97,
    subsystem: "Wing",
    labor: 0.09,
    mixChange: -0.01,
    routingChange: 0.04,
    priceChange: 0.07,
    totalVariance: 0.19,
  },
  {
    buildNumber: 98,
    subsystem: "Wing",
    labor: 0.08,
    mixChange: 0.0,
    routingChange: 0.03,
    priceChange: 0.06,
    totalVariance: 0.17,
  },
  {
    buildNumber: 99,
    subsystem: "Wing",
    labor: 0.07,
    mixChange: 0.0,
    routingChange: 0.02,
    priceChange: 0.05,
    totalVariance: 0.14,
  },
  {
    buildNumber: 100,
    subsystem: "Wing",
    labor: 0.06,
    mixChange: 0.01,
    routingChange: 0.02,
    priceChange: 0.04,
    totalVariance: 0.13,
  },

  // Landing Gear variance data (builds 91-100)
  {
    buildNumber: 91,
    subsystem: "Landing Gear",
    labor: 0.18,
    mixChange: -0.06,
    routingChange: 0.09,
    priceChange: 0.14,
    totalVariance: 0.35,
  },
  {
    buildNumber: 92,
    subsystem: "Landing Gear",
    labor: 0.16,
    mixChange: -0.05,
    routingChange: 0.08,
    priceChange: 0.12,
    totalVariance: 0.31,
  },
  {
    buildNumber: 93,
    subsystem: "Landing Gear",
    labor: 0.14,
    mixChange: -0.04,
    routingChange: 0.07,
    priceChange: 0.11,
    totalVariance: 0.28,
  },
  {
    buildNumber: 94,
    subsystem: "Landing Gear",
    labor: 0.12,
    mixChange: -0.03,
    routingChange: 0.06,
    priceChange: 0.1,
    totalVariance: 0.25,
  },
  {
    buildNumber: 95,
    subsystem: "Landing Gear",
    labor: 0.11,
    mixChange: -0.02,
    routingChange: 0.05,
    priceChange: 0.09,
    totalVariance: 0.23,
  },
  {
    buildNumber: 96,
    subsystem: "Landing Gear",
    labor: 0.1,
    mixChange: -0.01,
    routingChange: 0.04,
    priceChange: 0.08,
    totalVariance: 0.21,
  },
  {
    buildNumber: 97,
    subsystem: "Landing Gear",
    labor: 0.09,
    mixChange: 0.0,
    routingChange: 0.04,
    priceChange: 0.07,
    totalVariance: 0.2,
  },
  {
    buildNumber: 98,
    subsystem: "Landing Gear",
    labor: 0.08,
    mixChange: 0.0,
    routingChange: 0.03,
    priceChange: 0.06,
    totalVariance: 0.17,
  },
  {
    buildNumber: 99,
    subsystem: "Landing Gear",
    labor: 0.07,
    mixChange: 0.01,
    routingChange: 0.02,
    priceChange: 0.05,
    totalVariance: 0.15,
  },
  {
    buildNumber: 100,
    subsystem: "Landing Gear",
    labor: 0.06,
    mixChange: 0.01,
    routingChange: 0.02,
    priceChange: 0.04,
    totalVariance: 0.13,
  },
]
