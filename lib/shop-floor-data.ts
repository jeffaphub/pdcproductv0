export type OpActual = {
  Subsystem: string
  PlantID: string
  WorkOrder: string
  SerialOrLot: string
  OperationName: string
  LineOrCell: string
  WorkCenterID: string
  OpSeq: number
  CrewSize: number
  UnitsBuilt: number
  ActualHrs: number
  StdHrs: number
  LoadedRatePerHr: number
  OvertimePct: number
  TouchTimeHr: number
  QueueTimeHr: number
  FPYFlag: boolean
  ReworkHrs: number
  TaktMin: number
  CycleMin: number
  SetupMin: number
  ChangeoverMin: number
  AvailabilityPct: number
  PerformancePct: number
  QualityPct: number
  OEEPct: number
}

export type QualityEvent = {
  Subsystem: string
  WorkOrder: string
  OperationName: string
  DefectCount: number
  ScrapQty: number
  Scrap_$: number
  DefectType: string
  FPYFlag: boolean
}

export type CapacityCalendar = {
  PlantID: string
  WorkCenterID: string
  Month: string
  PlannedMin: number
  AvailableMin: number
  ScheduledMin: number
}

export type InventorySnapshot = {
  PlantID: string
  Subsystem: string
  Date: string
  WIP_Qty: number
  FG_Qty: number
  OnHand_$: number
  COGS_$: number
  HoursWorked: number
}

export type SafetyIncident = {
  PlantID: string
  Month: string
  RecordableIncidents: number
  NearMisses: number
  HoursWorked: number
}

export type Downtime = {
  Subsystem: string
  PlantID: string
  Date: string
  Shift: string
  WorkCenterID: string
  OperationName: string
  DownMin: number
  ReasonCode: string
  CorrectiveAction: string
}

// Mock data for Wing subsystem operations
export const opActualsData: OpActual[] = [
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    WorkOrder: "WO-1001",
    SerialOrLot: "SN-001",
    OperationName: "Layup",
    LineOrCell: "Cell-1",
    WorkCenterID: "WC-101",
    OpSeq: 10,
    CrewSize: 4,
    UnitsBuilt: 1,
    ActualHrs: 120,
    StdHrs: 110,
    LoadedRatePerHr: 85,
    OvertimePct: 5,
    TouchTimeHr: 100,
    QueueTimeHr: 20,
    FPYFlag: true,
    ReworkHrs: 0,
    TaktMin: 7200,
    CycleMin: 7000,
    SetupMin: 60,
    ChangeoverMin: 30,
    AvailabilityPct: 92,
    PerformancePct: 95,
    QualityPct: 98,
    OEEPct: 85.6,
  },
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    WorkOrder: "WO-1001",
    SerialOrLot: "SN-001",
    OperationName: "Assembly",
    LineOrCell: "Cell-2",
    WorkCenterID: "WC-102",
    OpSeq: 20,
    CrewSize: 6,
    UnitsBuilt: 1,
    ActualHrs: 180,
    StdHrs: 170,
    LoadedRatePerHr: 90,
    OvertimePct: 8,
    TouchTimeHr: 150,
    QueueTimeHr: 30,
    FPYFlag: true,
    ReworkHrs: 5,
    TaktMin: 10800,
    CycleMin: 10500,
    SetupMin: 90,
    ChangeoverMin: 45,
    AvailabilityPct: 88,
    PerformancePct: 92,
    QualityPct: 96,
    OEEPct: 77.7,
  },
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    WorkOrder: "WO-1001",
    SerialOrLot: "SN-001",
    OperationName: "Fastening",
    LineOrCell: "Cell-3",
    WorkCenterID: "WC-103",
    OpSeq: 30,
    CrewSize: 5,
    UnitsBuilt: 1,
    ActualHrs: 150,
    StdHrs: 145,
    LoadedRatePerHr: 88,
    OvertimePct: 6,
    TouchTimeHr: 130,
    QueueTimeHr: 20,
    FPYFlag: false,
    ReworkHrs: 12,
    TaktMin: 9000,
    CycleMin: 9200,
    SetupMin: 45,
    ChangeoverMin: 30,
    AvailabilityPct: 90,
    PerformancePct: 88,
    QualityPct: 92,
    OEEPct: 72.9,
  },
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    WorkOrder: "WO-1001",
    SerialOrLot: "SN-001",
    OperationName: "Trim/Drill",
    LineOrCell: "Cell-4",
    WorkCenterID: "WC-104",
    OpSeq: 40,
    CrewSize: 3,
    UnitsBuilt: 1,
    ActualHrs: 90,
    StdHrs: 85,
    LoadedRatePerHr: 92,
    OvertimePct: 4,
    TouchTimeHr: 75,
    QueueTimeHr: 15,
    FPYFlag: true,
    ReworkHrs: 3,
    TaktMin: 5400,
    CycleMin: 5300,
    SetupMin: 30,
    ChangeoverMin: 20,
    AvailabilityPct: 94,
    PerformancePct: 96,
    QualityPct: 97,
    OEEPct: 87.6,
  },
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    WorkOrder: "WO-1001",
    SerialOrLot: "SN-001",
    OperationName: "NDT",
    LineOrCell: "Cell-5",
    WorkCenterID: "WC-105",
    OpSeq: 50,
    CrewSize: 2,
    UnitsBuilt: 1,
    ActualHrs: 60,
    StdHrs: 55,
    LoadedRatePerHr: 95,
    OvertimePct: 3,
    TouchTimeHr: 50,
    QueueTimeHr: 10,
    FPYFlag: true,
    ReworkHrs: 0,
    TaktMin: 3600,
    CycleMin: 3500,
    SetupMin: 20,
    ChangeoverMin: 15,
    AvailabilityPct: 96,
    PerformancePct: 97,
    QualityPct: 99,
    OEEPct: 92.2,
  },
  {
    Subsystem: "Fuselage",
    PlantID: "Plant-A",
    WorkOrder: "WO-2001",
    SerialOrLot: "SN-002",
    OperationName: "Assembly",
    LineOrCell: "Cell-10",
    WorkCenterID: "WC-201",
    OpSeq: 10,
    CrewSize: 8,
    UnitsBuilt: 1,
    ActualHrs: 240,
    StdHrs: 230,
    LoadedRatePerHr: 87,
    OvertimePct: 7,
    TouchTimeHr: 200,
    QueueTimeHr: 40,
    FPYFlag: true,
    ReworkHrs: 8,
    TaktMin: 14400,
    CycleMin: 14200,
    SetupMin: 120,
    ChangeoverMin: 60,
    AvailabilityPct: 89,
    PerformancePct: 93,
    QualityPct: 95,
    OEEPct: 78.6,
  },
  {
    Subsystem: "Fuselage",
    PlantID: "Plant-A",
    WorkOrder: "WO-2001",
    SerialOrLot: "SN-002",
    OperationName: "Welding",
    LineOrCell: "Cell-11",
    WorkCenterID: "WC-202",
    OpSeq: 20,
    CrewSize: 4,
    UnitsBuilt: 1,
    ActualHrs: 100,
    StdHrs: 95,
    LoadedRatePerHr: 93,
    OvertimePct: 5,
    TouchTimeHr: 85,
    QueueTimeHr: 15,
    FPYFlag: true,
    ReworkHrs: 2,
    TaktMin: 6000,
    CycleMin: 5900,
    SetupMin: 40,
    ChangeoverMin: 25,
    AvailabilityPct: 93,
    PerformancePct: 95,
    QualityPct: 98,
    OEEPct: 86.6,
  },
  {
    Subsystem: "Landing Gear",
    PlantID: "Plant-B",
    WorkOrder: "WO-3001",
    SerialOrLot: "SN-003",
    OperationName: "Machining",
    LineOrCell: "Cell-20",
    WorkCenterID: "WC-301",
    OpSeq: 10,
    CrewSize: 3,
    UnitsBuilt: 1,
    ActualHrs: 80,
    StdHrs: 75,
    LoadedRatePerHr: 98,
    OvertimePct: 4,
    TouchTimeHr: 70,
    QueueTimeHr: 10,
    FPYFlag: true,
    ReworkHrs: 0,
    TaktMin: 4800,
    CycleMin: 4700,
    SetupMin: 35,
    ChangeoverMin: 20,
    AvailabilityPct: 95,
    PerformancePct: 97,
    QualityPct: 99,
    OEEPct: 91.2,
  },
  {
    Subsystem: "Landing Gear",
    PlantID: "Plant-B",
    WorkOrder: "WO-3001",
    SerialOrLot: "SN-003",
    OperationName: "Heat Treat",
    LineOrCell: "Cell-21",
    WorkCenterID: "WC-302",
    OpSeq: 20,
    CrewSize: 2,
    UnitsBuilt: 1,
    ActualHrs: 50,
    StdHrs: 48,
    LoadedRatePerHr: 100,
    OvertimePct: 2,
    TouchTimeHr: 45,
    QueueTimeHr: 5,
    FPYFlag: true,
    ReworkHrs: 0,
    TaktMin: 3000,
    CycleMin: 2950,
    SetupMin: 25,
    ChangeoverMin: 15,
    AvailabilityPct: 97,
    PerformancePct: 98,
    QualityPct: 100,
    OEEPct: 95.1,
  },
  {
    Subsystem: "Landing Gear",
    PlantID: "Plant-B",
    WorkOrder: "WO-3001",
    SerialOrLot: "SN-003",
    OperationName: "Assembly",
    LineOrCell: "Cell-22",
    WorkCenterID: "WC-303",
    OpSeq: 30,
    CrewSize: 4,
    UnitsBuilt: 1,
    ActualHrs: 120,
    StdHrs: 115,
    LoadedRatePerHr: 91,
    OvertimePct: 6,
    TouchTimeHr: 105,
    QueueTimeHr: 15,
    FPYFlag: true,
    ReworkHrs: 4,
    TaktMin: 7200,
    CycleMin: 7100,
    SetupMin: 50,
    ChangeoverMin: 30,
    AvailabilityPct: 91,
    PerformancePct: 94,
    QualityPct: 97,
    OEEPct: 83.0,
  },
  {
    Subsystem: "Landing Gear",
    PlantID: "Plant-B",
    WorkOrder: "WO-3001",
    SerialOrLot: "SN-003",
    OperationName: "Test",
    LineOrCell: "Cell-23",
    WorkCenterID: "WC-304",
    OpSeq: 40,
    CrewSize: 2,
    UnitsBuilt: 1,
    ActualHrs: 40,
    StdHrs: 38,
    LoadedRatePerHr: 96,
    OvertimePct: 3,
    TouchTimeHr: 35,
    QueueTimeHr: 5,
    FPYFlag: true,
    ReworkHrs: 0,
    TaktMin: 2400,
    CycleMin: 2350,
    SetupMin: 15,
    ChangeoverMin: 10,
    AvailabilityPct: 96,
    PerformancePct: 98,
    QualityPct: 100,
    OEEPct: 94.1,
  },
]

export const qualityEventsData: QualityEvent[] = [
  {
    Subsystem: "Wing",
    WorkOrder: "WO-1001",
    OperationName: "Fastening",
    DefectCount: 12,
    ScrapQty: 2,
    Scrap_$: 3500,
    DefectType: "Misaligned Holes",
    FPYFlag: false,
  },
  {
    Subsystem: "Wing",
    WorkOrder: "WO-1001",
    OperationName: "Layup",
    DefectCount: 5,
    ScrapQty: 1,
    Scrap_$: 2200,
    DefectType: "Fiber Wrinkle",
    FPYFlag: false,
  },
  {
    Subsystem: "Fuselage",
    WorkOrder: "WO-2001",
    OperationName: "Welding",
    DefectCount: 8,
    ScrapQty: 0,
    Scrap_$: 0,
    DefectType: "Porosity",
    FPYFlag: false,
  },
  {
    Subsystem: "Fuselage",
    WorkOrder: "WO-2001",
    OperationName: "Assembly",
    DefectCount: 15,
    ScrapQty: 3,
    Scrap_$: 5800,
    DefectType: "Fit Issues",
    FPYFlag: false,
  },
]

export const capacityCalendarData: CapacityCalendar[] = [
  {
    PlantID: "Plant-A",
    WorkCenterID: "WC-101",
    Month: "2024-01",
    PlannedMin: 43200,
    AvailableMin: 40000,
    ScheduledMin: 38000,
  },
  {
    PlantID: "Plant-A",
    WorkCenterID: "WC-102",
    Month: "2024-01",
    PlannedMin: 43200,
    AvailableMin: 41000,
    ScheduledMin: 39500,
  },
  {
    PlantID: "Plant-B",
    WorkCenterID: "WC-301",
    Month: "2024-01",
    PlannedMin: 43200,
    AvailableMin: 42000,
    ScheduledMin: 40500,
  },
]

export const inventorySnapshotsData: InventorySnapshot[] = [
  {
    PlantID: "Plant-A",
    Subsystem: "Wing",
    Date: "2024-01-31",
    WIP_Qty: 12,
    FG_Qty: 8,
    OnHand_$: 450000,
    COGS_$: 3200000,
    HoursWorked: 2400,
  },
  {
    PlantID: "Plant-A",
    Subsystem: "Fuselage",
    Date: "2024-01-31",
    WIP_Qty: 8,
    FG_Qty: 5,
    OnHand_$: 380000,
    COGS_$: 2800000,
    HoursWorked: 1920,
  },
  {
    PlantID: "Plant-B",
    Subsystem: "Landing Gear",
    Date: "2024-01-31",
    WIP_Qty: 15,
    FG_Qty: 10,
    OnHand_$: 520000,
    COGS_$: 3600000,
    HoursWorked: 1600,
  },
]

export const safetyIncidentsData: SafetyIncident[] = [
  {
    PlantID: "Plant-A",
    Month: "2024-01",
    RecordableIncidents: 2,
    NearMisses: 8,
    HoursWorked: 4320,
  },
  {
    PlantID: "Plant-B",
    Month: "2024-01",
    RecordableIncidents: 1,
    NearMisses: 5,
    HoursWorked: 1600,
  },
]

export const downtimeData: Downtime[] = [
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    Date: "2024-01-15",
    Shift: "Day",
    WorkCenterID: "WC-103",
    OperationName: "Fastening",
    DownMin: 120,
    ReasonCode: "Tool Failure",
    CorrectiveAction: "Replace drill bits, preventive maintenance scheduled",
  },
  {
    Subsystem: "Wing",
    PlantID: "Plant-A",
    Date: "2024-01-18",
    Shift: "Night",
    WorkCenterID: "WC-102",
    OperationName: "Assembly",
    DownMin: 90,
    ReasonCode: "Material Shortage",
    CorrectiveAction: "Expedited material delivery, improved inventory tracking",
  },
  {
    Subsystem: "Fuselage",
    PlantID: "Plant-A",
    Date: "2024-01-20",
    Shift: "Day",
    WorkCenterID: "WC-202",
    OperationName: "Welding",
    DownMin: 60,
    ReasonCode: "Equipment Calibration",
    CorrectiveAction: "Recalibrated welding parameters",
  },
]

// Helper functions for calculations
export function calculateWeightedOEE(operations: OpActual[]): number {
  const totalWeightedOEE = operations.reduce((sum, op) => sum + op.OEEPct * op.ActualHrs, 0)
  const totalHours = operations.reduce((sum, op) => sum + op.ActualHrs, 0)
  return totalHours > 0 ? totalWeightedOEE / totalHours : 0
}

export function calculateThroughput(operations: OpActual[]): number {
  return operations.reduce((sum, op) => sum + op.UnitsBuilt, 0)
}

export function calculateAvgCycleTime(operations: OpActual[]): number {
  const totalWeightedCycle = operations.reduce((sum, op) => sum + op.CycleMin * op.UnitsBuilt, 0)
  const totalUnits = operations.reduce((sum, op) => sum + op.UnitsBuilt, 0)
  return totalUnits > 0 ? totalWeightedCycle / totalUnits : 0
}

export function calculateFPY(operations: OpActual[]): number {
  const fpyCount = operations.filter((op) => op.FPYFlag).length
  return operations.length > 0 ? (fpyCount / operations.length) * 100 : 0
}

export function calculateTRIR(incidents: SafetyIncident[]): number {
  const totalIncidents = incidents.reduce((sum, inc) => sum + inc.RecordableIncidents, 0)
  const totalHours = incidents.reduce((sum, inc) => sum + inc.HoursWorked, 0)
  return totalHours > 0 ? (totalIncidents * 200000) / totalHours : 0
}
