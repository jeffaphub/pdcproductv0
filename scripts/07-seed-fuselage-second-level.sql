-- Fuselage subsystem second-level detail data

-- Fuselage labor operation details
INSERT INTO labor_op_details (subsystem, subsystem_slug, operation, operation_slug, line_cell, station_id, shift, crew_size, std_hrs_per_unit, actual_hrs_per_unit, loaded_rate_per_hr, overtime_pct, uptime_pct, takt_min, cycle_min, bottleneck_flag, fpy_pct, rework_hr_pct, setup_min_per_lot, changeover_min, comments) VALUES
('Fuselage', 'fuselage', 'Assembly', 'assembly', 'Line A', 'FS-10', 'Shift 1', 7, 0.9, 1.05, 98, 10, 91, 12, 13, 1, 94, 4, 20, 8, 'Large panel join; crane moves'),
('Fuselage', 'fuselage', 'Assembly', 'assembly', 'Line B', 'FS-12', 'Shift 2', 6, 0.9, 0.88, 98, 6, 92, 12, 11, 0, 95, 3, 14, 6, 'Improved kitting'),
('Fuselage', 'fuselage', 'Assembly', 'assembly', 'Line C', 'FS-14', 'Shift 1', 6, 0.9, 0.92, 98, 8, 93, 12, 12, 0, 95, 3, 12, 5, 'Door surround fit-up'),
('Fuselage', 'fuselage', 'Fastening', 'fastening', 'Bay 1', 'FF-21', 'Shift 1', 5, 0.55, 0.6, 90, 5, 93, 9, 10, 0, 97, 2, 8, 3, 'Hi-Lok & nutplates'),
('Fuselage', 'fuselage', 'Trim/Drill', 'trim-drill', 'Cell 3', 'TD-05', 'Shift 1', 3, 0.35, 0.42, 92, 0, 95, 8, 10, 0, 99, 0, 10, 5, 'Window/door cutouts'),
('Fuselage', 'fuselage', 'Sealant/Adhesive', 'sealant-adhesive', 'Line C', 'SA-03', 'Shift 1', 3, 0.28, 0.34, 96, 12, 90, 10, 12, 1, 96, 3, 12, 6, 'Wet install; cure waits'),
('Fuselage', 'fuselage', 'NDT/Inspection', 'ndt-inspection', 'Bay 2', 'ND-04', 'Shift 1', 2, 0.22, 0.24, 100, 0, 96, 15, 15, 0, 99.5, 0, 8, 4, 'UT & FPI'),
('Fuselage', 'fuselage', 'Test', 'test', 'Bench F', 'TE-02', 'Shift 1', 1, 0.12, 0.14, 100, 0, 98, 18, 20, 0, 98, 0, 4, 2, 'Pressure/leak'),
('Fuselage', 'fuselage', 'Rework/Repair', 'rework-repair', 'Cell R', 'RW-02', 'Shift 1', 1, 0.1, 0.15, 95, 0, 92, NULL, NULL, 0, 90, 25, 0, 0, 'Sealant defects');

-- Fuselage purchased part details
INSERT INTO purchased_part_details (subsystem, subsystem_slug, part_no, part_name, supplier, country_of_origin, currency, unit_price, qty_per_unit, moq, lead_time_days, on_time_delivery_pct, quality_ppm, sole_source, sole_source_justification, should_cost, approved_vendors, complexity_factor) VALUES
('Fuselage', 'fuselage', 'FP-010', 'Passenger Door Assy', 'Spirit Aero', 'US', 'USD', 5200, 1, 4, 70, 93, 150, 1, 'Interface/DER certified', 4800, 1, 5),
('Fuselage', 'fuselage', 'FP-024', 'Cargo Door Latch', 'Collins', 'US', 'USD', 380, 2, 10, 55, 96, 120, 0, 'Alt supplier qualified', 340, 3, 2);

-- Fuselage raw material details
INSERT INTO raw_material_details (subsystem, subsystem_slug, material_spec, form, supplier, region, uom, unit_price, qty_per_unit, buy_to_fly_ratio, scrap_pct, nadcap) VALUES
('Fuselage', 'fuselage', '2024-T3', 'Sheet', 'Alcoa', 'NA', 'kg', 24, 18.0, 2.2, 5, 1),
('Fuselage', 'fuselage', '7075-T6', 'Plate', 'Kaiser', 'NA', 'kg', 32, 10.5, 2.7, 7, 1);

-- Fuselage special process details
INSERT INTO special_process_details (subsystem, subsystem_slug, process, in_house, vendor, rate_per_cycle, cycles_per_unit, queue_hr, touch_hr, lot_size, nadcap) VALUES
('Fuselage', 'fuselage', 'Autoclave', 1, NULL, 260, 1, 1.2, 1.8, 2, 1),
('Fuselage', 'fuselage', 'PAA', 0, 'Bodycote', 140, 1, 0.9, 1.2, 6, 1);

-- Fuselage fastener details
INSERT INTO fastener_details (subsystem, family, size, coating, supplier, country_of_origin, qty, unit_price) VALUES
('Fuselage', 'Hi-Lok', 'HL18-6', 'Cadmium', 'Howmet', 'US', 950, 0.82),
('Fuselage', 'Nutplate', 'K1000-3', 'Phosphate', 'PEM', 'US', 380, 0.95),
('Fuselage', 'Rivet', 'AD4', '-', 'Huck', 'US', 1600, 0.1);

-- Fuselage logistics details
INSERT INTO logistics_details (subsystem, mode, incoterm, origin, destination, distance_km, weight_kg, cost_per_unit, carbon_kg_co2e) VALUES
('Fuselage', 'Air', 'FOB', 'Wichita', 'Everett', 2200, 120, 350, 420);

-- Fuselage NRE tooling details
INSERT INTO nre_tooling_details (subsystem, subsystem_slug, tool_id, description, capital_cost, life_units, units_built_to_date, amortization_per_unit, maintenance_per_unit) VALUES
('Fuselage', 'fuselage', 'TL-2101', 'Panel Drill Jig', 180000, 500, 140, 360, 18),
('Fuselage', 'fuselage', 'TL-2102', 'Door Fit Fixture', 90000, 400, 120, 225, 12);
