export type LaborOperation = {
  subsystem: string
  operation: string
  skillBand: string
  stdHoursPerUnit: number
  actualHoursPerUnit: number
  loadedRatePerHour: number
  overtimePct: number
  learningCurveSlope: number
  utilizationPct: number
  yieldPct: number
}

export type LaborStation = {
  subsystem: string
  stationId: string
  stationName: string
  taktTimeMin: number
  crewSize: number
  uptimePct: number
  bottleneckFlag: boolean
}

export type NonLaborCost = {
  subsystem: string
  category: string
  driver: string
  uom: string
  qtyPerUnit: number
  unitPrice: number
  scrapPct: number
  buyToFlyRatio: number
  vendor: string
  nadcap: string
}

export type Material = {
  material: string
  form: string
  spec: string
  unitPrice: number
  density: number
  sourceRegion: string
}

export type Vendor = {
  vendor: string
  category: string
  leadTimeDays: number
  onTimeDeliveryPct: number
  qualityPpm: number
}

export type DriverMetric = {
  driverType: "Labor" | "Non-Labor"
  operationCategory: string
  driver: string
  metric: string
  currentValue: number
  targetValue: number
  deltaVsTarget: number
  deltaPct: number
  costImpact: number
  sensitivity: number
  owner: string
  mitigationIdea: string
}

export type TimeTrendData = {
  unit: string
  laborHoursPerUnit: number
  avgRate: number
  materialPriceIndex: number
  scrapPct: number
  specialProcessCost: number
}

// Seed data for Wing subsystem
export const wingLaborOps: LaborOperation[] = [
  {
    subsystem: "Wing",
    operation: "Assembly",
    skillBand: "B",
    stdHoursPerUnit: 1.4,
    actualHoursPerUnit: 1.6,
    loadedRatePerHour: 95,
    overtimePct: 12,
    learningCurveSlope: 87,
    utilizationPct: 82,
    yieldPct: 94,
  },
  {
    subsystem: "Wing",
    operation: "Fastening",
    skillBand: "B",
    stdHoursPerUnit: 0.8,
    actualHoursPerUnit: 0.9,
    loadedRatePerHour: 85,
    overtimePct: 10,
    learningCurveSlope: 90,
    utilizationPct: 85,
    yieldPct: 96,
  },
  {
    subsystem: "Wing",
    operation: "Layup",
    skillBand: "A",
    stdHoursPerUnit: 0.7,
    actualHoursPerUnit: 0.8,
    loadedRatePerHour: 110,
    overtimePct: 8,
    learningCurveSlope: 85,
    utilizationPct: 88,
    yieldPct: 92,
  },
  {
    subsystem: "Wing",
    operation: "Trim/Drill",
    skillBand: "B",
    stdHoursPerUnit: 0.4,
    actualHoursPerUnit: 0.45,
    loadedRatePerHour: 90,
    overtimePct: 15,
    learningCurveSlope: 88,
    utilizationPct: 80,
    yieldPct: 95,
  },
  {
    subsystem: "Wing",
    operation: "Sealant/Adhesive",
    skillBand: "C",
    stdHoursPerUnit: 0.3,
    actualHoursPerUnit: 0.35,
    loadedRatePerHour: 75,
    overtimePct: 5,
    learningCurveSlope: 92,
    utilizationPct: 90,
    yieldPct: 97,
  },
  {
    subsystem: "Wing",
    operation: "NDT/Inspection",
    skillBand: "A",
    stdHoursPerUnit: 0.25,
    actualHoursPerUnit: 0.3,
    loadedRatePerHour: 100,
    overtimePct: 8,
    learningCurveSlope: 95,
    utilizationPct: 85,
    yieldPct: 98,
  },
  {
    subsystem: "Wing",
    operation: "Test",
    skillBand: "A",
    stdHoursPerUnit: 0.15,
    actualHoursPerUnit: 0.18,
    loadedRatePerHour: 105,
    overtimePct: 10,
    learningCurveSlope: 93,
    utilizationPct: 87,
    yieldPct: 99,
  },
  {
    subsystem: "Wing",
    operation: "Rework",
    skillBand: "B",
    stdHoursPerUnit: 0.15,
    actualHoursPerUnit: 0.2,
    loadedRatePerHour: 95,
    overtimePct: 20,
    learningCurveSlope: 80,
    utilizationPct: 75,
    yieldPct: 85,
  },
]

export const wingLaborStations: LaborStation[] = [
  {
    subsystem: "Wing",
    stationId: "WNG-010",
    stationName: "Spar Assembly",
    taktTimeMin: 180,
    crewSize: 4,
    uptimePct: 88,
    bottleneckFlag: true,
  },
  {
    subsystem: "Wing",
    stationId: "WNG-020",
    stationName: "Skin Layup",
    taktTimeMin: 240,
    crewSize: 3,
    uptimePct: 92,
    bottleneckFlag: false,
  },
  {
    subsystem: "Wing",
    stationId: "WNG-030",
    stationName: "Autoclave Cure",
    taktTimeMin: 360,
    crewSize: 2,
    uptimePct: 85,
    bottleneckFlag: true,
  },
  {
    subsystem: "Wing",
    stationId: "WNG-040",
    stationName: "Trim & Drill",
    taktTimeMin: 120,
    crewSize: 3,
    uptimePct: 90,
    bottleneckFlag: false,
  },
  {
    subsystem: "Wing",
    stationId: "WNG-050",
    stationName: "Final Assembly",
    taktTimeMin: 200,
    crewSize: 5,
    uptimePct: 87,
    bottleneckFlag: false,
  },
]

export const wingNonLaborCosts: NonLaborCost[] = [
  {
    subsystem: "Wing",
    category: "Raw Material",
    driver: "IM7/8552 Prepreg",
    uom: "kg",
    qtyPerUnit: 4.2,
    unitPrice: 120,
    scrapPct: 8,
    buyToFlyRatio: 1.7,
    vendor: "Hexcel Corp",
    nadcap: "Y",
  },
  {
    subsystem: "Wing",
    category: "Raw Material",
    driver: "7075-T6 Plate",
    uom: "kg",
    qtyPerUnit: 6.0,
    unitPrice: 32,
    scrapPct: 5,
    buyToFlyRatio: 2.5,
    vendor: "Alcoa",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Raw Material",
    driver: "Ti-6Al-4V Forging",
    uom: "kg",
    qtyPerUnit: 2.8,
    unitPrice: 85,
    scrapPct: 3,
    buyToFlyRatio: 1.4,
    vendor: "TIMET",
    nadcap: "Y",
  },
  {
    subsystem: "Wing",
    category: "Fasteners",
    driver: "Hi-Lok Set",
    uom: "ea",
    qtyPerUnit: 350,
    unitPrice: 0.85,
    scrapPct: 2,
    buyToFlyRatio: 1.0,
    vendor: "Alcoa Fasteners",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Fasteners",
    driver: "Rivets",
    uom: "ea",
    qtyPerUnit: 520,
    unitPrice: 0.12,
    scrapPct: 3,
    buyToFlyRatio: 1.0,
    vendor: "Cherry Aerospace",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Special Process",
    driver: "Autoclave Cure",
    uom: "cycle",
    qtyPerUnit: 1,
    unitPrice: 260,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "In-House",
    nadcap: "Y",
  },
  {
    subsystem: "Wing",
    category: "Special Process",
    driver: "PAA (Phosphoric Acid Anodize)",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 180,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Aerospace Finishing",
    nadcap: "Y",
  },
  {
    subsystem: "Wing",
    category: "Special Process",
    driver: "Primer/Topcoat",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 240,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "PPG Aerospace",
    nadcap: "Y",
  },
  {
    subsystem: "Wing",
    category: "Special Process",
    driver: "NDI/NDT Outsource",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 150,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Acuren",
    nadcap: "Y",
  },
  {
    subsystem: "Wing",
    category: "Purchased Part",
    driver: "Wing Actuator",
    uom: "ea",
    qtyPerUnit: 2,
    unitPrice: 4500,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Moog Aircraft",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "NRE/Tooling",
    driver: "Layup Mandrel",
    uom: "unit",
    qtyPerUnit: 0.02,
    unitPrice: 8500,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Tooling Unlimited",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Logistics/Packaging",
    driver: "Freight & Pack",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 320,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Expeditors",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Sub-Part",
    driver: "Leading Edge Rib Assembly",
    uom: "ea",
    qtyPerUnit: 8,
    unitPrice: 420,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "In-House",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Sub-Part",
    driver: "Trailing Edge Bracket",
    uom: "ea",
    qtyPerUnit: 12,
    unitPrice: 185,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "In-House",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Sub-Part",
    driver: "Spar Fitting (Upper)",
    uom: "ea",
    qtyPerUnit: 4,
    unitPrice: 680,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "In-House",
    nadcap: "N",
  },
  {
    subsystem: "Wing",
    category: "Sub-Part",
    driver: "Flap Track Assembly",
    uom: "ea",
    qtyPerUnit: 2,
    unitPrice: 1250,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "In-House",
    nadcap: "N",
  },
]

// Seed data for Fuselage subsystem
export const fuselageLaborOps: LaborOperation[] = [
  {
    subsystem: "Fuselage",
    operation: "Assembly",
    skillBand: "B",
    stdHoursPerUnit: 2.8,
    actualHoursPerUnit: 3.2,
    loadedRatePerHour: 95,
    overtimePct: 15,
    learningCurveSlope: 85,
    utilizationPct: 80,
    yieldPct: 92,
  },
  {
    subsystem: "Fuselage",
    operation: "Fastening",
    skillBand: "B",
    stdHoursPerUnit: 1.6,
    actualHoursPerUnit: 1.85,
    loadedRatePerHour: 85,
    overtimePct: 12,
    learningCurveSlope: 88,
    utilizationPct: 83,
    yieldPct: 94,
  },
  {
    subsystem: "Fuselage",
    operation: "Layup",
    skillBand: "A",
    stdHoursPerUnit: 0.9,
    actualHoursPerUnit: 1.05,
    loadedRatePerHour: 110,
    overtimePct: 10,
    learningCurveSlope: 84,
    utilizationPct: 86,
    yieldPct: 91,
  },
  {
    subsystem: "Fuselage",
    operation: "Trim/Drill",
    skillBand: "B",
    stdHoursPerUnit: 0.8,
    actualHoursPerUnit: 0.95,
    loadedRatePerHour: 90,
    overtimePct: 18,
    learningCurveSlope: 86,
    utilizationPct: 78,
    yieldPct: 93,
  },
  {
    subsystem: "Fuselage",
    operation: "Sealant/Adhesive",
    skillBand: "C",
    stdHoursPerUnit: 0.6,
    actualHoursPerUnit: 0.72,
    loadedRatePerHour: 75,
    overtimePct: 8,
    learningCurveSlope: 90,
    utilizationPct: 88,
    yieldPct: 96,
  },
  {
    subsystem: "Fuselage",
    operation: "NDT/Inspection",
    skillBand: "A",
    stdHoursPerUnit: 0.4,
    actualHoursPerUnit: 0.48,
    loadedRatePerHour: 100,
    overtimePct: 10,
    learningCurveSlope: 93,
    utilizationPct: 84,
    yieldPct: 97,
  },
  {
    subsystem: "Fuselage",
    operation: "Test",
    skillBand: "A",
    stdHoursPerUnit: 0.2,
    actualHoursPerUnit: 0.24,
    loadedRatePerHour: 105,
    overtimePct: 12,
    learningCurveSlope: 92,
    utilizationPct: 85,
    yieldPct: 98,
  },
  {
    subsystem: "Fuselage",
    operation: "Rework",
    skillBand: "B",
    stdHoursPerUnit: 0.25,
    actualHoursPerUnit: 0.35,
    loadedRatePerHour: 95,
    overtimePct: 22,
    learningCurveSlope: 78,
    utilizationPct: 72,
    yieldPct: 82,
  },
]

export const fuselageLaborStations: LaborStation[] = [
  {
    subsystem: "Fuselage",
    stationId: "FUS-010",
    stationName: "Frame Assembly",
    taktTimeMin: 240,
    crewSize: 6,
    uptimePct: 85,
    bottleneckFlag: true,
  },
  {
    subsystem: "Fuselage",
    stationId: "FUS-020",
    stationName: "Skin Layup",
    taktTimeMin: 300,
    crewSize: 4,
    uptimePct: 90,
    bottleneckFlag: false,
  },
  {
    subsystem: "Fuselage",
    stationId: "FUS-030",
    stationName: "Barrel Join",
    taktTimeMin: 420,
    crewSize: 8,
    uptimePct: 82,
    bottleneckFlag: true,
  },
  {
    subsystem: "Fuselage",
    stationId: "FUS-040",
    stationName: "Systems Install",
    taktTimeMin: 360,
    crewSize: 5,
    uptimePct: 88,
    bottleneckFlag: false,
  },
  {
    subsystem: "Fuselage",
    stationId: "FUS-050",
    stationName: "Final Assembly",
    taktTimeMin: 280,
    crewSize: 7,
    uptimePct: 86,
    bottleneckFlag: false,
  },
]

export const fuselageNonLaborCosts: NonLaborCost[] = [
  {
    subsystem: "Fuselage",
    category: "Raw Material",
    driver: "IM7/8552 Prepreg",
    uom: "kg",
    qtyPerUnit: 8.5,
    unitPrice: 120,
    scrapPct: 10,
    buyToFlyRatio: 1.9,
    vendor: "Hexcel Corp",
    nadcap: "Y",
  },
  {
    subsystem: "Fuselage",
    category: "Raw Material",
    driver: "7075-T6 Plate",
    uom: "kg",
    qtyPerUnit: 12.0,
    unitPrice: 32,
    scrapPct: 6,
    buyToFlyRatio: 2.8,
    vendor: "Alcoa",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "Raw Material",
    driver: "2024-T3 Sheet",
    uom: "kg",
    qtyPerUnit: 15.0,
    unitPrice: 28,
    scrapPct: 5,
    buyToFlyRatio: 2.2,
    vendor: "Alcoa",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "Fasteners",
    driver: "Hi-Lok Set",
    uom: "ea",
    qtyPerUnit: 850,
    unitPrice: 0.85,
    scrapPct: 2,
    buyToFlyRatio: 1.0,
    vendor: "Alcoa Fasteners",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "Fasteners",
    driver: "Rivets",
    uom: "ea",
    qtyPerUnit: 1200,
    unitPrice: 0.12,
    scrapPct: 3,
    buyToFlyRatio: 1.0,
    vendor: "Cherry Aerospace",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "Special Process",
    driver: "Autoclave Cure",
    uom: "cycle",
    qtyPerUnit: 2,
    unitPrice: 260,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "In-House",
    nadcap: "Y",
  },
  {
    subsystem: "Fuselage",
    category: "Special Process",
    driver: "PAA (Phosphoric Acid Anodize)",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 220,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Aerospace Finishing",
    nadcap: "Y",
  },
  {
    subsystem: "Fuselage",
    category: "Special Process",
    driver: "Primer/Topcoat",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 380,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "PPG Aerospace",
    nadcap: "Y",
  },
  {
    subsystem: "Fuselage",
    category: "Purchased Part",
    driver: "Door Assembly",
    uom: "ea",
    qtyPerUnit: 3,
    unitPrice: 8500,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Triumph Group",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "Purchased Part",
    driver: "Window Assembly",
    uom: "ea",
    qtyPerUnit: 12,
    unitPrice: 2200,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "PPG Aerospace",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "NRE/Tooling",
    driver: "Barrel Jig",
    uom: "unit",
    qtyPerUnit: 0.015,
    unitPrice: 12000,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Tooling Unlimited",
    nadcap: "N",
  },
  {
    subsystem: "Fuselage",
    category: "Logistics/Packaging",
    driver: "Freight & Pack",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 480,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Expeditors",
    nadcap: "N",
  },
]

// Seed data for Landing Gear subsystem
export const landingGearLaborOps: LaborOperation[] = [
  {
    subsystem: "Landing Gear",
    operation: "Assembly",
    skillBand: "A",
    stdHoursPerUnit: 1.2,
    actualHoursPerUnit: 1.4,
    loadedRatePerHour: 105,
    overtimePct: 10,
    learningCurveSlope: 89,
    utilizationPct: 85,
    yieldPct: 95,
  },
  {
    subsystem: "Landing Gear",
    operation: "Fastening",
    skillBand: "B",
    stdHoursPerUnit: 0.6,
    actualHoursPerUnit: 0.7,
    loadedRatePerHour: 85,
    overtimePct: 8,
    learningCurveSlope: 91,
    utilizationPct: 87,
    yieldPct: 97,
  },
  {
    subsystem: "Landing Gear",
    operation: "Trim/Drill",
    skillBand: "A",
    stdHoursPerUnit: 0.5,
    actualHoursPerUnit: 0.58,
    loadedRatePerHour: 95,
    overtimePct: 12,
    learningCurveSlope: 88,
    utilizationPct: 82,
    yieldPct: 94,
  },
  {
    subsystem: "Landing Gear",
    operation: "NDT/Inspection",
    skillBand: "A",
    stdHoursPerUnit: 0.45,
    actualHoursPerUnit: 0.55,
    loadedRatePerHour: 100,
    overtimePct: 6,
    learningCurveSlope: 94,
    utilizationPct: 88,
    yieldPct: 99,
  },
  {
    subsystem: "Landing Gear",
    operation: "Test",
    skillBand: "A",
    stdHoursPerUnit: 0.35,
    actualHoursPerUnit: 0.42,
    loadedRatePerHour: 105,
    overtimePct: 8,
    learningCurveSlope: 92,
    utilizationPct: 86,
    yieldPct: 99,
  },
  {
    subsystem: "Landing Gear",
    operation: "Rework",
    skillBand: "A",
    stdHoursPerUnit: 0.1,
    actualHoursPerUnit: 0.15,
    loadedRatePerHour: 100,
    overtimePct: 15,
    learningCurveSlope: 82,
    utilizationPct: 78,
    yieldPct: 88,
  },
]

export const landingGearLaborStations: LaborStation[] = [
  {
    subsystem: "Landing Gear",
    stationId: "LG-010",
    stationName: "Strut Assembly",
    taktTimeMin: 150,
    crewSize: 3,
    uptimePct: 92,
    bottleneckFlag: false,
  },
  {
    subsystem: "Landing Gear",
    stationId: "LG-020",
    stationName: "Actuator Install",
    taktTimeMin: 120,
    crewSize: 2,
    uptimePct: 94,
    bottleneckFlag: false,
  },
  {
    subsystem: "Landing Gear",
    stationId: "LG-030",
    stationName: "Wheel/Brake Assembly",
    taktTimeMin: 180,
    crewSize: 4,
    uptimePct: 88,
    bottleneckFlag: true,
  },
  {
    subsystem: "Landing Gear",
    stationId: "LG-040",
    stationName: "Hydraulic Test",
    taktTimeMin: 90,
    crewSize: 2,
    uptimePct: 95,
    bottleneckFlag: false,
  },
  {
    subsystem: "Landing Gear",
    stationId: "LG-050",
    stationName: "Final Inspection",
    taktTimeMin: 60,
    crewSize: 2,
    uptimePct: 96,
    bottleneckFlag: false,
  },
]

export const landingGearNonLaborCosts: NonLaborCost[] = [
  {
    subsystem: "Landing Gear",
    category: "Raw Material",
    driver: "Ti-6Al-4V Forging",
    uom: "kg",
    qtyPerUnit: 8.5,
    unitPrice: 85,
    scrapPct: 4,
    buyToFlyRatio: 1.6,
    vendor: "TIMET",
    nadcap: "Y",
  },
  {
    subsystem: "Landing Gear",
    category: "Raw Material",
    driver: "300M Steel Bar",
    uom: "kg",
    qtyPerUnit: 12.0,
    unitPrice: 45,
    scrapPct: 3,
    buyToFlyRatio: 1.8,
    vendor: "Carpenter Tech",
    nadcap: "Y",
  },
  {
    subsystem: "Landing Gear",
    category: "Fasteners",
    driver: "Hi-Lok Set",
    uom: "ea",
    qtyPerUnit: 180,
    unitPrice: 0.85,
    scrapPct: 2,
    buyToFlyRatio: 1.0,
    vendor: "Alcoa Fasteners",
    nadcap: "N",
  },
  {
    subsystem: "Landing Gear",
    category: "Special Process",
    driver: "Heat Treat",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 420,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Bodycote",
    nadcap: "Y",
  },
  {
    subsystem: "Landing Gear",
    category: "Special Process",
    driver: "Chrome Plating",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 580,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Pioneer Metal Finishing",
    nadcap: "Y",
  },
  {
    subsystem: "Landing Gear",
    category: "Special Process",
    driver: "NDI/NDT Outsource",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 280,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Acuren",
    nadcap: "Y",
  },
  {
    subsystem: "Landing Gear",
    category: "Purchased Part",
    driver: "Main Strut",
    uom: "ea",
    qtyPerUnit: 2,
    unitPrice: 18500,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Safran Landing Systems",
    nadcap: "N",
  },
  {
    subsystem: "Landing Gear",
    category: "Purchased Part",
    driver: "Actuator Assembly",
    uom: "ea",
    qtyPerUnit: 4,
    unitPrice: 6200,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Moog Aircraft",
    nadcap: "N",
  },
  {
    subsystem: "Landing Gear",
    category: "Purchased Part",
    driver: "Wheel/Brake Assembly",
    uom: "ea",
    qtyPerUnit: 4,
    unitPrice: 8900,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Collins Aerospace",
    nadcap: "N",
  },
  {
    subsystem: "Landing Gear",
    category: "NRE/Tooling",
    driver: "Assembly Fixture",
    uom: "unit",
    qtyPerUnit: 0.01,
    unitPrice: 15000,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Tooling Unlimited",
    nadcap: "N",
  },
  {
    subsystem: "Landing Gear",
    category: "Logistics/Packaging",
    driver: "Freight & Pack",
    uom: "unit",
    qtyPerUnit: 1,
    unitPrice: 280,
    scrapPct: 0,
    buyToFlyRatio: 1.0,
    vendor: "Expeditors",
    nadcap: "N",
  },
]

export const materials: Material[] = [
  {
    material: "IM7/8552",
    form: "Prepreg Tape",
    spec: "AMS 3895",
    unitPrice: 120,
    density: 1.58,
    sourceRegion: "USA",
  },
  {
    material: "7075-T6",
    form: "Plate",
    spec: "AMS 4045",
    unitPrice: 32,
    density: 2.81,
    sourceRegion: "USA",
  },
  {
    material: "Ti-6Al-4V",
    form: "Forging",
    spec: "AMS 4928",
    unitPrice: 85,
    density: 4.43,
    sourceRegion: "USA",
  },
  {
    material: "2024-T3",
    form: "Sheet",
    spec: "AMS 4037",
    unitPrice: 28,
    density: 2.78,
    sourceRegion: "USA",
  },
  {
    material: "Honeycomb Core",
    form: "Hex Cell",
    spec: "AMS 4056",
    unitPrice: 95,
    density: 0.08,
    sourceRegion: "Europe",
  },
]

export const vendors: Vendor[] = [
  { vendor: "Hexcel Corp", category: "Raw Material", leadTimeDays: 90, onTimeDeliveryPct: 94, qualityPpm: 150 },
  { vendor: "Alcoa", category: "Raw Material", leadTimeDays: 60, onTimeDeliveryPct: 96, qualityPpm: 80 },
  { vendor: "TIMET", category: "Raw Material", leadTimeDays: 120, onTimeDeliveryPct: 92, qualityPpm: 120 },
  { vendor: "Alcoa Fasteners", category: "Fasteners", leadTimeDays: 45, onTimeDeliveryPct: 98, qualityPpm: 50 },
  { vendor: "Cherry Aerospace", category: "Fasteners", leadTimeDays: 30, onTimeDeliveryPct: 97, qualityPpm: 60 },
  {
    vendor: "Aerospace Finishing",
    category: "Special Process",
    leadTimeDays: 14,
    onTimeDeliveryPct: 95,
    qualityPpm: 200,
  },
  { vendor: "PPG Aerospace", category: "Special Process", leadTimeDays: 21, onTimeDeliveryPct: 93, qualityPpm: 180 },
  { vendor: "Acuren", category: "Special Process", leadTimeDays: 10, onTimeDeliveryPct: 96, qualityPpm: 100 },
  { vendor: "Moog Aircraft", category: "Purchased Part", leadTimeDays: 180, onTimeDeliveryPct: 90, qualityPpm: 250 },
  {
    vendor: "Tooling Unlimited",
    category: "NRE/Tooling",
    leadTimeDays: 240,
    onTimeDeliveryPct: 88,
    qualityPpm: 500,
  },
  {
    vendor: "Expeditors",
    category: "Logistics/Packaging",
    leadTimeDays: 7,
    onTimeDeliveryPct: 99,
    qualityPpm: 50,
  },
  {
    vendor: "Safran Landing Systems",
    category: "Purchased Part",
    leadTimeDays: 180,
    onTimeDeliveryPct: 90,
    qualityPpm: 250,
  },
  {
    vendor: "Collins Aerospace",
    category: "Purchased Part",
    leadTimeDays: 180,
    onTimeDeliveryPct: 90,
    qualityPpm: 250,
  },
  { vendor: "Bodycote", category: "Special Process", leadTimeDays: 14, onTimeDeliveryPct: 95, qualityPpm: 200 },
  {
    vendor: "Pioneer Metal Finishing",
    category: "Special Process",
    leadTimeDays: 21,
    onTimeDeliveryPct: 93,
    qualityPpm: 180,
  },
  { vendor: "Triumph Group", category: "Purchased Part", leadTimeDays: 180, onTimeDeliveryPct: 90, qualityPpm: 250 },
  { vendor: "Carpenter Tech", category: "Raw Material", leadTimeDays: 120, onTimeDeliveryPct: 92, qualityPpm: 120 },
]

// Helper function to get data by subsystem
export const getSubsystemData = (subsystem: string) => {
  switch (subsystem) {
    case "Wing":
      return {
        laborOps: wingLaborOps,
        laborStations: wingLaborStations,
        nonLaborCosts: wingNonLaborCosts,
      }
    case "Fuselage":
      return {
        laborOps: fuselageLaborOps,
        laborStations: fuselageLaborStations,
        nonLaborCosts: fuselageNonLaborCosts,
      }
    case "Landing Gear":
      return {
        laborOps: landingGearLaborOps,
        laborStations: landingGearLaborStations,
        nonLaborCosts: landingGearNonLaborCosts,
      }
    default:
      return null
  }
}

// Generate synthetic time trend data (last 12 units)
export const generateTimeTrendData = (): TimeTrendData[] => {
  const units = []

  for (let i = 1; i <= 12; i++) {
    // Simulate learning curve effect - costs decrease as more units are built
    const learningFactor = Math.pow(i, Math.log(0.87) / Math.log(2)) // 87% learning curve
    const progress = (i - 1) / 11

    units.push({
      unit: `Unit ${i}`,
      // Labor hours decrease with learning curve
      laborHoursPerUnit: 5.2 * learningFactor + Math.random() * 0.15,
      // Rates increase slightly over time
      avgRate: 92 + progress * 3 + Math.random() * 2,
      // Material prices fluctuate
      materialPriceIndex: 100 + Math.sin(i * 0.5) * 5 + Math.random() * 2,
      // Scrap improves with experience
      scrapPct: 9 - progress * 3 + Math.random() * 0.8,
      // Special process costs decrease with volume
      specialProcessCost: 900 - progress * 80 + Math.random() * 25,
    })
  }

  return units
}

// Calculate labor cost for an operation
export const calculateLaborCost = (op: LaborOperation): number => {
  return op.actualHoursPerUnit * op.loadedRatePerHour * (1 + op.overtimePct / 100)
}

// Calculate non-labor extended cost
export const calculateNonLaborCost = (item: NonLaborCost): number => {
  const baseQty = item.qtyPerUnit * item.buyToFlyRatio
  return baseQty * item.unitPrice * (1 + item.scrapPct / 100)
}

// Calculate total labor cost for subsystem
export const calculateTotalLaborCost = (ops: LaborOperation[]): number => {
  return ops.reduce((sum, op) => sum + calculateLaborCost(op), 0) / 1000 // Convert to $M
}

// Calculate total non-labor cost for subsystem
export const calculateTotalNonLaborCost = (items: NonLaborCost[]): number => {
  return items.reduce((sum, item) => sum + calculateNonLaborCost(item), 0) / 1000 // Convert to $M
}

// Generate driver metrics table
export const generateDriverMetrics = (laborOps: LaborOperation[], nonLaborCosts: NonLaborCost[]): DriverMetric[] => {
  const metrics: DriverMetric[] = []

  // Labor driver metrics
  laborOps.forEach((op) => {
    const cost = calculateLaborCost(op)
    const delta = op.actualHoursPerUnit - op.stdHoursPerUnit
    const deltaPct = (delta / op.stdHoursPerUnit) * 100
    const costImpact = delta * op.loadedRatePerHour

    metrics.push({
      driverType: "Labor",
      operationCategory: op.operation,
      driver: "Hours/Unit",
      metric: "hr/unit",
      currentValue: op.actualHoursPerUnit,
      targetValue: op.stdHoursPerUnit,
      deltaVsTarget: delta,
      deltaPct,
      costImpact: costImpact / 1000, // Convert to $K
      sensitivity: (op.loadedRatePerHour * 0.01) / 1000, // Cost per 1% change
      owner: "Manufacturing Eng.",
      mitigationIdea: delta > 0 ? "Improve work instructions, reduce setup time" : "Maintain current process",
    })

    // Overtime metric
    if (op.overtimePct > 5) {
      metrics.push({
        driverType: "Labor",
        operationCategory: op.operation,
        driver: "Overtime %",
        metric: "%",
        currentValue: op.overtimePct,
        targetValue: 5,
        deltaVsTarget: op.overtimePct - 5,
        deltaPct: ((op.overtimePct - 5) / 5) * 100,
        costImpact: (cost * (op.overtimePct / 100)) / 1000,
        sensitivity: (cost * 0.01) / 1000,
        owner: "Production Planning",
        mitigationIdea: "Balance workload, hire additional staff",
      })
    }

    // Yield metric
    if (op.yieldPct < 98) {
      const reworkPct = 100 - op.yieldPct
      metrics.push({
        driverType: "Labor",
        operationCategory: op.operation,
        driver: "First-Pass Yield",
        metric: "%",
        currentValue: op.yieldPct,
        targetValue: 98,
        deltaVsTarget: op.yieldPct - 98,
        deltaPct: ((op.yieldPct - 98) / 98) * 100,
        costImpact: (cost * (reworkPct / 100)) / 1000,
        sensitivity: (cost * 0.01) / 1000,
        owner: "Quality",
        mitigationIdea: "Root cause analysis, process improvements",
      })
    }
  })

  // Non-labor driver metrics
  nonLaborCosts.forEach((item) => {
    const cost = calculateNonLaborCost(item)

    // Scrap metric
    if (item.scrapPct > 2) {
      const targetScrap = 2
      const delta = item.scrapPct - targetScrap
      metrics.push({
        driverType: "Non-Labor",
        operationCategory: item.category,
        driver: `${item.driver} - Scrap`,
        metric: "%",
        currentValue: item.scrapPct,
        targetValue: targetScrap,
        deltaVsTarget: delta,
        deltaPct: (delta / targetScrap) * 100,
        costImpact: (item.qtyPerUnit * item.unitPrice * (delta / 100)) / 1000,
        sensitivity: (item.qtyPerUnit * item.unitPrice * 0.01) / 1000,
        owner: "Quality / Supply Chain",
        mitigationIdea: "Improve handling, supplier quality",
      })
    }

    // Buy-to-fly metric for materials
    if (item.buyToFlyRatio > 1.2) {
      const targetBTF = 1.2
      const delta = item.buyToFlyRatio - targetBTF
      metrics.push({
        driverType: "Non-Labor",
        operationCategory: item.category,
        driver: `${item.driver} - Buy-to-Fly`,
        metric: "ratio",
        currentValue: item.buyToFlyRatio,
        targetValue: targetBTF,
        deltaVsTarget: delta,
        deltaPct: (delta / targetBTF) * 100,
        costImpact: (item.qtyPerUnit * item.unitPrice * delta) / 1000,
        sensitivity: (item.qtyPerUnit * item.unitPrice * 0.01) / 1000,
        owner: "Manufacturing Eng.",
        mitigationIdea: "Optimize nesting, near-net-shape procurement",
      })
    }

    // Unit price opportunities
    if (item.unitPrice > 50 && item.category === "Raw Material") {
      metrics.push({
        driverType: "Non-Labor",
        operationCategory: item.category,
        driver: `${item.driver} - Unit Price`,
        metric: "$/unit",
        currentValue: item.unitPrice,
        targetValue: item.unitPrice * 0.95, // 5% reduction target
        deltaVsTarget: item.unitPrice * 0.05,
        deltaPct: 5,
        costImpact: (item.qtyPerUnit * item.unitPrice * 0.05) / 1000,
        sensitivity: (item.qtyPerUnit * 0.01) / 1000,
        owner: "Supply Chain",
        mitigationIdea: "Negotiate volume discounts, alternative suppliers",
      })
    }
  })

  return metrics.sort((a, b) => Math.abs(b.costImpact) - Math.abs(a.costImpact))
}

// Calculate waterfall data
export type WaterfallBar = {
  label: string
  value: number
  isTotal?: boolean
  subtitle?: string
}

export const calculateWaterfallData = (
  laborOps: LaborOperation[],
  nonLaborCosts: NonLaborCost[],
  priorUnitCost: number,
): WaterfallBar[] => {
  const currentCost = calculateTotalLaborCost(laborOps) + calculateTotalNonLaborCost(nonLaborCosts)

  // Calculate individual impacts (simplified for demo)
  const totalDelta = currentCost - priorUnitCost

  const bars: WaterfallBar[] = [
    { label: "Prior Unit Cost", value: priorUnitCost, isTotal: true },
    {
      label: "Material Price",
      value: totalDelta * 0.25,
      subtitle: "IM7 +$8/kg, Ti +$3/kg",
    },
    {
      label: "Learning/Hours",
      value: totalDelta * 0.35,
      subtitle: "+0.6 hr/unit vs std",
    },
    {
      label: "Overtime",
      value: totalDelta * 0.15,
      subtitle: "12% avg OT premium",
    },
    {
      label: "Yield/Scrap",
      value: totalDelta * 0.15,
      subtitle: "Scrap +3%, BTF +0.2x",
    },
    {
      label: "Special Processes",
      value: totalDelta * 0.1,
      subtitle: "Autoclave +$20/cycle",
    },
    { label: "Current Unit Cost", value: currentCost, isTotal: true },
  ]

  return bars
}
