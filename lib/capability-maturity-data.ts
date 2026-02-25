export type CapabilityMaturityRow = {
  plant: string
  capability: string
  maturity_level: number
  monthly_capacity_units?: number
  last_update?: string
}

// In-memory dataset matching the screenshot specification
export const capabilityMaturityData: CapabilityMaturityRow[] = [
  // Plant A
  {
    plant: "Plant A",
    capability: "Empennage",
    maturity_level: 4,
    monthly_capacity_units: 450,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Left Engine",
    maturity_level: 3,
    monthly_capacity_units: 320,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Right Engine",
    maturity_level: 3,
    monthly_capacity_units: 320,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Cockpit",
    maturity_level: 5,
    monthly_capacity_units: 500,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Avionics Suite",
    maturity_level: 4,
    monthly_capacity_units: 380,
    last_update: "2025-11-01",
  },
  { plant: "Plant A", capability: "APU", maturity_level: 3, monthly_capacity_units: 290, last_update: "2025-11-01" },
  {
    plant: "Plant A",
    capability: "Cabin Interior",
    maturity_level: 5,
    monthly_capacity_units: 520,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Flight System Control",
    maturity_level: 4,
    monthly_capacity_units: 410,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Fuel System",
    maturity_level: 3,
    monthly_capacity_units: 340,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Hydraulic System",
    maturity_level: 4,
    monthly_capacity_units: 430,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Fuselage",
    maturity_level: 5,
    monthly_capacity_units: 550,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Left Wing",
    maturity_level: 4,
    monthly_capacity_units: 460,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Right Wing",
    maturity_level: 4,
    monthly_capacity_units: 460,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Nose Gear",
    maturity_level: 3,
    monthly_capacity_units: 310,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Rear Gear C/L/R",
    maturity_level: 3,
    monthly_capacity_units: 300,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Satellite Payload Integration",
    maturity_level: 2,
    monthly_capacity_units: 150,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Satellite Structures",
    maturity_level: 2,
    monthly_capacity_units: 180,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Radar Systems",
    maturity_level: 3,
    monthly_capacity_units: 280,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Communication Systems",
    maturity_level: 4,
    monthly_capacity_units: 400,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant A",
    capability: "Composites",
    maturity_level: 4,
    monthly_capacity_units: 440,
    last_update: "2025-11-01",
  },

  // Plant B
  {
    plant: "Plant B",
    capability: "Empennage",
    maturity_level: 3,
    monthly_capacity_units: 330,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Left Engine",
    maturity_level: 4,
    monthly_capacity_units: 420,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Right Engine",
    maturity_level: 4,
    monthly_capacity_units: 420,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Cockpit",
    maturity_level: 3,
    monthly_capacity_units: 310,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Avionics Suite",
    maturity_level: 3,
    monthly_capacity_units: 340,
    last_update: "2025-11-01",
  },
  { plant: "Plant B", capability: "APU", maturity_level: 4, monthly_capacity_units: 430, last_update: "2025-11-01" },
  {
    plant: "Plant B",
    capability: "Cabin Interior",
    maturity_level: 2,
    monthly_capacity_units: 200,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Flight System Control",
    maturity_level: 3,
    monthly_capacity_units: 350,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Fuel System",
    maturity_level: 4,
    monthly_capacity_units: 450,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Hydraulic System",
    maturity_level: 3,
    monthly_capacity_units: 360,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Fuselage",
    maturity_level: 3,
    monthly_capacity_units: 380,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Left Wing",
    maturity_level: 3,
    monthly_capacity_units: 370,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Right Wing",
    maturity_level: 3,
    monthly_capacity_units: 370,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Nose Gear",
    maturity_level: 4,
    monthly_capacity_units: 440,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Rear Gear C/L/R",
    maturity_level: 4,
    monthly_capacity_units: 430,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Satellite Payload Integration",
    maturity_level: 3,
    monthly_capacity_units: 320,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Satellite Structures",
    maturity_level: 3,
    monthly_capacity_units: 330,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Radar Systems",
    maturity_level: 4,
    monthly_capacity_units: 460,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Communication Systems",
    maturity_level: 3,
    monthly_capacity_units: 350,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant B",
    capability: "Composites",
    maturity_level: 5,
    monthly_capacity_units: 530,
    last_update: "2025-11-01",
  },

  // Plant C
  {
    plant: "Plant C",
    capability: "Empennage",
    maturity_level: 2,
    monthly_capacity_units: 190,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Left Engine",
    maturity_level: 2,
    monthly_capacity_units: 170,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Right Engine",
    maturity_level: 2,
    monthly_capacity_units: 170,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Cockpit",
    maturity_level: 2,
    monthly_capacity_units: 180,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Avionics Suite",
    maturity_level: 2,
    monthly_capacity_units: 160,
    last_update: "2025-11-01",
  },
  { plant: "Plant C", capability: "APU", maturity_level: 2, monthly_capacity_units: 150, last_update: "2025-11-01" },
  {
    plant: "Plant C",
    capability: "Cabin Interior",
    maturity_level: 3,
    monthly_capacity_units: 310,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Flight System Control",
    maturity_level: 2,
    monthly_capacity_units: 175,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Fuel System",
    maturity_level: 2,
    monthly_capacity_units: 165,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Hydraulic System",
    maturity_level: 2,
    monthly_capacity_units: 185,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Fuselage",
    maturity_level: 2,
    monthly_capacity_units: 200,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Left Wing",
    maturity_level: 2,
    monthly_capacity_units: 195,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Right Wing",
    maturity_level: 2,
    monthly_capacity_units: 195,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Nose Gear",
    maturity_level: 2,
    monthly_capacity_units: 155,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Rear Gear C/L/R",
    maturity_level: 2,
    monthly_capacity_units: 145,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Satellite Payload Integration",
    maturity_level: 4,
    monthly_capacity_units: 420,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Satellite Structures",
    maturity_level: 4,
    monthly_capacity_units: 440,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Radar Systems",
    maturity_level: 2,
    monthly_capacity_units: 160,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Communication Systems",
    maturity_level: 2,
    monthly_capacity_units: 170,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant C",
    capability: "Composites",
    maturity_level: 3,
    monthly_capacity_units: 300,
    last_update: "2025-11-01",
  },

  // Plant D
  {
    plant: "Plant D",
    capability: "Empennage",
    maturity_level: 3,
    monthly_capacity_units: 350,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Left Engine",
    maturity_level: 5,
    monthly_capacity_units: 510,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Right Engine",
    maturity_level: 5,
    monthly_capacity_units: 510,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Cockpit",
    maturity_level: 4,
    monthly_capacity_units: 410,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Avionics Suite",
    maturity_level: 5,
    monthly_capacity_units: 520,
    last_update: "2025-11-01",
  },
  { plant: "Plant D", capability: "APU", maturity_level: 5, monthly_capacity_units: 530, last_update: "2025-11-01" },
  {
    plant: "Plant D",
    capability: "Cabin Interior",
    maturity_level: 3,
    monthly_capacity_units: 320,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Flight System Control",
    maturity_level: 5,
    monthly_capacity_units: 540,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Fuel System",
    maturity_level: 5,
    monthly_capacity_units: 500,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Hydraulic System",
    maturity_level: 5,
    monthly_capacity_units: 515,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Fuselage",
    maturity_level: 4,
    monthly_capacity_units: 470,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Left Wing",
    maturity_level: 5,
    monthly_capacity_units: 525,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Right Wing",
    maturity_level: 5,
    monthly_capacity_units: 525,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Nose Gear",
    maturity_level: 5,
    monthly_capacity_units: 505,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Rear Gear C/L/R",
    maturity_level: 5,
    monthly_capacity_units: 510,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Satellite Payload Integration",
    maturity_level: 1,
    monthly_capacity_units: 80,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Satellite Structures",
    maturity_level: 1,
    monthly_capacity_units: 90,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Radar Systems",
    maturity_level: 5,
    monthly_capacity_units: 535,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Communication Systems",
    maturity_level: 5,
    monthly_capacity_units: 545,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant D",
    capability: "Composites",
    maturity_level: 3,
    monthly_capacity_units: 330,
    last_update: "2025-11-01",
  },

  // Plant E
  {
    plant: "Plant E",
    capability: "Empennage",
    maturity_level: 1,
    monthly_capacity_units: 50,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Left Engine",
    maturity_level: 1,
    monthly_capacity_units: 60,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Right Engine",
    maturity_level: 1,
    monthly_capacity_units: 60,
    last_update: "2025-11-01",
  },
  { plant: "Plant E", capability: "Cockpit", maturity_level: 1, monthly_capacity_units: 55, last_update: "2025-11-01" },
  {
    plant: "Plant E",
    capability: "Avionics Suite",
    maturity_level: 1,
    monthly_capacity_units: 65,
    last_update: "2025-11-01",
  },
  { plant: "Plant E", capability: "APU", maturity_level: 1, monthly_capacity_units: 70, last_update: "2025-11-01" },
  {
    plant: "Plant E",
    capability: "Cabin Interior",
    maturity_level: 1,
    monthly_capacity_units: 75,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Flight System Control",
    maturity_level: 1,
    monthly_capacity_units: 45,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Fuel System",
    maturity_level: 1,
    monthly_capacity_units: 55,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Hydraulic System",
    maturity_level: 1,
    monthly_capacity_units: 60,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Fuselage",
    maturity_level: 1,
    monthly_capacity_units: 85,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Left Wing",
    maturity_level: 1,
    monthly_capacity_units: 80,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Right Wing",
    maturity_level: 1,
    monthly_capacity_units: 80,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Nose Gear",
    maturity_level: 1,
    monthly_capacity_units: 50,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Rear Gear C/L/R",
    maturity_level: 1,
    monthly_capacity_units: 45,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Satellite Payload Integration",
    maturity_level: 5,
    monthly_capacity_units: 550,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Satellite Structures",
    maturity_level: 5,
    monthly_capacity_units: 560,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Radar Systems",
    maturity_level: 1,
    monthly_capacity_units: 70,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Communication Systems",
    maturity_level: 1,
    monthly_capacity_units: 65,
    last_update: "2025-11-01",
  },
  {
    plant: "Plant E",
    capability: "Composites",
    maturity_level: 2,
    monthly_capacity_units: 150,
    last_update: "2025-11-01",
  },
]

export const maturityDefinitions = [
  { level: 1, label: "Nascent", description: "No current capability; major investment (18–36 mo)", color: "#d73027" },
  {
    level: 2,
    label: "Developing",
    description: "Limited capability; high defect risk (12–18 mo to full)",
    color: "#fc8d59",
  },
  { level: 3, label: "Established", description: "Proven; ready in ≤6 mo", color: "#fee08b" },
  {
    level: 4,
    label: "Advanced",
    description: "Optimized; can take complex variants; ready in ≤3 mo",
    color: "#a6d96a",
  },
  { level: 5, label: "Expert", description: "Industry-leading; immediate deployment", color: "#1a9850" },
]

export function getMaturityColor(level: number): string {
  const definition = maturityDefinitions.find((d) => d.level === level)
  return definition?.color || "#cccccc"
}

export function getMaturityLabel(level: number): string {
  const definition = maturityDefinitions.find((d) => d.level === level)
  return definition?.label || "Unknown"
}

export function getMaturityDescription(level: number): string {
  const definition = maturityDefinitions.find((d) => d.level === level)
  return definition?.description || "No description available"
}

// Get unique plants and capabilities for filters
export function getUniquePlants(): string[] {
  return Array.from(new Set(capabilityMaturityData.map((row) => row.plant))).sort()
}

export function getUniqueCapabilities(): string[] {
  return Array.from(new Set(capabilityMaturityData.map((row) => row.capability)))
}

// Filter capability maturity data
export function filterCapabilityData(
  plants: string[],
  capabilitySearch: string,
  minMaturity: number,
): CapabilityMaturityRow[] {
  return capabilityMaturityData.filter((row) => {
    const plantMatch = plants.length === 0 || plants.includes(row.plant)
    const capabilityMatch =
      capabilitySearch === "" || row.capability.toLowerCase().includes(capabilitySearch.toLowerCase())
    const maturityMatch = row.maturity_level >= minMaturity
    return plantMatch && capabilityMatch && maturityMatch
  })
}
