-- Create detailed cost driver tables for aerospace manufacturing

-- Labor operations with hours, rates, and efficiency metrics
CREATE TABLE IF NOT EXISTS labor_ops (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(100) NOT NULL,
  operation VARCHAR(100) NOT NULL,
  skill_band VARCHAR(10) NOT NULL,
  std_hours_per_unit DECIMAL(10,2) NOT NULL,
  actual_hours_per_unit DECIMAL(10,2) NOT NULL,
  loaded_rate_per_hour DECIMAL(10,2) NOT NULL,
  overtime_pct DECIMAL(5,2) DEFAULT 0,
  learning_curve_slope DECIMAL(5,2) DEFAULT 85,
  utilization_pct DECIMAL(5,2) DEFAULT 85,
  yield_pct DECIMAL(5,2) DEFAULT 95
);

-- Labor stations and routing information
CREATE TABLE IF NOT EXISTS labor_stations (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(100) NOT NULL,
  station_id VARCHAR(50) NOT NULL,
  station_name VARCHAR(200) NOT NULL,
  takt_time_min DECIMAL(10,2) NOT NULL,
  crew_size INTEGER NOT NULL,
  uptime_pct DECIMAL(5,2) DEFAULT 90,
  bottleneck_flag BOOLEAN DEFAULT FALSE
);

-- Non-labor costs with detailed drivers
CREATE TABLE IF NOT EXISTS nonlabor_costs (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(100) NOT NULL,
  category VARCHAR(100) NOT NULL,
  driver VARCHAR(200) NOT NULL,
  uom VARCHAR(50) NOT NULL,
  qty_per_unit DECIMAL(10,4) NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  scrap_pct DECIMAL(5,2) DEFAULT 0,
  buy_to_fly_ratio DECIMAL(5,2) DEFAULT 1.0,
  vendor VARCHAR(200),
  nadcap VARCHAR(10) DEFAULT 'N'
);

-- Materials master data
CREATE TABLE IF NOT EXISTS materials_master (
  id SERIAL PRIMARY KEY,
  material VARCHAR(200) NOT NULL,
  form VARCHAR(100) NOT NULL,
  spec VARCHAR(200) NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  density DECIMAL(10,4),
  source_region VARCHAR(100)
);

-- Vendor master data
CREATE TABLE IF NOT EXISTS vendor_master (
  id SERIAL PRIMARY KEY,
  vendor VARCHAR(200) NOT NULL UNIQUE,
  category VARCHAR(100) NOT NULL,
  lead_time_days INTEGER NOT NULL,
  on_time_delivery_pct DECIMAL(5,2) DEFAULT 95,
  quality_ppm INTEGER DEFAULT 100
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_labor_ops_subsystem ON labor_ops(subsystem);
CREATE INDEX IF NOT EXISTS idx_labor_stations_subsystem ON labor_stations(subsystem);
CREATE INDEX IF NOT EXISTS idx_nonlabor_costs_subsystem ON nonlabor_costs(subsystem);
