// Second-level drilldown data structures and seed data

export type LaborOpDetail = {
  subsystem: string
  subsystemSlug: string
  operation: string
  operationSlug: string
  lineCell: string
  stationId: string
  shift: string
  crewSize: number
  stdHrsPerUnit: number
  actualHrsPerUnit: number
  loadedRatePerHr: number
  overtimePct: number
  uptimePct: number
  taktMin: number | null
  cycleMin: number | null
  bottleneckFlag: boolean
  fpyPct: number
  reworkHrPct: number
  setupMinPerLot: number
  changeoverMin: number
  comments: string
}

export type PurchasedPartDetail = {
  subsystem: string
  subsystemSlug: string
  partNo: string
  partName: string
  supplier: string
  countryOfOrigin: string
  currency: string
  unitPrice: number
  qtyPerUnit: number
  moq: number
  leadTimeDays: number
  onTimeDeliveryPct: number
  qualityPpm: number
  soleSource: boolean
  soleSourceJustification: string
  shouldCost: number
  approvedVendors: number // Number of approved vendors for this part
  complexityFactor: number // 1-5 scale: 1=simple, 5=very complex
}

export type RawMaterialDetail = {
  subsystem: string
  subsystemSlug: string
  materialSpec: string
  form: string
  supplier: string
  region: string
  uom: string
  unitPrice: number
  qtyPerUnit: number
  buyToFlyRatio: number
  scrapPct: number
  nadcap: boolean
}

export type SpecialProcessDetail = {
  subsystem: string
  subsystemSlug: string
  process: string
  inHouse: boolean
  vendor: string | null
  ratePerCycle: number
  cyclesPerUnit: number
  queueHr: number
  touchHr: number
  lotSize: number
  nadcap: boolean
}

export type FastenerDetail = {
  subsystem: string
  family: string
  size: string
  coating: string
  supplier: string
  countryOfOrigin: string
  qty: number
  unitPrice: number
}

export type LogisticsDetail = {
  subsystem: string
  mode: string
  incoterm: string
  origin: string
  destination: string
  distanceKm: number
  weightKg: number
  costPerUnit: number
  carbonKgCo2e: number
}

export type NREToolingDetail = {
  subsystem: string
  subsystemSlug: string
  toolId: string
  description: string
  capitalCost: number
  lifeUnits: number
  unitsBuiltToDate: number
  amortizationPerUnit: number
  maintenancePerUnit: number
}

export type SubPartDetail = {
  subsystem: string
  subsystemSlug: string
  partNo: string
  partName: string
  qtyPerUnit: number
  internalLeadTimeDays: number
  priceToBuild: number
  partOwner: string
}

// Wing subsystem seed data
export const wingLaborOpDetails: LaborOpDetail[] = [
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "Line A",
    stationId: "STA-10",
    shift: "Shift 1",
    crewSize: 6,
    stdHrsPerUnit: 1.6,
    actualHrsPerUnit: 1.82,
    loadedRatePerHr: 95,
    overtimePct: 10,
    uptimePct: 92,
    taktMin: 12,
    cycleMin: 13,
    bottleneckFlag: true,
    fpyPct: 95,
    reworkHrPct: 3,
    setupMinPerLot: 18,
    changeoverMin: 6,
    comments: "Torque audit focus",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "Line B",
    stationId: "STA-12",
    shift: "Shift 2",
    crewSize: 5,
    stdHrsPerUnit: 1.6,
    actualHrsPerUnit: 1.58,
    loadedRatePerHr: 95,
    overtimePct: 8,
    uptimePct: 90,
    taktMin: 12,
    cycleMin: 11,
    bottleneckFlag: false,
    fpyPct: 96,
    reworkHrPct: 2,
    setupMinPerLot: 12,
    changeoverMin: 5,
    comments: "Kitting improved",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Layup",
    operationSlug: "layup",
    lineCell: "Cell 1",
    stationId: "LY-01",
    shift: "Shift 1",
    crewSize: 3,
    stdHrsPerUnit: 0.8,
    actualHrsPerUnit: 0.9,
    loadedRatePerHr: 110,
    overtimePct: 12,
    uptimePct: 88,
    taktMin: 20,
    cycleMin: 22,
    bottleneckFlag: true,
    fpyPct: 94,
    reworkHrPct: 4,
    setupMinPerLot: 25,
    changeoverMin: 10,
    comments: "Ply kit accuracy 96%",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Fastening",
    operationSlug: "fastening",
    lineCell: "Line A",
    stationId: "FA-20",
    shift: "Shift 1",
    crewSize: 4,
    stdHrsPerUnit: 0.9,
    actualHrsPerUnit: 0.88,
    loadedRatePerHr: 85,
    overtimePct: 5,
    uptimePct: 94,
    taktMin: 10,
    cycleMin: 9,
    bottleneckFlag: false,
    fpyPct: 98,
    reworkHrPct: 1,
    setupMinPerLot: 8,
    changeoverMin: 4,
    comments: "Hi-Lok mix",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Trim/Drill",
    operationSlug: "trim-drill",
    lineCell: "Cell 2",
    stationId: "TD-07",
    shift: "Shift 1",
    crewSize: 2,
    stdHrsPerUnit: 0.55,
    actualHrsPerUnit: 0.62,
    loadedRatePerHr: 90,
    overtimePct: 0,
    uptimePct: 95,
    taktMin: 8,
    cycleMin: 9,
    bottleneckFlag: false,
    fpyPct: 99,
    reworkHrPct: 0,
    setupMinPerLot: 6,
    changeoverMin: 2,
    comments: "Tool change delays",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "NDT/Inspection",
    operationSlug: "ndt-inspection",
    lineCell: "Bay 1",
    stationId: "ND-03",
    shift: "Shift 1",
    crewSize: 2,
    stdHrsPerUnit: 0.3,
    actualHrsPerUnit: 0.31,
    loadedRatePerHr: 100,
    overtimePct: 0,
    uptimePct: 96,
    taktMin: 15,
    cycleMin: 15,
    bottleneckFlag: false,
    fpyPct: 99.5,
    reworkHrPct: 0,
    setupMinPerLot: 10,
    changeoverMin: 5,
    comments: "UT focus",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Sealant/Adhesive",
    operationSlug: "sealant-adhesive",
    lineCell: "Line B",
    stationId: "SA-04",
    shift: "Shift 2",
    crewSize: 2,
    stdHrsPerUnit: 0.35,
    actualHrsPerUnit: 0.42,
    loadedRatePerHr: 98,
    overtimePct: 10,
    uptimePct: 93,
    taktMin: 9,
    cycleMin: 10,
    bottleneckFlag: false,
    fpyPct: 97,
    reworkHrPct: 2,
    setupMinPerLot: 7,
    changeoverMin: 3,
    comments: "Mask/unmask heavy",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Test",
    operationSlug: "test",
    lineCell: "Bench 1",
    stationId: "TE-01",
    shift: "Shift 1",
    crewSize: 1,
    stdHrsPerUnit: 0.25,
    actualHrsPerUnit: 0.28,
    loadedRatePerHr: 100,
    overtimePct: 0,
    uptimePct: 98,
    taktMin: 20,
    cycleMin: 22,
    bottleneckFlag: false,
    fpyPct: 98,
    reworkHrPct: 0,
    setupMinPerLot: 5,
    changeoverMin: 2,
    comments: "Functional test",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    operation: "Rework/Repair",
    operationSlug: "rework-repair",
    lineCell: "Cell R",
    stationId: "RW-01",
    shift: "Shift 1",
    crewSize: 1,
    stdHrsPerUnit: 0.2,
    actualHrsPerUnit: 0.24,
    loadedRatePerHr: 95,
    overtimePct: 0,
    uptimePct: 92,
    taktMin: null,
    cycleMin: null,
    bottleneckFlag: false,
    fpyPct: 90,
    reworkHrPct: 24,
    setupMinPerLot: 0,
    changeoverMin: 0,
    comments: "Sealant defects",
  },
]

export const wingPurchasedPartDetails: PurchasedPartDetail[] = [
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "WP-001",
    partName: "Flap Actuator",
    supplier: "Moog",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 3200,
    qtyPerUnit: 2,
    moq: 10,
    leadTimeDays: 60,
    onTimeDeliveryPct: 94,
    qualityPpm: 180,
    soleSource: true,
    soleSourceJustification: "Proprietary control",
    shouldCost: 2800,
    approvedVendors: 1,
    complexityFactor: 5,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "WP-017",
    partName: "Angle Sensor",
    supplier: "TT Electronics",
    countryOfOrigin: "UK",
    currency: "GBP",
    unitPrice: 145,
    qtyPerUnit: 4,
    moq: 200,
    leadTimeDays: 45,
    onTimeDeliveryPct: 96,
    qualityPpm: 120,
    soleSource: false,
    soleSourceJustification: "Dual source available",
    shouldCost: 130,
    approvedVendors: 2,
    complexityFactor: 3,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "WP-042",
    partName: "Hydraulic Pump",
    supplier: "Eaton",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 1800,
    qtyPerUnit: 1,
    moq: 5,
    leadTimeDays: 75,
    onTimeDeliveryPct: 92,
    qualityPpm: 220,
    soleSource: true,
    soleSourceJustification: "Interface spec lock-in",
    shouldCost: 1650,
    approvedVendors: 1,
    complexityFactor: 4,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "WP-071",
    partName: "#10-32 Screw",
    supplier: "Bolt Supply Co.",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: .2,
    qtyPerUnit: 576,
    moq: 5,
    leadTimeDays: 1,
    onTimeDeliveryPct: 98,
    qualityPpm: 220,
    soleSource: false,
    soleSourceJustification: "N/A",
    shouldCost: .1,
    approvedVendors: 9,
    complexityFactor: 1,
  },
]

export const wingRawMaterialDetails: RawMaterialDetail[] = [
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    materialSpec: "7075-T6",
    form: "Plate",
    supplier: "Kaiser",
    region: "NA",
    uom: "kg",
    unitPrice: 32,
    qtyPerUnit: 6.0,
    buyToFlyRatio: 2.5,
    scrapPct: 6,
    nadcap: true,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    materialSpec: "IM7/8552",
    form: "Prepreg",
    supplier: "Hexcel",
    region: "NA",
    uom: "kg",
    unitPrice: 120,
    qtyPerUnit: 4.2,
    buyToFlyRatio: 1.7,
    scrapPct: 8,
    nadcap: true,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    materialSpec: "Ti-6Al-4V",
    form: "Forging",
    supplier: "Timet",
    region: "EU",
    uom: "kg",
    unitPrice: 78,
    qtyPerUnit: 1.2,
    buyToFlyRatio: 1.3,
    scrapPct: 5,
    nadcap: true,
  },
]

export const wingSpecialProcessDetails: SpecialProcessDetail[] = [
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    process: "Autoclave",
    inHouse: true,
    vendor: null,
    ratePerCycle: 260,
    cyclesPerUnit: 1,
    queueHr: 1.5,
    touchHr: 2.0,
    lotSize: 2,
    nadcap: true,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    process: "PAA",
    inHouse: false,
    vendor: "Bodycote",
    ratePerCycle: 140,
    cyclesPerUnit: 1,
    queueHr: 0.8,
    touchHr: 1.0,
    lotSize: 5,
    nadcap: true,
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    process: "Prime/Topcoat",
    inHouse: true,
    vendor: null,
    ratePerCycle: 120,
    cyclesPerUnit: 1,
    queueHr: 0.6,
    touchHr: 1.2,
    lotSize: 3,
    nadcap: true,
  },
]

export const wingFastenerDetails: FastenerDetail[] = [
  {
    subsystem: "Wing",
    family: "Hi-Lok",
    size: "HL18-6",
    coating: "Cadmium",
    supplier: "Howmet",
    countryOfOrigin: "US",
    qty: 350,
    unitPrice: 0.85,
  },
  {
    subsystem: "Wing",
    family: "Rivet",
    size: "AD4",
    coating: "-",
    supplier: "Huck",
    countryOfOrigin: "US",
    qty: 120,
    unitPrice: 0.12,
  },
]

export const wingLogisticsDetails: LogisticsDetail[] = [
  {
    subsystem: "Wing",
    mode: "Air",
    incoterm: "FOB",
    origin: "Birmingham",
    destination: "Seattle",
    distanceKm: 7610,
    weightKg: 85,
    costPerUnit: 420,
    carbonKgCo2e: 520,
  },
]

export const wingNREToolingDetails: NREToolingDetail[] = [
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    toolId: "TL-1001",
    description: "Layup Mold A",
    capitalCost: 240000,
    lifeUnits: 300,
    unitsBuiltToDate: 95,
    amortizationPerUnit: 800,
    maintenancePerUnit: 25,
  },
]

export const wingSubPartDetails: SubPartDetail[] = [
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-101",
    partName: "Leading Edge Rib Assembly",
    qtyPerUnit: 8.0,
    internalLeadTimeDays: 12,
    priceToBuild: 420.0,
    partOwner: "J. Martinez",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-102",
    partName: "Trailing Edge Bracket",
    qtyPerUnit: 12.0,
    internalLeadTimeDays: 8,
    priceToBuild: 185.0,
    partOwner: "K. Chen",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-103",
    partName: "Spar Fitting (Upper)",
    qtyPerUnit: 4.0,
    internalLeadTimeDays: 15,
    priceToBuild: 680.0,
    partOwner: "J. Martinez",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-104",
    partName: "Spar Fitting (Lower)",
    qtyPerUnit: 4.0,
    internalLeadTimeDays: 15,
    priceToBuild: 650.0,
    partOwner: "J. Martinez",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-105",
    partName: "Wing Tip Fairing",
    qtyPerUnit: 2.0,
    internalLeadTimeDays: 10,
    priceToBuild: 320.0,
    partOwner: "L. Thompson",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-106",
    partName: "Flap Track Assembly",
    qtyPerUnit: 2.0,
    internalLeadTimeDays: 18,
    priceToBuild: 1250.0,
    partOwner: "M. Rodriguez",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-107",
    partName: "Aileron Hinge Bracket",
    qtyPerUnit: 6.0,
    internalLeadTimeDays: 9,
    priceToBuild: 240.0,
    partOwner: "K. Chen",
  },
  {
    subsystem: "Wing",
    subsystemSlug: "wing",
    partNo: "SP-W-108",
    partName: "Fuel Tank Access Panel",
    qtyPerUnit: 4.0,
    internalLeadTimeDays: 7,
    priceToBuild: 95.0,
    partOwner: "L. Thompson",
  },
]

// Fuselage subsystem seed data
export const fuselageLaborOpDetails: LaborOpDetail[] = [
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "Line A",
    stationId: "FS-10",
    shift: "Shift 1",
    crewSize: 7,
    stdHrsPerUnit: 0.9,
    actualHrsPerUnit: 1.05,
    loadedRatePerHr: 98,
    overtimePct: 10,
    uptimePct: 91,
    taktMin: 12,
    cycleMin: 13,
    bottleneckFlag: true,
    fpyPct: 94,
    reworkHrPct: 4,
    setupMinPerLot: 20,
    changeoverMin: 8,
    comments: "Large panel join; crane moves",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "Line B",
    stationId: "FS-12",
    shift: "Shift 2",
    crewSize: 6,
    stdHrsPerUnit: 0.9,
    actualHrsPerUnit: 0.88,
    loadedRatePerHr: 98,
    overtimePct: 6,
    uptimePct: 92,
    taktMin: 12,
    cycleMin: 11,
    bottleneckFlag: false,
    fpyPct: 95,
    reworkHrPct: 3,
    setupMinPerLot: 14,
    changeoverMin: 6,
    comments: "Improved kitting",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "Line C",
    stationId: "FS-14",
    shift: "Shift 1",
    crewSize: 6,
    stdHrsPerUnit: 0.9,
    actualHrsPerUnit: 0.92,
    loadedRatePerHr: 98,
    overtimePct: 8,
    uptimePct: 93,
    taktMin: 12,
    cycleMin: 12,
    bottleneckFlag: false,
    fpyPct: 95,
    reworkHrPct: 3,
    setupMinPerLot: 12,
    changeoverMin: 5,
    comments: "Door surround fit-up",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Fastening",
    operationSlug: "fastening",
    lineCell: "Bay 1",
    stationId: "FF-21",
    shift: "Shift 1",
    crewSize: 5,
    stdHrsPerUnit: 0.55,
    actualHrsPerUnit: 0.6,
    loadedRatePerHr: 90,
    overtimePct: 5,
    uptimePct: 93,
    taktMin: 9,
    cycleMin: 10,
    bottleneckFlag: false,
    fpyPct: 97,
    reworkHrPct: 2,
    setupMinPerLot: 8,
    changeoverMin: 3,
    comments: "Hi-Lok & nutplates",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Trim/Drill",
    operationSlug: "trim-drill",
    lineCell: "Cell 3",
    stationId: "TD-05",
    shift: "Shift 1",
    crewSize: 3,
    stdHrsPerUnit: 0.35,
    actualHrsPerUnit: 0.42,
    loadedRatePerHr: 92,
    overtimePct: 0,
    uptimePct: 95,
    taktMin: 8,
    cycleMin: 10,
    bottleneckFlag: false,
    fpyPct: 99,
    reworkHrPct: 0,
    setupMinPerLot: 10,
    changeoverMin: 5,
    comments: "Window/door cutouts",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Sealant/Adhesive",
    operationSlug: "sealant-adhesive",
    lineCell: "Line C",
    stationId: "SA-03",
    shift: "Shift 1",
    crewSize: 3,
    stdHrsPerUnit: 0.28,
    actualHrsPerUnit: 0.34,
    loadedRatePerHr: 96,
    overtimePct: 12,
    uptimePct: 90,
    taktMin: 10,
    cycleMin: 12,
    bottleneckFlag: true,
    fpyPct: 96,
    reworkHrPct: 3,
    setupMinPerLot: 12,
    changeoverMin: 6,
    comments: "Wet install; cure waits",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "NDT/Inspection",
    operationSlug: "ndt-inspection",
    lineCell: "Bay 2",
    stationId: "ND-04",
    shift: "Shift 1",
    crewSize: 2,
    stdHrsPerUnit: 0.22,
    actualHrsPerUnit: 0.24,
    loadedRatePerHr: 100,
    overtimePct: 0,
    uptimePct: 96,
    taktMin: 15,
    cycleMin: 15,
    bottleneckFlag: false,
    fpyPct: 99.5,
    reworkHrPct: 0,
    setupMinPerLot: 8,
    changeoverMin: 4,
    comments: "UT & FPI",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Test",
    operationSlug: "test",
    lineCell: "Bench F",
    stationId: "TE-02",
    shift: "Shift 1",
    crewSize: 1,
    stdHrsPerUnit: 0.12,
    actualHrsPerUnit: 0.14,
    loadedRatePerHr: 100,
    overtimePct: 0,
    uptimePct: 98,
    taktMin: 18,
    cycleMin: 20,
    bottleneckFlag: false,
    fpyPct: 98,
    reworkHrPct: 0,
    setupMinPerLot: 4,
    changeoverMin: 2,
    comments: "Pressure/leak",
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    operation: "Rework/Repair",
    operationSlug: "rework-repair",
    lineCell: "Cell R",
    stationId: "RW-02",
    shift: "Shift 1",
    crewSize: 1,
    stdHrsPerUnit: 0.1,
    actualHrsPerUnit: 0.15,
    loadedRatePerHr: 95,
    overtimePct: 0,
    uptimePct: 92,
    taktMin: null,
    cycleMin: null,
    bottleneckFlag: false,
    fpyPct: 90,
    reworkHrPct: 25,
    setupMinPerLot: 0,
    changeoverMin: 0,
    comments: "Sealant defects",
  },
]

export const fuselagePurchasedPartDetails: PurchasedPartDetail[] = [
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    partNo: "FP-010",
    partName: "Passenger Door Assy",
    supplier: "Spirit Aero",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 5200,
    qtyPerUnit: 1,
    moq: 4,
    leadTimeDays: 70,
    onTimeDeliveryPct: 93,
    qualityPpm: 150,
    soleSource: true,
    soleSourceJustification: "Interface/DER certified",
    shouldCost: 4800,
    approvedVendors: 1,
    complexityFactor: 5,
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    partNo: "FP-024",
    partName: "Cargo Door Latch",
    supplier: "Collins",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 380,
    qtyPerUnit: 2,
    moq: 10,
    leadTimeDays: 55,
    onTimeDeliveryPct: 96,
    qualityPpm: 120,
    soleSource: false,
    soleSourceJustification: "Alt supplier qualified",
    shouldCost: 340,
    approvedVendors: 3,
    complexityFactor: 2,
  },
]

export const fuselageRawMaterialDetails: RawMaterialDetail[] = [
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    materialSpec: "2024-T3",
    form: "Sheet",
    supplier: "Alcoa",
    region: "NA",
    uom: "kg",
    unitPrice: 24,
    qtyPerUnit: 18.0,
    buyToFlyRatio: 2.2,
    scrapPct: 5,
    nadcap: true,
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    materialSpec: "7075-T6",
    form: "Plate",
    supplier: "Kaiser",
    region: "NA",
    uom: "kg",
    unitPrice: 32,
    qtyPerUnit: 10.5,
    buyToFlyRatio: 2.7,
    scrapPct: 7,
    nadcap: true,
  },
]

export const fuselageSpecialProcessDetails: SpecialProcessDetail[] = [
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    process: "Autoclave",
    inHouse: true,
    vendor: null,
    ratePerCycle: 260,
    cyclesPerUnit: 1,
    queueHr: 1.2,
    touchHr: 1.8,
    lotSize: 2,
    nadcap: true,
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    process: "PAA",
    inHouse: false,
    vendor: "Bodycote",
    ratePerCycle: 140,
    cyclesPerUnit: 1,
    queueHr: 0.9,
    touchHr: 1.2,
    lotSize: 6,
    nadcap: true,
  },
]

export const fuselageFastenerDetails: FastenerDetail[] = [
  {
    subsystem: "Fuselage",
    family: "Hi-Lok",
    size: "HL18-6",
    coating: "Cadmium",
    supplier: "Howmet",
    countryOfOrigin: "US",
    qty: 950,
    unitPrice: 0.82,
  },
  {
    subsystem: "Fuselage",
    family: "Nutplate",
    size: "K1000-3",
    coating: "Phosphate",
    supplier: "PEM",
    countryOfOrigin: "US",
    qty: 380,
    unitPrice: 0.95,
  },
  {
    subsystem: "Fuselage",
    family: "Rivet",
    size: "AD4",
    coating: "-",
    supplier: "Huck",
    countryOfOrigin: "US",
    qty: 1600,
    unitPrice: 0.1,
  },
]

export const fuselageLogisticsDetails: LogisticsDetail[] = [
  {
    subsystem: "Fuselage",
    mode: "Air",
    incoterm: "FOB",
    origin: "Wichita",
    destination: "Everett",
    distanceKm: 2200,
    weightKg: 120,
    costPerUnit: 350,
    carbonKgCo2e: 420,
  },
]

export const fuselageNREToolingDetails: NREToolingDetail[] = [
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    toolId: "TL-2101",
    description: "Panel Drill Jig",
    capitalCost: 180000,
    lifeUnits: 500,
    unitsBuiltToDate: 140,
    amortizationPerUnit: 360,
    maintenancePerUnit: 18,
  },
  {
    subsystem: "Fuselage",
    subsystemSlug: "fuselage",
    toolId: "TL-2102",
    description: "Door Fit Fixture",
    capitalCost: 90000,
    lifeUnits: 400,
    unitsBuiltToDate: 120,
    amortizationPerUnit: 225,
    maintenancePerUnit: 12,
  },
]

export const fuselageSubPartDetails: SubPartDetail[] = []

// Landing Gear subsystem seed data
export const landingGearLaborOpDetails: LaborOpDetail[] = [
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "LG Line A",
    stationId: "LG-10",
    shift: "Shift 1",
    crewSize: 6,
    stdHrsPerUnit: 0.95,
    actualHrsPerUnit: 1.1,
    loadedRatePerHr: 105,
    overtimePct: 8,
    uptimePct: 92,
    taktMin: 14,
    cycleMin: 15,
    bottleneckFlag: true,
    fpyPct: 93,
    reworkHrPct: 5,
    setupMinPerLot: 18,
    changeoverMin: 7,
    comments: "Strut build-up",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "LG Line B",
    stationId: "LG-12",
    shift: "Shift 2",
    crewSize: 5,
    stdHrsPerUnit: 0.95,
    actualHrsPerUnit: 0.98,
    loadedRatePerHr: 105,
    overtimePct: 6,
    uptimePct: 93,
    taktMin: 14,
    cycleMin: 14,
    bottleneckFlag: false,
    fpyPct: 94,
    reworkHrPct: 4,
    setupMinPerLot: 14,
    changeoverMin: 5,
    comments: "Axle/brake install",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Assembly",
    operationSlug: "assembly",
    lineCell: "LG Line C",
    stationId: "LG-13",
    shift: "Shift 2",
    crewSize: 4,
    stdHrsPerUnit: 0.95,
    actualHrsPerUnit: 0.92,
    loadedRatePerHr: 105,
    overtimePct: 5,
    uptimePct: 94,
    taktMin: 14,
    cycleMin: 13,
    bottleneckFlag: false,
    fpyPct: 95,
    reworkHrPct: 3,
    setupMinPerLot: 10,
    changeoverMin: 4,
    comments: "Hydraulic plumb",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Fastening",
    operationSlug: "fastening",
    lineCell: "LG Bay 2",
    stationId: "LG-22",
    shift: "Shift 1",
    crewSize: 3,
    stdHrsPerUnit: 0.35,
    actualHrsPerUnit: 0.32,
    loadedRatePerHr: 90,
    overtimePct: 3,
    uptimePct: 95,
    taktMin: 8,
    cycleMin: 8,
    bottleneckFlag: false,
    fpyPct: 98,
    reworkHrPct: 1,
    setupMinPerLot: 6,
    changeoverMin: 3,
    comments: "Torque/locking",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Trim/Drill",
    operationSlug: "trim-drill",
    lineCell: "LG Cell 1",
    stationId: "LG-31",
    shift: "Shift 1",
    crewSize: 2,
    stdHrsPerUnit: 0.22,
    actualHrsPerUnit: 0.25,
    loadedRatePerHr: 95,
    overtimePct: 0,
    uptimePct: 96,
    taktMin: 7,
    cycleMin: 8,
    bottleneckFlag: false,
    fpyPct: 99,
    reworkHrPct: 0,
    setupMinPerLot: 5,
    changeoverMin: 2,
    comments: "Ream/fit bores",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "NDT/Inspection",
    operationSlug: "ndt-inspection",
    lineCell: "LG Bay 4",
    stationId: "LG-41",
    shift: "Shift 1",
    crewSize: 2,
    stdHrsPerUnit: 0.28,
    actualHrsPerUnit: 0.3,
    loadedRatePerHr: 102,
    overtimePct: 0,
    uptimePct: 95,
    taktMin: 15,
    cycleMin: 16,
    bottleneckFlag: false,
    fpyPct: 99.5,
    reworkHrPct: 0,
    setupMinPerLot: 10,
    changeoverMin: 4,
    comments: "Mag particle & UT",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Sealant/Adhesive",
    operationSlug: "sealant-adhesive",
    lineCell: "LG Line B",
    stationId: "LG-15",
    shift: "Shift 2",
    crewSize: 2,
    stdHrsPerUnit: 0.15,
    actualHrsPerUnit: 0.18,
    loadedRatePerHr: 98,
    overtimePct: 10,
    uptimePct: 92,
    taktMin: 9,
    cycleMin: 10,
    bottleneckFlag: false,
    fpyPct: 97,
    reworkHrPct: 2,
    setupMinPerLot: 6,
    changeoverMin: 2,
    comments: "Corrosion protection",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Test",
    operationSlug: "test",
    lineCell: "LG Rig",
    stationId: "LG-50",
    shift: "Shift 1",
    crewSize: 2,
    stdHrsPerUnit: 0.25,
    actualHrsPerUnit: 0.3,
    loadedRatePerHr: 110,
    overtimePct: 0,
    uptimePct: 94,
    taktMin: 25,
    cycleMin: 27,
    bottleneckFlag: false,
    fpyPct: 97,
    reworkHrPct: 0,
    setupMinPerLot: 12,
    changeoverMin: 5,
    comments: "Proof/functional test",
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    operation: "Rework/Repair",
    operationSlug: "rework-repair",
    lineCell: "LG Rework",
    stationId: "LG-R",
    shift: "Shift 1",
    crewSize: 1,
    stdHrsPerUnit: 0.1,
    actualHrsPerUnit: 0.15,
    loadedRatePerHr: 100,
    overtimePct: 0,
    uptimePct: 90,
    taktMin: null,
    cycleMin: null,
    bottleneckFlag: false,
    fpyPct: 90,
    reworkHrPct: 30,
    setupMinPerLot: 0,
    changeoverMin: 0,
    comments: "Surface finish issues",
  },
]

export const landingGearPurchasedPartDetails: PurchasedPartDetail[] = [
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    partNo: "LG-001",
    partName: "Main Shock Strut",
    supplier: "Parker Aerospace",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 18500,
    qtyPerUnit: 1,
    moq: 2,
    leadTimeDays: 85,
    onTimeDeliveryPct: 92,
    qualityPpm: 110,
    soleSource: true,
    soleSourceJustification: "High IP & certification",
    shouldCost: 17000,
    approvedVendors: 1,
    complexityFactor: 5,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    partNo: "LG-006",
    partName: "Retract Actuator",
    supplier: "Moog",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 6400,
    qtyPerUnit: 1,
    moq: 5,
    leadTimeDays: 70,
    onTimeDeliveryPct: 95,
    qualityPpm: 140,
    soleSource: true,
    soleSourceJustification: "Proprietary servo",
    shouldCost: 5600,
    approvedVendors: 1,
    complexityFactor: 4,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    partNo: "LG-011",
    partName: "Wheel & Brake Assy",
    supplier: "Collins",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 7200,
    qtyPerUnit: 2,
    moq: 4,
    leadTimeDays: 60,
    onTimeDeliveryPct: 94,
    qualityPpm: 130,
    soleSource: true,
    soleSourceJustification: "Single qualified vendor",
    shouldCost: 6800,
    approvedVendors: 1,
    complexityFactor: 4,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    partNo: "LG-019",
    partName: "Steering Servo Valve",
    supplier: "Eaton",
    countryOfOrigin: "US",
    currency: "USD",
    unitPrice: 1450,
    qtyPerUnit: 1,
    moq: 10,
    leadTimeDays: 55,
    onTimeDeliveryPct: 96,
    qualityPpm: 160,
    soleSource: false,
    soleSourceJustification: "Dual source",
    shouldCost: 1300,
    approvedVendors: 2,
    complexityFactor: 3,
  },
]

export const landingGearRawMaterialDetails: RawMaterialDetail[] = [
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    materialSpec: "Ti-6Al-4V",
    form: "Bar/Forge",
    supplier: "Timet",
    region: "EU",
    uom: "kg",
    unitPrice: 78,
    qtyPerUnit: 9.0,
    buyToFlyRatio: 1.3,
    scrapPct: 5,
    nadcap: true,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    materialSpec: "300M Steel",
    form: "Bar",
    supplier: "Carpenter",
    region: "NA",
    uom: "kg",
    unitPrice: 22,
    qtyPerUnit: 11.0,
    buyToFlyRatio: 1.2,
    scrapPct: 6,
    nadcap: true,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    materialSpec: "17-4PH",
    form: "Bar",
    supplier: "Carpenter",
    region: "NA",
    uom: "kg",
    unitPrice: 18,
    qtyPerUnit: 6.0,
    buyToFlyRatio: 1.1,
    scrapPct: 4,
    nadcap: true,
  },
]

export const landingGearSpecialProcessDetails: SpecialProcessDetail[] = [
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    process: "Heat Treat",
    inHouse: false,
    vendor: "Bodycote",
    ratePerCycle: 480,
    cyclesPerUnit: 1,
    queueHr: 0.8,
    touchHr: 1.2,
    lotSize: 8,
    nadcap: true,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    process: "Chrome Plate",
    inHouse: false,
    vendor: "Sermatech",
    ratePerCycle: 520,
    cyclesPerUnit: 1,
    queueHr: 1.0,
    touchHr: 1.0,
    lotSize: 10,
    nadcap: true,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    process: "Shot-Peen",
    inHouse: true,
    vendor: null,
    ratePerCycle: 180,
    cyclesPerUnit: 1,
    queueHr: 0.6,
    touchHr: 0.9,
    lotSize: 12,
    nadcap: true,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    process: "External NDT",
    inHouse: false,
    vendor: "NonDestructive Inc",
    ratePerCycle: 220,
    cyclesPerUnit: 1,
    queueHr: 0.7,
    touchHr: 0.6,
    lotSize: 6,
    nadcap: true,
  },
]

export const landingGearFastenerDetails: FastenerDetail[] = [
  {
    subsystem: "Landing Gear",
    family: "Bolt",
    size: "NAS6206",
    coating: "Silver",
    supplier: "Camloc",
    countryOfOrigin: "US",
    qty: 120,
    unitPrice: 2.4,
  },
  {
    subsystem: "Landing Gear",
    family: "Nut",
    size: "MS21042-6",
    coating: "Phosphate",
    supplier: "PEM",
    countryOfOrigin: "US",
    qty: 120,
    unitPrice: 0.95,
  },
  {
    subsystem: "Landing Gear",
    family: "Pin",
    size: "MS20392-6",
    coating: "-",
    supplier: "Arconic",
    countryOfOrigin: "US",
    qty: 60,
    unitPrice: 1.85,
  },
]

export const landingGearLogisticsDetails: LogisticsDetail[] = [
  {
    subsystem: "Landing Gear",
    mode: "Air",
    incoterm: "DDP",
    origin: "Leeds",
    destination: "Seattle",
    distanceKm: 7420,
    weightKg: 160,
    costPerUnit: 520,
    carbonKgCo2e: 920,
  },
]

export const landingGearNREToolingDetails: NREToolingDetail[] = [
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    toolId: "TL-3001",
    description: "Strut Build Fixture",
    capitalCost: 260000,
    lifeUnits: 350,
    unitsBuiltToDate: 90,
    amortizationPerUnit: 743,
    maintenancePerUnit: 32,
  },
  {
    subsystem: "Landing Gear",
    subsystemSlug: "landing-gear",
    toolId: "TL-3002",
    description: "Bore Honing Tool",
    capitalCost: 110000,
    lifeUnits: 600,
    unitsBuiltToDate: 180,
    amortizationPerUnit: 183,
    maintenancePerUnit: 10,
  },
]

export const landingGearSubPartDetails: SubPartDetail[] = []

// Utility functions
export const formatCurrency = (value: number, decimals = 1): string => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(decimals)}M`
  } else if (value >= 1000) {
    return `$${(value / 1000).toFixed(decimals)}K`
  }
  return `$${value.toFixed(decimals)}`
}

export const calculateLaborOpDetailCost = (detail: LaborOpDetail): number => {
  return detail.actualHrsPerUnit * detail.loadedRatePerHr * (1 + detail.overtimePct / 100)
}

export const calculatePurchasedPartCost = (detail: PurchasedPartDetail): number => {
  return detail.unitPrice * detail.qtyPerUnit
}

export const calculateRawMaterialCost = (detail: RawMaterialDetail): number => {
  return detail.unitPrice * detail.qtyPerUnit * detail.buyToFlyRatio * (1 + detail.scrapPct / 100)
}

export const calculateSpecialProcessCost = (detail: SpecialProcessDetail): number => {
  return detail.ratePerCycle * detail.cyclesPerUnit
}

export const calculateFastenerCost = (detail: FastenerDetail): number => {
  return detail.unitPrice * detail.qty
}

export const calculateSubPartCost = (detail: SubPartDetail): number => {
  return detail.priceToBuild * detail.qtyPerUnit
}

export const getDetailDataBySlug = (subsystemSlug: string) => {
  switch (subsystemSlug) {
    case "wing":
      return {
        laborOpDetails: wingLaborOpDetails,
        purchasedPartDetails: wingPurchasedPartDetails,
        rawMaterialDetails: wingRawMaterialDetails,
        specialProcessDetails: wingSpecialProcessDetails,
        fastenerDetails: wingFastenerDetails,
        logisticsDetails: wingLogisticsDetails,
        nreToolingDetails: wingNREToolingDetails,
        subPartDetails: wingSubPartDetails,
      }
    case "fuselage":
      return {
        laborOpDetails: fuselageLaborOpDetails,
        purchasedPartDetails: fuselagePurchasedPartDetails,
        rawMaterialDetails: fuselageRawMaterialDetails,
        specialProcessDetails: fuselageSpecialProcessDetails,
        fastenerDetails: fuselageFastenerDetails,
        logisticsDetails: fuselageLogisticsDetails,
        nreToolingDetails: fuselageNREToolingDetails,
        subPartDetails: fuselageSubPartDetails,
      }
    case "landing-gear":
      return {
        laborOpDetails: landingGearLaborOpDetails,
        purchasedPartDetails: landingGearPurchasedPartDetails,
        rawMaterialDetails: landingGearRawMaterialDetails,
        specialProcessDetails: landingGearSpecialProcessDetails,
        fastenerDetails: landingGearFastenerDetails,
        logisticsDetails: landingGearLogisticsDetails,
        nreToolingDetails: landingGearNREToolingDetails,
        subPartDetails: landingGearSubPartDetails,
      }
    default:
      return null
  }
}
