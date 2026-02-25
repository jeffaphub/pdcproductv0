-- Second-level drilldown tables for labor and non-labor cost details

-- Labor operation details table
CREATE TABLE IF NOT EXISTS labor_op_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  subsystem_slug TEXT NOT NULL,
  operation TEXT NOT NULL,
  operation_slug TEXT NOT NULL,
  line_cell TEXT NOT NULL,
  station_id TEXT NOT NULL,
  shift TEXT NOT NULL,
  crew_size INTEGER NOT NULL,
  std_hrs_per_unit REAL NOT NULL,
  actual_hrs_per_unit REAL NOT NULL,
  loaded_rate_per_hr REAL NOT NULL,
  overtime_pct REAL NOT NULL,
  uptime_pct REAL NOT NULL,
  takt_min REAL,
  cycle_min REAL,
  bottleneck_flag BOOLEAN NOT NULL,
  fpy_pct REAL NOT NULL,
  rework_hr_pct REAL NOT NULL,
  setup_min_per_lot REAL NOT NULL,
  changeover_min REAL NOT NULL,
  comments TEXT
);

CREATE INDEX idx_labor_op_subsystem ON labor_op_details(subsystem_slug);
CREATE INDEX idx_labor_op_operation ON labor_op_details(operation_slug);

-- Purchased part details table
CREATE TABLE IF NOT EXISTS purchased_part_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  subsystem_slug TEXT NOT NULL,
  part_no TEXT NOT NULL,
  part_name TEXT NOT NULL,
  supplier TEXT NOT NULL,
  country_of_origin TEXT NOT NULL,
  currency TEXT NOT NULL,
  unit_price REAL NOT NULL,
  qty_per_unit REAL NOT NULL,
  moq INTEGER NOT NULL,
  lead_time_days INTEGER NOT NULL,
  on_time_delivery_pct REAL NOT NULL,
  quality_ppm REAL NOT NULL,
  sole_source BOOLEAN NOT NULL,
  sole_source_justification TEXT,
  should_cost REAL NOT NULL,
  approved_vendors INTEGER NOT NULL,
  complexity_factor INTEGER NOT NULL
);

CREATE INDEX idx_purchased_part_subsystem ON purchased_part_details(subsystem_slug);

-- Raw material details table
CREATE TABLE IF NOT EXISTS raw_material_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  subsystem_slug TEXT NOT NULL,
  material_spec TEXT NOT NULL,
  form TEXT NOT NULL,
  supplier TEXT NOT NULL,
  region TEXT NOT NULL,
  uom TEXT NOT NULL,
  unit_price REAL NOT NULL,
  qty_per_unit REAL NOT NULL,
  buy_to_fly_ratio REAL NOT NULL,
  scrap_pct REAL NOT NULL,
  nadcap BOOLEAN NOT NULL
);

CREATE INDEX idx_raw_material_subsystem ON raw_material_details(subsystem_slug);

-- Special process details table (overhead)
CREATE TABLE IF NOT EXISTS special_process_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  subsystem_slug TEXT NOT NULL,
  process TEXT NOT NULL,
  in_house BOOLEAN NOT NULL,
  vendor TEXT,
  rate_per_cycle REAL NOT NULL,
  cycles_per_unit REAL NOT NULL,
  queue_hr REAL NOT NULL,
  touch_hr REAL NOT NULL,
  lot_size INTEGER NOT NULL,
  nadcap BOOLEAN NOT NULL
);

CREATE INDEX idx_special_process_subsystem ON special_process_details(subsystem_slug);

-- Fastener details table
CREATE TABLE IF NOT EXISTS fastener_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  family TEXT NOT NULL,
  size TEXT NOT NULL,
  coating TEXT NOT NULL,
  supplier TEXT NOT NULL,
  country_of_origin TEXT NOT NULL,
  qty INTEGER NOT NULL,
  unit_price REAL NOT NULL
);

CREATE INDEX idx_fastener_subsystem ON fastener_details(subsystem);

-- Logistics details table
CREATE TABLE IF NOT EXISTS logistics_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  mode TEXT NOT NULL,
  incoterm TEXT NOT NULL,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  distance_km REAL NOT NULL,
  weight_kg REAL NOT NULL,
  cost_per_unit REAL NOT NULL,
  carbon_kg_co2e REAL NOT NULL
);

CREATE INDEX idx_logistics_subsystem ON logistics_details(subsystem);

-- NRE tooling details table
CREATE TABLE IF NOT EXISTS nre_tooling_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  subsystem_slug TEXT NOT NULL,
  tool_id TEXT NOT NULL,
  description TEXT NOT NULL,
  capital_cost REAL NOT NULL,
  life_units INTEGER NOT NULL,
  units_built_to_date INTEGER NOT NULL,
  amortization_per_unit REAL NOT NULL,
  maintenance_per_unit REAL NOT NULL
);

CREATE INDEX idx_nre_tooling_subsystem ON nre_tooling_details(subsystem_slug);

-- Sub-part details table
CREATE TABLE IF NOT EXISTS sub_part_details (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subsystem TEXT NOT NULL,
  subsystem_slug TEXT NOT NULL,
  part_no TEXT NOT NULL,
  part_name TEXT NOT NULL,
  qty_per_unit REAL NOT NULL,
  internal_lead_time_days INTEGER NOT NULL,
  price_to_build REAL NOT NULL,
  part_owner TEXT NOT NULL
);

CREATE INDEX idx_sub_part_subsystem ON sub_part_details(subsystem_slug);
