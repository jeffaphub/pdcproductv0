-- Second-level detail tables for drilldown analysis

-- Labor operation detail (line/cell/station level)
CREATE TABLE IF NOT EXISTS labor_op_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  operation VARCHAR(50) NOT NULL,
  line_cell VARCHAR(50),
  station_id VARCHAR(20),
  shift VARCHAR(20),
  crew_size INT,
  std_hrs_per_unit DECIMAL(10,3),
  actual_hrs_per_unit DECIMAL(10,3),
  loaded_rate_per_hr DECIMAL(10,2),
  overtime_pct DECIMAL(5,2),
  uptime_pct DECIMAL(5,2),
  takt_min INT,
  cycle_min INT,
  bottleneck_flag BOOLEAN,
  fpy_pct DECIMAL(5,3),
  rework_hr_pct DECIMAL(5,3),
  setup_min_per_lot INT,
  changeover_min INT,
  comments TEXT
);

-- Purchased part detail
CREATE TABLE IF NOT EXISTS purchased_part_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  part_no VARCHAR(50) NOT NULL,
  part_name VARCHAR(100),
  supplier VARCHAR(100),
  country_of_origin VARCHAR(50),
  currency VARCHAR(10),
  unit_price DECIMAL(12,2),
  qty_per_unit DECIMAL(10,3),
  moq INT,
  lead_time_days INT,
  on_time_delivery_pct DECIMAL(5,2),
  quality_ppm INT,
  sole_source BOOLEAN,
  sole_source_justification TEXT,
  should_cost DECIMAL(12,2)
);

-- Raw material detail
CREATE TABLE IF NOT EXISTS raw_material_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  material_spec VARCHAR(100) NOT NULL,
  form VARCHAR(50),
  supplier VARCHAR(100),
  region VARCHAR(50),
  uom VARCHAR(20),
  unit_price DECIMAL(10,2),
  qty_per_unit DECIMAL(10,3),
  buy_to_fly_ratio DECIMAL(5,2),
  scrap_pct DECIMAL(5,2),
  nadcap BOOLEAN
);

-- Special process detail
CREATE TABLE IF NOT EXISTS special_process_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  process VARCHAR(100) NOT NULL,
  in_house BOOLEAN,
  vendor VARCHAR(100),
  rate_per_cycle DECIMAL(10,2),
  cycles_per_unit DECIMAL(5,2),
  queue_hr DECIMAL(5,2),
  touch_hr DECIMAL(5,2),
  lot_size INT,
  nadcap BOOLEAN
);

-- Fastener detail
CREATE TABLE IF NOT EXISTS fastener_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  family VARCHAR(50),
  size VARCHAR(20),
  coating VARCHAR(50),
  supplier VARCHAR(100),
  country_of_origin VARCHAR(50),
  qty INT,
  unit_price DECIMAL(8,3)
);

-- Logistics detail
CREATE TABLE IF NOT EXISTS logistics_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  mode VARCHAR(50),
  incoterm VARCHAR(20),
  origin VARCHAR(100),
  destination VARCHAR(100),
  distance_km INT,
  weight_kg DECIMAL(10,2),
  cost_per_unit DECIMAL(10,2),
  carbon_kg_co2e DECIMAL(10,2)
);

-- NRE/Tooling detail
CREATE TABLE IF NOT EXISTS nre_tooling_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  tool_id VARCHAR(50) NOT NULL,
  description TEXT,
  capital_cost DECIMAL(12,2),
  life_units INT,
  units_built_to_date INT,
  amortization_per_unit DECIMAL(10,2),
  maintenance_per_unit DECIMAL(8,2)
);
