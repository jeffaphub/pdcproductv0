-- Landing Gear subsystem second-level detail data

-- Landing Gear labor operation details
INSERT INTO labor_op_details (subsystem, subsystem_slug, operation, operation_slug, line_cell, station_id, shift, crew_size, std_hrs_per_unit, actual_hrs_per_unit, loaded_rate_per_hr, overtime_pct, uptime_pct, takt_min, cycle_min, bottleneck_flag, fpy_pct, rework_hr_pct, setup_min_per_lot, changeover_min, comments) VALUES
('Landing Gear', 'landing-gear', 'Assembly', 'assembly', 'LG Line A', 'LG-10', 'Shift 1', 6, 0.95, 1.1, 105, 8, 92, 14, 15, 1, 93, 5, 18, 7, 'Strut build-up'),
('Landing Gear', 'landing-gear', 'Assembly', 'assembly', 'LG Line B', 'LG-12', 'Shift 2', 5, 0.95, 0.98, 105, 6, 93, 14, 14, 0, 94, 4, 14, 5, 'Axle/brake install'),
('Landing Gear', 'landing-gear', 'Assembly', 'assembly', 'LG Line C', 'LG-13', 'Shift 2', 4, 0.95, 0.92, 105, 5, 94, 14, 13, 0, 95, 3, 10, 4, 'Hydraulic plumb'),
('Landing Gear', 'landing-gear', 'Fastening', 'fastening', 'LG Bay 2', 'LG-22', 'Shift 1', 3, 0.35, 0.32, 90, 3, 95, 8, 8, 0, 98, 1, 6, 3, 'Torque/locking'),
('Landing Gear', 'landing-gear', 'Trim/Drill', 'trim-drill', 'LG Cell 1', 'LG-31', 'Shift 1', 2, 0.22, 0.25, 95, 0, 96, 7, 8, 0, 99, 0, 5, 2, 'Ream/fit bores'),
('Landing Gear', 'landing-gear', 'NDT/Inspection', 'ndt-inspection', 'LG Bay 4', 'LG-41', 'Shift 1', 2, 0.28, 0.3, 102, 0, 95, 15, 16, 0, 99.5, 0, 10, 4, 'Mag particle & UT'),
('Landing Gear', 'landing-gear', 'Sealant/Adhesive', 'sealant-adhesive', 'LG Line B', 'LG-15', 'Shift 2', 2, 0.15, 0.18, 98, 10, 92, 9, 10, 0, 97, 2, 6, 2, 'Corrosion protection'),
('Landing Gear', 'landing-gear', 'Test', 'test', 'LG Rig', 'LG-50', 'Shift 1', 2, 0.25, 0.3, 110, 0, 94, 25, 27, 0, 97, 0, 12, 5, 'Proof/functional test'),
('Landing Gear', 'landing-gear', 'Rework/Repair', 'rework-repair', 'LG Rework', 'LG-R', 'Shift 1', 1, 0.1, 0.15, 100, 0, 90, NULL, NULL, 0, 90, 30, 0, 0, 'Surface finish issues');

-- Landing Gear purchased part details
INSERT INTO purchased_part_details (subsystem, subsystem_slug, part_no, part_name, supplier, country_of_origin, currency, unit_price, qty_per_unit, moq, lead_time_days, on_time_delivery_pct, quality_ppm, sole_source, sole_source_justification, should_cost, approved_vendors, complexity_factor) VALUES
('Landing Gear', 'landing-gear', 'LG-001', 'Main Shock Strut', 'Parker Aerospace', 'US', 'USD', 18500, 1, 2, 85, 92, 110, 1, 'High IP & certification', 17000, 1, 5),
('Landing Gear', 'landing-gear', 'LG-006', 'Retract Actuator', 'Moog', 'US', 'USD', 6400, 1, 5, 70, 95, 140, 1, 'Proprietary servo', 5600, 1, 4),
('Landing Gear', 'landing-gear', 'LG-011', 'Wheel & Brake Assy', 'Collins', 'US', 'USD', 7200, 2, 4, 60, 94, 130, 1, 'Single qualified vendor', 6800, 1, 4),
('Landing Gear', 'landing-gear', 'LG-019', 'Steering Servo Valve', 'Eaton', 'US', 'USD', 1450, 1, 10, 55, 96, 160, 0, 'Dual source', 1300, 2, 3);

-- Landing Gear raw material details
INSERT INTO raw_material_details (subsystem, subsystem_slug, material_spec, form, supplier, region, uom, unit_price, qty_per_unit, buy_to_fly_ratio, scrap_pct, nadcap) VALUES
('Landing Gear', 'landing-gear', 'Ti-6Al-4V', 'Bar/Forge', 'Timet', 'EU', 'kg', 78, 9.0, 1.3, 5, 1),
('Landing Gear', 'landing-gear', '300M Steel', 'Bar', 'Carpenter', 'NA', 'kg', 22, 11.0, 1.2, 6, 1),
('Landing Gear', 'landing-gear', '17-4PH', 'Bar', 'Carpenter', 'NA', 'kg', 18, 6.0, 1.1, 4, 1);

-- Landing Gear special process details
INSERT INTO special_process_details (subsystem, subsystem_slug, process, in_house, vendor, rate_per_cycle, cycles_per_unit, queue_hr, touch_hr, lot_size, nadcap) VALUES
('Landing Gear', 'landing-gear', 'Heat Treat', 0, 'Bodycote', 480, 1, 0.8, 1.2, 8, 1),
('Landing Gear', 'landing-gear', 'Chrome Plate', 0, 'Sermatech', 520, 1, 1.0, 1.0, 10, 1),
('Landing Gear', 'landing-gear', 'Shot-Peen', 1, NULL, 180, 1, 0.6, 0.9, 12, 1),
('Landing Gear', 'landing-gear', 'External NDT', 0, 'NonDestructive Inc', 220, 1, 0.7, 0.6, 6, 1);

-- Landing Gear fastener details
INSERT INTO fastener_details (subsystem, family, size, coating, supplier, country_of_origin, qty, unit_price) VALUES
('Landing Gear', 'Bolt', 'NAS6206', 'Silver', 'Camloc', 'US', 120, 2.4),
('Landing Gear', 'Nut', 'MS21042-6', 'Phosphate', 'PEM', 'US', 120, 0.95),
('Landing Gear', 'Pin', 'MS20392-6', '-', 'Arconic', 'US', 60, 1.85);

-- Landing Gear logistics details
INSERT INTO logistics_details (subsystem, mode, incoterm, origin, destination, distance_km, weight_kg, cost_per_unit, carbon_kg_co2e) VALUES
('Landing Gear', 'Air', 'DDP', 'Leeds', 'Seattle', 7420, 160, 520, 920);

-- Landing Gear NRE tooling details
INSERT INTO nre_tooling_details (subsystem, subsystem_slug, tool_id, description, capital_cost, life_units, units_built_to_date, amortization_per_unit, maintenance_per_unit) VALUES
('Landing Gear', 'landing-gear', 'TL-3001', 'Strut Build Fixture', 260000, 350, 90, 743, 32),
('Landing Gear', 'landing-gear', 'TL-3002', 'Bore Honing Tool', 110000, 600, 180, 183, 10);
