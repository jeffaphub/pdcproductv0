-- Seed Wing subsystem detail data for second-level drilldowns

-- Labor operation detail
INSERT INTO labor_op_detail (subsystem, operation, line_cell, station_id, shift, crew_size, std_hrs_per_unit, actual_hrs_per_unit, loaded_rate_per_hr, overtime_pct, uptime_pct, takt_min, cycle_min, bottleneck_flag, fpy_pct, rework_hr_pct, setup_min_per_lot, changeover_min, comments) VALUES
('Wing', 'Assembly', 'Line A', 'STA-10', 'Shift 1', 6, 1.60, 1.82, 95, 0.10, 0.92, 12, 13, true, 0.95, 0.03, 18, 6, 'Torque audit focus'),
('Wing', 'Assembly', 'Line B', 'STA-12', 'Shift 2', 5, 1.60, 1.58, 95, 0.08, 0.90, 12, 11, false, 0.96, 0.02, 12, 5, 'Kitting improved'),
('Wing', 'Layup', 'Cell 1', 'LY-01', 'Shift 1', 3, 0.80, 0.90, 110, 0.12, 0.88, 20, 22, true, 0.94, 0.04, 25, 10, 'Ply kit accuracy 96%'),
('Wing', 'Fastening', 'Line A', 'FA-20', 'Shift 1', 4, 0.90, 0.88, 85, 0.05, 0.94, 10, 9, false, 0.98, 0.01, 8, 4, 'Hi-Lok mix'),
('Wing', 'Trim/Drill', 'Cell 2', 'TD-07', 'Shift 1', 2, 0.55, 0.62, 90, 0.00, 0.95, 8, 9, false, 0.99, 0.00, 6, 2, 'Tool change delays'),
('Wing', 'NDT/Inspection', 'Bay 1', 'ND-03', 'Shift 1', 2, 0.30, 0.31, 100, 0.00, 0.96, 15, 15, false, 0.995, 0.00, 10, 5, 'UT focus'),
('Wing', 'Sealant/Adhesive', 'Line B', 'SA-04', 'Shift 2', 2, 0.35, 0.42, 98, 0.10, 0.93, 9, 10, false, 0.97, 0.02, 7, 3, 'Mask/unmask heavy'),
('Wing', 'Test', 'Bench 1', 'TE-01', 'Shift 1', 1, 0.25, 0.28, 100, 0.00, 0.98, 20, 22, false, 0.98, 0.00, 5, 2, 'Functional test'),
('Wing', 'Rework/Repair', 'Cell R', 'RW-01', 'Shift 1', 1, 0.20, 0.24, 95, 0.00, 0.92, NULL, NULL, false, 0.90, 0.24, 0, 0, 'Sealant defects');

-- Adding Fuselage labor operation details
INSERT INTO labor_op_detail (subsystem, operation, line_cell, station_id, shift, crew_size, std_hrs_per_unit, actual_hrs_per_unit, loaded_rate_per_hr, overtime_pct, uptime_pct, takt_min, cycle_min, bottleneck_flag, fpy_pct, rework_hr_pct, setup_min_per_lot, changeover_min, comments) VALUES
('Fuselage', 'Assembly', 'Line A', 'FS-10', 'Shift 1', 7, 0.90, 1.05, 98, 0.10, 0.91, 12, 13, true, 0.94, 0.04, 20, 8, 'Large panel join; crane moves'),
('Fuselage', 'Assembly', 'Line B', 'FS-12', 'Shift 2', 6, 0.90, 0.88, 98, 0.06, 0.92, 12, 11, false, 0.95, 0.03, 14, 6, 'Improved kitting'),
('Fuselage', 'Fastening', 'Bay 1', 'FF-21', 'Shift 1', 5, 0.55, 0.60, 90, 0.05, 0.93, 9, 10, false, 0.97, 0.02, 8, 3, 'Hi-Lok & nutplates'),
('Fuselage', 'Trim/Drill', 'Cell 3', 'TD-05', 'Shift 1', 3, 0.35, 0.42, 92, 0.00, 0.95, 8, 10, false, 0.99, 0.00, 10, 5, 'Window/door cutouts'),
('Fuselage', 'Sealant/Adhesive', 'Line C', 'SA-03', 'Shift 1', 3, 0.28, 0.34, 96, 0.12, 0.90, 10, 12, true, 0.96, 0.03, 12, 6, 'Wet install; cure waits'),
('Fuselage', 'NDT/Inspection', 'Bay 2', 'ND-04', 'Shift 1', 2, 0.22, 0.24, 100, 0.00, 0.96, 15, 15, false, 0.995, 0.00, 8, 4, 'UT & FPI'),
('Fuselage', 'Test', 'Bench F', 'TE-02', 'Shift 1', 1, 0.12, 0.14, 100, 0.00, 0.98, 18, 20, false, 0.98, 0.00, 4, 2, 'Pressure/leak'),
('Fuselage', 'Rework/Repair', 'Cell R', 'RW-02', 'Shift 1', 1, 0.10, 0.13, 95, 0.00, 0.92, NULL, NULL, false, 0.90, 0.25, 0, 0, 'Sealant defects');

-- Adding Landing Gear labor operation details
INSERT INTO labor_op_detail (subsystem, operation, line_cell, station_id, shift, crew_size, std_hrs_per_unit, actual_hrs_per_unit, loaded_rate_per_hr, overtime_pct, uptime_pct, takt_min, cycle_min, bottleneck_flag, fpy_pct, rework_hr_pct, setup_min_per_lot, changeover_min, comments) VALUES
('Landing Gear', 'Assembly', 'LG Line A', 'LG-10', 'Shift 1', 6, 0.95, 1.10, 105, 0.08, 0.92, 14, 15, true, 0.93, 0.05, 18, 7, 'Strut build-up'),
('Landing Gear', 'Fastening', 'LG Bay 2', 'LG-22', 'Shift 1', 3, 0.35, 0.32, 90, 0.03, 0.95, 8, 8, false, 0.98, 0.01, 6, 3, 'Torque/locking'),
('Landing Gear', 'Trim/Drill', 'LG Cell 1', 'LG-31', 'Shift 1', 2, 0.22, 0.25, 95, 0.00, 0.96, 7, 8, false, 0.99, 0.00, 5, 2, 'Ream/fit bores'),
('Landing Gear', 'NDT/Inspection', 'LG Bay 4', 'LG-41', 'Shift 1', 2, 0.28, 0.30, 102, 0.00, 0.95, 15, 16, false, 0.995, 0.00, 10, 4, 'Mag particle & UT'),
('Landing Gear', 'Sealant/Adhesive', 'LG Line B', 'LG-15', 'Shift 2', 2, 0.15, 0.18, 98, 0.10, 0.92, 9, 10, false, 0.97, 0.02, 6, 2, 'Corrosion protection'),
('Landing Gear', 'Test', 'LG Rig', 'LG-50', 'Shift 1', 2, 0.25, 0.30, 110, 0.00, 0.94, 25, 27, false, 0.97, 0.00, 12, 5, 'Proof/functional test'),
('Landing Gear', 'Rework/Repair', 'LG Rework', 'LG-R', 'Shift 1', 1, 0.10, 0.15, 100, 0.00, 0.90, NULL, NULL, false, 0.90, 0.30, 0, 0, 'Surface finish issues');

-- Purchased part detail
INSERT INTO purchased_part_detail (subsystem, part_no, part_name, supplier, country_of_origin, currency, unit_price, qty_per_unit, moq, lead_time_days, on_time_delivery_pct, quality_ppm, sole_source, sole_source_justification, should_cost) VALUES
('Wing', 'WP-001', 'Flap Actuator', 'Moog', 'US', 'USD', 3200, 2, 10, 60, 94, 180, true, 'Proprietary control', 2800),
('Wing', 'WP-017', 'Angle Sensor', 'TT Electronics', 'UK', 'GBP', 145, 4, 200, 45, 96, 120, false, 'Dual source available', 130),
('Wing', 'WP-042', 'Hydraulic Pump', 'Eaton', 'US', 'USD', 1800, 1, 5, 75, 92, 220, true, 'Interface spec lock-in', 1650);

-- Adding Fuselage purchased part details
INSERT INTO purchased_part_detail (subsystem, part_no, part_name, supplier, country_of_origin, currency, unit_price, qty_per_unit, moq, lead_time_days, on_time_delivery_pct, quality_ppm, sole_source, sole_source_justification, should_cost) VALUES
('Fuselage', 'FP-010', 'Passenger Door Assy', 'Spirit Aero', 'US', 'USD', 5200, 1, 4, 70, 93, 150, true, 'Interface/DER certified', 4800),
('Fuselage', 'FP-024', 'Cargo Door Latch', 'Collins', 'US', 'USD', 380, 2, 10, 55, 96, 120, false, 'Alt supplier qualified', 340);

-- Adding Landing Gear purchased part details
INSERT INTO purchased_part_detail (subsystem, part_no, part_name, supplier, country_of_origin, currency, unit_price, qty_per_unit, moq, lead_time_days, on_time_delivery_pct, quality_ppm, sole_source, sole_source_justification, should_cost) VALUES
('Landing Gear', 'LG-001', 'Main Shock Strut', 'Parker Aerospace', 'US', 'USD', 18500, 1, 2, 85, 92, 110, true, 'High IP & certification', 17000),
('Landing Gear', 'LG-006', 'Retract Actuator', 'Moog', 'US', 'USD', 6400, 1, 5, 70, 95, 140, true, 'Proprietary servo', 5600),
('Landing Gear', 'LG-011', 'Wheel & Brake Assy', 'Collins', 'US', 'USD', 7200, 2, 4, 60, 94, 130, true, 'Single qualified vendor', 6800),
('Landing Gear', 'LG-019', 'Steering Servo Valve', 'Eaton', 'US', 'USD', 1450, 1, 10, 55, 96, 160, false, 'Dual source', 1300);

-- Raw material detail
INSERT INTO raw_material_detail (subsystem, material_spec, form, supplier, region, uom, unit_price, qty_per_unit, buy_to_fly_ratio, scrap_pct, nadcap) VALUES
('Wing', '7075-T6', 'Plate', 'Kaiser', 'NA', 'kg', 32, 6.0, 2.5, 0.06, true),
('Wing', 'IM7/8552', 'Prepreg', 'Hexcel', 'NA', 'kg', 120, 4.2, 1.7, 0.08, true),
('Wing', 'Ti-6Al-4V', 'Forging', 'Timet', 'EU', 'kg', 78, 1.2, 1.3, 0.05, true);

-- Adding Fuselage raw material details
INSERT INTO raw_material_detail (subsystem, material_spec, form, supplier, region, uom, unit_price, qty_per_unit, buy_to_fly_ratio, scrap_pct, nadcap) VALUES
('Fuselage', '2024-T3', 'Sheet', 'Alcoa', 'NA', 'kg', 24, 18.0, 2.2, 0.05, true),
('Fuselage', '7075-T6', 'Plate', 'Kaiser', 'NA', 'kg', 32, 10.5, 2.7, 0.07, true),
('Fuselage', 'IM7/8552', 'Prepreg', 'Hexcel', 'NA', 'kg', 120, 3.2, 1.6, 0.08, true),
('Fuselage', 'Nomex', 'Core', 'Plascore', 'NA', 'm2', 48, 6.0, 1.0, 0.04, true);

-- Adding Landing Gear raw material details
INSERT INTO raw_material_detail (subsystem, material_spec, form, supplier, region, uom, unit_price, qty_per_unit, buy_to_fly_ratio, scrap_pct, nadcap) VALUES
('Landing Gear', 'Ti-6Al-4V', 'Bar/Forge', 'Timet', 'EU', 'kg', 78, 9.0, 1.3, 0.05, true),
('Landing Gear', '300M Steel', 'Bar', 'Carpenter', 'NA', 'kg', 22, 11.0, 1.2, 0.06, true),
('Landing Gear', '17-4PH', 'Bar', 'Carpenter', 'NA', 'kg', 18, 6.0, 1.1, 0.04, true);

-- Special process detail
INSERT INTO special_process_detail (subsystem, process, in_house, vendor, rate_per_cycle, cycles_per_unit, queue_hr, touch_hr, lot_size, nadcap) VALUES
('Wing', 'Autoclave', true, NULL, 260, 1, 1.5, 2.0, 2, true),
('Wing', 'PAA', false, 'Bodycote', 140, 1, 0.8, 1.0, 5, true),
('Wing', 'Prime/Topcoat', true, NULL, 120, 1, 0.6, 1.2, 3, true);

-- Adding Fuselage special process details
INSERT INTO special_process_detail (subsystem, process, in_house, vendor, rate_per_cycle, cycles_per_unit, queue_hr, touch_hr, lot_size, nadcap) VALUES
('Fuselage', 'Autoclave', true, NULL, 260, 1, 1.2, 1.8, 2, true),
('Fuselage', 'PAA', false, 'Bodycote', 140, 1, 0.9, 1.2, 6, true),
('Fuselage', 'Prime/Topcoat', true, NULL, 130, 1, 0.7, 1.3, 3, true);

-- Adding Landing Gear special process details
INSERT INTO special_process_detail (subsystem, process, in_house, vendor, rate_per_cycle, cycles_per_unit, queue_hr, touch_hr, lot_size, nadcap) VALUES
('Landing Gear', 'Heat Treat', false, 'Bodycote', 480, 1, 0.8, 1.2, 8, true),
('Landing Gear', 'Chrome Plate', false, 'Sermatech', 520, 1, 1.0, 1.0, 10, true),
('Landing Gear', 'Shot-Peen', true, NULL, 180, 1, 0.6, 0.9, 12, true),
('Landing Gear', 'External NDT', false, 'NonDestructive Inc', 220, 1, 0.7, 0.6, 6, true);

-- Fastener detail
INSERT INTO fastener_detail (subsystem, family, size, coating, supplier, country_of_origin, qty, unit_price) VALUES
('Wing', 'Hi-Lok', 'HL18-6', 'Cadmium', 'Howmet', 'US', 350, 0.85),
('Wing', 'Rivet', 'AD4', '-', 'Huck', 'US', 120, 0.12);

-- Adding Fuselage fastener details
INSERT INTO fastener_detail (subsystem, family, size, coating, supplier, country_of_origin, qty, unit_price) VALUES
('Fuselage', 'Hi-Lok', 'HL18-6', 'Cadmium', 'Howmet', 'US', 950, 0.82),
('Fuselage', 'Nutplate', 'K1000-3', 'Phosphate', 'PEM', 'US', 380, 0.40),
('Fuselage', 'Rivet', 'AD4', '-', 'Huck', 'US', 1600, 0.10);

-- Adding Landing Gear fastener details
INSERT INTO fastener_detail (subsystem, family, size, coating, supplier, country_of_origin, qty, unit_price) VALUES
('Landing Gear', 'Bolt', 'NAS6206', 'Silver', 'Camloc', 'US', 120, 2.40),
('Landing Gear', 'Nut', 'MS21042-6', 'Phosphate', 'PEM', 'US', 120, 0.95),
('Landing Gear', 'Pin', 'MS20392-6', '-', 'Arconic', 'US', 60, 1.85);

-- Logistics detail
INSERT INTO logistics_detail (subsystem, mode, incoterm, origin, destination, distance_km, weight_kg, cost_per_unit, carbon_kg_co2e) VALUES
('Wing', 'Air', 'FOB', 'Birmingham', 'Seattle', 7610, 85, 420, 520);

-- Adding Fuselage logistics details
INSERT INTO logistics_detail (subsystem, mode, incoterm, origin, destination, distance_km, weight_kg, cost_per_unit, carbon_kg_co2e) VALUES
('Fuselage', 'Air', 'FOB', 'Wichita', 'Everett', 2200, 120, 350, 420);

-- Adding Landing Gear logistics details
INSERT INTO logistics_detail (subsystem, mode, incoterm, origin, destination, distance_km, weight_kg, cost_per_unit, carbon_kg_co2e) VALUES
('Landing Gear', 'Air', 'DDP', 'Leeds', 'Seattle', 7420, 160, 520, 920);

-- NRE/Tooling detail
INSERT INTO nre_tooling_detail (subsystem, tool_id, description, capital_cost, life_units, units_built_to_date, amortization_per_unit, maintenance_per_unit) VALUES
('Wing', 'TL-1001', 'Layup Mold A', 240000, 300, 95, 800, 25);

-- Adding Fuselage NRE/tooling details
INSERT INTO nre_tooling_detail (subsystem, tool_id, description, capital_cost, life_units, units_built_to_date, amortization_per_unit, maintenance_per_unit) VALUES
('Fuselage', 'TL-2101', 'Panel Drill Jig', 180000, 500, 140, 360, 18),
('Fuselage', 'TL-2102', 'Door Fit Fixture', 90000, 400, 120, 225, 12);

-- Adding Landing Gear NRE/tooling details
INSERT INTO nre_tooling_detail (subsystem, tool_id, description, capital_cost, life_units, units_built_to_date, amortization_per_unit, maintenance_per_unit) VALUES
('Landing Gear', 'TL-3001', 'Strut Build Fixture', 260000, 350, 90, 743, 32),
('Landing Gear', 'TL-3002', 'Bore Honing Tool', 110000, 600, 180, 183, 10);
