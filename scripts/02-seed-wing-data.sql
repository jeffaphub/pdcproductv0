-- Seed data for Wing subsystem

-- Labor operations for Wing
INSERT INTO labor_ops (subsystem, operation, skill_band, std_hours_per_unit, actual_hours_per_unit, loaded_rate_per_hour, overtime_pct, learning_curve_slope, utilization_pct, yield_pct) VALUES
('Wing', 'Assembly', 'B', 1.4, 1.6, 95, 12, 87, 82, 94),
('Wing', 'Fastening', 'B', 0.8, 0.9, 85, 10, 90, 85, 96),
('Wing', 'Layup', 'A', 0.7, 0.8, 110, 8, 85, 88, 92),
('Wing', 'Trim/Drill', 'B', 0.4, 0.45, 90, 15, 88, 80, 95),
('Wing', 'Sealant/Adhesive', 'C', 0.3, 0.35, 75, 5, 92, 90, 97),
('Wing', 'NDT/Inspection', 'A', 0.25, 0.3, 100, 8, 95, 85, 98),
('Wing', 'Test', 'A', 0.15, 0.18, 105, 10, 93, 87, 99),
('Wing', 'Rework', 'B', 0.15, 0.2, 95, 20, 80, 75, 85);

-- Labor stations for Wing
INSERT INTO labor_stations (subsystem, station_id, station_name, takt_time_min, crew_size, uptime_pct, bottleneck_flag) VALUES
('Wing', 'WNG-010', 'Spar Assembly', 180, 4, 88, TRUE),
('Wing', 'WNG-020', 'Skin Layup', 240, 3, 92, FALSE),
('Wing', 'WNG-030', 'Autoclave Cure', 360, 2, 85, TRUE),
('Wing', 'WNG-040', 'Trim & Drill', 120, 3, 90, FALSE),
('Wing', 'WNG-050', 'Final Assembly', 200, 5, 87, FALSE);

-- Non-labor costs for Wing
INSERT INTO nonlabor_costs (subsystem, category, driver, uom, qty_per_unit, unit_price, scrap_pct, buy_to_fly_ratio, vendor, nadcap) VALUES
('Wing', 'Raw Material', 'IM7/8552 Prepreg', 'kg', 4.2, 120, 8, 1.7, 'Hexcel Corp', 'Y'),
('Wing', 'Raw Material', '7075-T6 Plate', 'kg', 6.0, 32, 5, 2.5, 'Alcoa', 'N'),
('Wing', 'Raw Material', 'Ti-6Al-4V Forging', 'kg', 2.8, 85, 3, 1.4, 'TIMET', 'Y'),
('Wing', 'Fasteners', 'Hi-Lok Set', 'ea', 350, 0.85, 2, 1.0, 'Alcoa Fasteners', 'N'),
('Wing', 'Fasteners', 'Rivets', 'ea', 520, 0.12, 3, 1.0, 'Cherry Aerospace', 'N'),
('Wing', 'Special Process', 'Autoclave Cure', 'cycle', 1, 260, 0, 1.0, 'In-House', 'Y'),
('Wing', 'Special Process', 'PAA (Phosphoric Acid Anodize)', 'unit', 1, 180, 0, 1.0, 'Aerospace Finishing', 'Y'),
('Wing', 'Special Process', 'Primer/Topcoat', 'unit', 1, 240, 0, 1.0, 'PPG Aerospace', 'Y'),
('Wing', 'Special Process', 'NDI/NDT Outsource', 'unit', 1, 150, 0, 1.0, 'Acuren', 'Y'),
('Wing', 'Purchased Part', 'Wing Actuator', 'ea', 2, 4500, 0, 1.0, 'Moog Aircraft', 'N'),
('Wing', 'NRE/Tooling', 'Layup Mandrel', 'unit', 0.02, 8500, 0, 1.0, 'Tooling Unlimited', 'N'),
('Wing', 'Logistics/Packaging', 'Freight & Pack', 'unit', 1, 320, 0, 1.0, 'Expeditors', 'N');

-- Materials master
INSERT INTO materials_master (material, form, spec, unit_price, density, source_region) VALUES
('IM7/8552', 'Prepreg Tape', 'AMS 3895', 120, 1.58, 'USA'),
('7075-T6', 'Plate', 'AMS 4045', 32, 2.81, 'USA'),
('Ti-6Al-4V', 'Forging', 'AMS 4928', 85, 4.43, 'USA'),
('2024-T3', 'Sheet', 'AMS 4037', 28, 2.78, 'USA'),
('Honeycomb Core', 'Hex Cell', 'AMS 4056', 95, 0.08, 'Europe');

-- Vendor master
INSERT INTO vendor_master (vendor, category, lead_time_days, on_time_delivery_pct, quality_ppm) VALUES
('Hexcel Corp', 'Raw Material', 90, 94, 150),
('Alcoa', 'Raw Material', 60, 96, 80),
('TIMET', 'Raw Material', 120, 92, 120),
('Alcoa Fasteners', 'Fasteners', 45, 98, 50),
('Cherry Aerospace', 'Fasteners', 30, 97, 60),
('Aerospace Finishing', 'Special Process', 14, 95, 200),
('PPG Aerospace', 'Special Process', 21, 93, 180),
('Acuren', 'Special Process', 10, 96, 100),
('Moog Aircraft', 'Purchased Part', 180, 90, 250),
('Tooling Unlimited', 'NRE/Tooling', 240, 88, 500),
('Expeditors', 'Logistics/Packaging', 7, 99, 50);
