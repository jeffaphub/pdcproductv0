export type PlantCapabilityRow = {
  business_unit: string
  plant: string // "Plant A – Everett"
  location_city: string
  location_region: string // state/province/country
  capability_code: string
  capability_name: string
  category: string
  available: boolean
  capacity_note?: string // e.g., "2× 8×2m autoclaves", "CMM 1.5m"
  maturity_level?: number // 1–5
  certs?: string // e.g., "Nadcap HT, NDT; ISO7; AS9100"
}

// Capability categories and their capabilities
export const capabilityCategories = [
  "Structures",
  "Composites",
  "Machining",
  "Sheet Metal & Forming",
  "Additive",
  "Welding & Braze",
  "Heat Treat",
  "Surface Treatment",
  "NDT",
  "Assembly & Integration",
  "Avionics & Electrical",
  "Space Systems",
  "Testing",
  "Tooling & Metrology",
  "Logistics/Packout",
  "Certification",
] as const

export const capabilitiesByCategory: Record<string, string[]> = {
  Structures: [
    "Fuselage Structures Assembly",
    "Wing Box Assembly",
    "Empennage Assembly",
    "Landing Gear Integration",
    "Systems Integration (Hyd/Fuel/ECS)",
  ],
  Composites: [
    "Hand Layup (Prepreg)",
    "Automated Fiber Placement (AFP)",
    "Autoclave Cure",
    "Out-of-Autoclave (OOA)",
    "Composite Trim/Drill",
    "Bonding & Honeycomb Core",
  ],
  Machining: ["CNC 3-Axis", "CNC 5-Axis", "Mill-Turn", "Grinding/Honing"],
  "Sheet Metal & Forming": ["Brake/Forming", "Stretch Forming", "Hydroforming"],
  Additive: ["Polymer AM (FDM/SLS)", "Metal AM (L-PBF/DED)"],
  "Welding & Braze": ["TIG/MIG Welding", "Spot/Resistance Welding", "Vacuum Brazing"],
  "Heat Treat": ["Solution/Precipitation HT", "Stress Relieve/Anneal"],
  "Surface Treatment": ["Anodize/Alodine", "Shot Peen", "Paint/Prime/Coatings"],
  NDT: ["Ultrasonic (UT)", "Radiographic (RT)", "Dye Penetrant (PT)", "Magnetic Particle (MT)", "Eddy Current (ET)"],
  "Assembly & Integration": [
    "Fastening/Sealant Application",
    "Fuel System Build/Test",
    "Hydraulics Build/Test",
    "Pressure/Leak Test",
  ],
  "Avionics & Electrical": ["Wire Harness Fabrication", "Avionics Bay Integration", "EMI/EMC Test"],
  "Space Systems": ["Cleanroom ISO 7", "Cleanroom ISO 8", "Thermal-Vacuum (TVAC)", "Vibration/Shock"],
  Testing: ["Static/Structural Test", "Engine/APU Test Cell", "Environmental Chambers"],
  "Tooling & Metrology": ["Tooling/Jigs & Fixtures", "CMM Metrology", "Laser Tracker Metrology"],
  "Logistics/Packout": ["Kitting & Packout", "Export/ITAR Handling"],
  Certification: ["AS9100", "Nadcap (specify in certs)"],
}

// Seed data - comprehensive dataset for all plants and capabilities
export const plantCapabilityMatrix: PlantCapabilityRow[] = [
  // Plant A – Everett (Airframes BU)
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "COMP_AUTCLV",
    capability_name: "Autoclave Cure",
    category: "Composites",
    available: true,
    capacity_note: "2× 8×2m",
    maturity_level: 4,
    certs: "AS9100; Nadcap COMP",
  },
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "MACH_5AX",
    capability_name: "CNC 5-Axis",
    category: "Machining",
    available: true,
    capacity_note: "5 machines",
    maturity_level: 5,
  },
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "STRUCT_FUSE",
    capability_name: "Fuselage Structures Assembly",
    category: "Structures",
    available: true,
    capacity_note: "3 bays",
    maturity_level: 5,
    certs: "AS9100",
  },
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "STRUCT_WING",
    capability_name: "Wing Box Assembly",
    category: "Structures",
    available: true,
    capacity_note: "2 bays",
    maturity_level: 4,
  },
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "COMP_AFP",
    capability_name: "Automated Fiber Placement (AFP)",
    category: "Composites",
    available: true,
    capacity_note: "1 machine",
    maturity_level: 3,
  },
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "NDT_UT",
    capability_name: "Ultrasonic (UT)",
    category: "NDT",
    available: true,
    maturity_level: 4,
    certs: "Nadcap NDT",
  },
  {
    business_unit: "Airframes",
    plant: "Plant A – Everett",
    location_city: "Everett",
    location_region: "WA, USA",
    capability_code: "SURF_ANOD",
    capability_name: "Anodize/Alodine",
    category: "Surface Treatment",
    available: true,
    capacity_note: "2 tanks",
    maturity_level: 3,
  },

  // Plant B – Phoenix (Avionics BU)
  {
    business_unit: "Avionics",
    plant: "Plant B – Phoenix",
    location_city: "Phoenix",
    location_region: "AZ, USA",
    capability_code: "ELEC_HARNESS",
    capability_name: "Wire Harness Fabrication",
    category: "Avionics & Electrical",
    available: true,
    capacity_note: "ISO8 4k ft²",
    maturity_level: 4,
    certs: "AS9100",
  },
  {
    business_unit: "Avionics",
    plant: "Plant B – Phoenix",
    location_city: "Phoenix",
    location_region: "AZ, USA",
    capability_code: "ELEC_AVBAY",
    capability_name: "Avionics Bay Integration",
    category: "Avionics & Electrical",
    available: true,
    capacity_note: "2 stations",
    maturity_level: 5,
  },
  {
    business_unit: "Avionics",
    plant: "Plant B – Phoenix",
    location_city: "Phoenix",
    location_region: "AZ, USA",
    capability_code: "ELEC_EMI",
    capability_name: "EMI/EMC Test",
    category: "Avionics & Electrical",
    available: true,
    capacity_note: "1 chamber",
    maturity_level: 3,
  },
  {
    business_unit: "Avionics",
    plant: "Plant B – Phoenix",
    location_city: "Phoenix",
    location_region: "AZ, USA",
    capability_code: "ASSM_FUEL",
    capability_name: "Fuel System Build/Test",
    category: "Assembly & Integration",
    available: true,
    maturity_level: 4,
  },

  // Plant C – Hawthorne (Space BU)
  {
    business_unit: "Space",
    plant: "Plant C – Hawthorne",
    location_city: "Hawthorne",
    location_region: "CA, USA",
    capability_code: "SPACE_TVAC",
    capability_name: "Thermal-Vacuum (TVAC)",
    category: "Space Systems",
    available: true,
    capacity_note: "2 chambers",
    maturity_level: 3,
  },
  {
    business_unit: "Space",
    plant: "Plant C – Hawthorne",
    location_city: "Hawthorne",
    location_region: "CA, USA",
    capability_code: "SPACE_ISO7",
    capability_name: "Cleanroom ISO 7",
    category: "Space Systems",
    available: true,
    capacity_note: "10k ft²",
    maturity_level: 5,
    certs: "ISO7",
  },
  {
    business_unit: "Space",
    plant: "Plant C – Hawthorne",
    location_city: "Hawthorne",
    location_region: "CA, USA",
    capability_code: "SPACE_VIB",
    capability_name: "Vibration/Shock",
    category: "Space Systems",
    available: true,
    capacity_note: "1 shaker",
    maturity_level: 4,
  },
  {
    business_unit: "Space",
    plant: "Plant C – Hawthorne",
    location_city: "Hawthorne",
    location_region: "CA, USA",
    capability_code: "COMP_OOA",
    capability_name: "Out-of-Autoclave (OOA)",
    category: "Composites",
    available: true,
    maturity_level: 3,
  },

  // Plant D – Cincinnati (Propulsion BU)
  {
    business_unit: "Propulsion",
    plant: "Plant D – Cincinnati",
    location_city: "Cincinnati",
    location_region: "OH, USA",
    capability_code: "TEST_APU",
    capability_name: "Engine/APU Test Cell",
    category: "Testing",
    available: true,
    capacity_note: "3 cells",
    maturity_level: 4,
  },
  {
    business_unit: "Propulsion",
    plant: "Plant D – Cincinnati",
    location_city: "Cincinnati",
    location_region: "OH, USA",
    capability_code: "WELD_TIG",
    capability_name: "TIG/MIG Welding",
    category: "Welding & Braze",
    available: true,
    capacity_note: "8 booths",
    maturity_level: 5,
    certs: "Nadcap WLD",
  },
  {
    business_unit: "Propulsion",
    plant: "Plant D – Cincinnati",
    location_city: "Cincinnati",
    location_region: "OH, USA",
    capability_code: "HT_SOLN",
    capability_name: "Solution/Precipitation HT",
    category: "Heat Treat",
    available: true,
    capacity_note: "2 furnaces",
    maturity_level: 4,
    certs: "Nadcap HT",
  },
  {
    business_unit: "Propulsion",
    plant: "Plant D – Cincinnati",
    location_city: "Cincinnati",
    location_region: "OH, USA",
    capability_code: "MACH_3AX",
    capability_name: "CNC 3-Axis",
    category: "Machining",
    available: true,
    capacity_note: "12 machines",
    maturity_level: 4,
  },

  // Plant E – Wichita (Airframes BU)
  {
    business_unit: "Airframes",
    plant: "Plant E – Wichita",
    location_city: "Wichita",
    location_region: "KS, USA",
    capability_code: "WELD_TIG",
    capability_name: "TIG/MIG Welding",
    category: "Welding & Braze",
    available: true,
    capacity_note: "10 booths",
    maturity_level: 3,
    certs: "Nadcap WLD",
  },
  {
    business_unit: "Airframes",
    plant: "Plant E – Wichita",
    location_city: "Wichita",
    location_region: "KS, USA",
    capability_code: "NDT_UT",
    capability_name: "Ultrasonic (UT)",
    category: "NDT",
    available: false,
  },
  {
    business_unit: "Airframes",
    plant: "Plant E – Wichita",
    location_city: "Wichita",
    location_region: "KS, USA",
    capability_code: "SHEET_BRAKE",
    capability_name: "Brake/Forming",
    category: "Sheet Metal & Forming",
    available: true,
    capacity_note: "4 brakes",
    maturity_level: 4,
  },
  {
    business_unit: "Airframes",
    plant: "Plant E – Wichita",
    location_city: "Wichita",
    location_region: "KS, USA",
    capability_code: "STRUCT_EMPEN",
    capability_name: "Empennage Assembly",
    category: "Structures",
    available: true,
    capacity_note: "1 bay",
    maturity_level: 3,
  },
  {
    business_unit: "Airframes",
    plant: "Plant E – Wichita",
    location_city: "Wichita",
    location_region: "KS, USA",
    capability_code: "TOOL_CMM",
    capability_name: "CMM Metrology",
    category: "Tooling & Metrology",
    available: true,
    capacity_note: "CMM 1.5m",
    maturity_level: 5,
  },
]

// Helper functions
export function getUniqueBusinessUnits(): string[] {
  return Array.from(new Set(plantCapabilityMatrix.map((row) => row.business_unit))).sort()
}

export function getUniquePlants(): string[] {
  return Array.from(new Set(plantCapabilityMatrix.map((row) => row.plant))).sort()
}

export function getUniqueRegions(): string[] {
  return Array.from(new Set(plantCapabilityMatrix.map((row) => row.location_region))).sort()
}

export function getCapabilityCategories(): string[] {
  return Object.keys(capabilitiesByCategory)
}

export function filterPlantCapabilityMatrix(filters: {
  businessUnits: string[]
  plants: string[]
  regions: string[]
  categories: string[]
  search: string
  showOnlyAvailable: boolean
}): PlantCapabilityRow[] {
  return plantCapabilityMatrix.filter((row) => {
    const buMatch = filters.businessUnits.length === 0 || filters.businessUnits.includes(row.business_unit)
    const plantMatch = filters.plants.length === 0 || filters.plants.includes(row.plant)
    const regionMatch = filters.regions.length === 0 || filters.regions.includes(row.location_region)
    const categoryMatch = filters.categories.length === 0 || filters.categories.includes(row.category)
    const searchMatch =
      filters.search === "" ||
      row.plant.toLowerCase().includes(filters.search.toLowerCase()) ||
      row.capability_name.toLowerCase().includes(filters.search.toLowerCase())
    const availableMatch = !filters.showOnlyAvailable || row.available

    return buMatch && plantMatch && regionMatch && categoryMatch && searchMatch && availableMatch
  })
}

// Get plant profile data
export function getPlantProfile(plant: string) {
  const capabilities = plantCapabilityMatrix.filter((row) => row.plant === plant && row.available)

  return {
    plant,
    business_unit: capabilities[0]?.business_unit || "",
    location: `${capabilities[0]?.location_city}, ${capabilities[0]?.location_region}` || "",
    totalCapabilities: capabilities.length,
    capabilities: capabilities.map((c) => ({
      name: c.capability_name,
      category: c.category,
      maturity: c.maturity_level,
      capacity: c.capacity_note,
      certs: c.certs,
    })),
  }
}
