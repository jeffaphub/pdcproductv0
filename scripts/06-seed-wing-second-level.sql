-- Wing subsystem second-level detail data

-- Wing labor operation details
INSERT INTO labor_op_details (subsystem, subsystem_slug, operation, operation_slug, line_cell, station_id, shift, crew_size, std_hrs_per_unit, actual_hrs_per_unit, loaded_rate_per_hr, overtime_pct, uptime_pct, takt_min, cycle_min, bottleneck_flag, fpy_pct, rework_hr_pct, setup_min_per_lot, changeover_min, comments) VALUES
('Wing', 'wing', 'Assembly', 'assembly', 'Line A', 'STA-10', 'Shift 1', 6, 1.6, 1.82, 95, 10, 92, 12, 13, 1, 95, 3, 18, 6, 'Torque audit focus'),
('Wing', 'wing', 'Assembly', 'assembly', 'Line B', 'STA-12', 'Shift 2', 5, 1.6, 1.58, 95, 8, 90, 12, 11, 0, 96, 2, 12, 5, 'Kitting improved'),
('Wing', 'wing', 'Layup', 'layup', 'Cell 1', 'LY-01', 'Shift 1', 3, 0.8, 0.9, 110, 12, 88, 20, 22, 1, 94, 4, 25, 10, 'Ply kit accuracy 96%'),
('Wing', 'wing', 'Fastening', 'fastening', 'Line A', 'FA-20', 'Shift 1', 4, 0.9, 0.88, 85, 5, 94, 10, 9, 0, 98, 1, 8, 4, 'Hi-Lok mix'),
('Wing', 'wing', 'Trim/Drill', 'trim-drill', 'Cell 2', 'TD-07', 'Shift 1', 2, 0.55, 0.62, 90, 0, 95, 8, 9, 0, 99, 0, 6, 2, 'Tool change delays'),
('Wing', 'wing', 'NDT/Inspection', 'ndt-inspection', 'Bay 1', 'ND-03', 'Shift 1', 2, 0.3, 0.31, 100, 0, 96, 15, 15, 0, 99.5, 0, 10, 5, 'UT focus'),
('Wing', 'wing', 'Sealant/Adhesive', 'sealant-adhesive', 'Line B', 'SA-04', 'Shift 2', 2, 0.35, 0.42, 98, 10, 93, 9, 10, 0, 97, 2, 7, 3, 'Mask/unmask heavy'),
('Wing', 'wing', 'Test', 'test', 'Bench 1', 'TE-01', 'Shift 1', 1, 0.25, 0.28, 100, 0, 98, 20, 22, 0, 98, 0, 5, 2, 'Functional test'),
('Wing', 'wing', 'Rework/Repair', 'rework-repair', 'Cell R', 'RW-01', 'Shift 1', 1, 0.2, 0.24, 95, 0, 92, NULL, NULL, 0, 90, 24, 0, 0, 'Sealant defects');

-- Wing purchased part details
INSERT INTO purchased_part_details (subsystem, subsystem_slug, part_no, part_name, supplier, country_of_origin, currency, unit_price, qty_per_unit, moq, lead_time_days, on_time_delivery_pct, quality_ppm, sole_source, sole_source_justification, should_cost, approved_vendors, complexity_factor) VALUES
('Wing', 'wing', 'WP-001', 'Flap Actuator', 'Moog', 'US', 'USD', 3200, 2, 10, 60, 94, 180, 1, 'Proprietary control', 2800, 1, 5),
('Wing', 'wing', 'WP-017', 'Angle Sensor', 'TT Electronics', 'UK', 'GBP', 145, 4, 200, 45, 96, 120, 0, 'Dual source available', 130, 2, 3),
('Wing', 'wing', 'WP-042', 'Hydraulic Pump', 'Eaton', 'US', 'USD', 1800, 1, 5, 75, 92, 220, 1, 'Interface spec lock-in', 1650, 1, 4);
('Wing', 'wing', 'WP-071', 'Bolt 617 SS', 'Bolt Supply Co', 'US', 'USD', .2, 10000, 1, 2, 92, 220, 1, 'N/A', .1, 10, 1);
-- Wing raw material details
INSERT INTO raw_material_details (subsystem, subsystem_slug, material_spec, form, supplier, region, uom, unit_price, qty_per_unit, buy_to_fly_ratio, scrap_pct, nadcap) VALUES
('Wing', 'wing', '7075-T6', 'Plate', 'Kaiser', 'NA', 'kg', 32, 6.0, 2.5, 6, 1),
('Wing', 'wing', 'IM7/8552', 'Prepreg', 'Hexcel', 'NA', 'kg', 120, 4.2, 1.7, 8, 1),
('Wing', 'wing', 'Ti-6Al-4V', 'Forging', 'Timet', 'EU', 'kg', 78, 1.2, 1.3, 5, 1);

-- Wing special process details
INSERT INTO special_process_details (subsystem, subsystem_slug, process, in_house, vendor, rate_per_cycle, cycles_per_unit, queue_hr, touch_hr, lot_size, nadcap) VALUES
('Wing', 'wing', 'Autoclave', 1, NULL, 260, 1, 1.5, 2.0, 2, 1),
('Wing', 'wing', 'PAA', 0, 'Bodycote', 140, 1, 0.8, 1.0, 5, 1),
('Wing', 'wing', 'Prime/Topcoat', 1, NULL, 120, 1, 0.6, 1.2, 3, 1);

-- Wing fastener details
INSERT INTO fastener_details (subsystem, family, size, coating, supplier, country_of_origin, qty, unit_price) VALUES
('Wing', 'Hi-Lok', 'HL18-6', 'Cadmium', 'Howmet', 'US', 350, 0.85),
('Wing', 'Rivet', 'AD4', '-', 'Huck', 'US', 120, 0.12);

-- Wing logistics details
INSERT INTO logistics_details (subsystem, mode, incoterm, origin, destination, distance_km, weight_kg, cost_per_unit, carbon_kg_co2e) VALUES
('Wing', 'Air', 'FOB', 'Birmingham', 'Seattle', 7610, 85, 420, 520);

-- Wing NRE tooling details
INSERT INTO nre_tooling_details (subsystem, subsystem_slug, tool_id, description, capital_cost, life_units, units_built_to_date, amortization_per_unit, maintenance_per_unit) VALUES
('Wing', 'wing', 'TL-1001', 'Layup Mold A', 240000, 300, 95, 800, 25);

-- Wing sub-part details
INSERT INTO sub_part_details (subsystem, subsystem_slug, part_no, part_name, qty_per_unit, internal_lead_time_days, price_to_build, part_owner) VALUES
('Wing', 'wing', 'SP-W-101', 'Leading Edge Rib Assembly', 8.0, 12, 420.0, 'J. Martinez'),
('Wing', 'wing', 'SP-W-102', 'Trailing Edge Bracket', 12.0, 8, 185.0, 'K. Chen'),
('Wing', 'wing', 'SP-W-103', 'Spar Fitting (Upper)', 4.0, 15, 680.0, 'J. Martinez'),
('Wing', 'wing', 'SP-W-104', 'Spar Fitting (Lower)', 4.0, 15, 650.0, 'J. Martinez'),
('Wing', 'wing', 'SP-W-105', 'Wing Tip Fairing', 2.0, 10, 320.0, 'L. Thompson'),
('Wing', 'wing', 'SP-W-106', 'Flap Track Assembly', 2.0, 18, 1250.0, 'M. Rodriguez'),
('Wing', 'wing', 'SP-W-107', 'Aileron Hinge Bracket', 6.0, 9, 240.0, 'K. Chen'),
('Wing', 'wing', 'SP-W-108', 'Fuel Tank Access Panel', 4.0, 7, 95.0, 'L. Thompson');
