-- Seed sub-part data for Wing subsystem
INSERT INTO sub_part_detail (subsystem, subsystem_slug, part_no, part_name, qty_per_unit, internal_lead_time_days, price_to_build, part_owner) VALUES
('Wing', 'wing', 'SP-W-101', 'Leading Edge Rib Assembly', 8.0, 12, 420.00, 'J. Martinez'),
('Wing', 'wing', 'SP-W-102', 'Trailing Edge Bracket', 12.0, 8, 185.00, 'K. Chen'),
('Wing', 'wing', 'SP-W-103', 'Spar Fitting (Upper)', 4.0, 15, 680.00, 'J. Martinez'),
('Wing', 'wing', 'SP-W-104', 'Spar Fitting (Lower)', 4.0, 15, 650.00, 'J. Martinez'),
('Wing', 'wing', 'SP-W-105', 'Wing Tip Fairing', 2.0, 10, 320.00, 'L. Thompson'),
('Wing', 'wing', 'SP-W-106', 'Flap Track Assembly', 2.0, 18, 1250.00, 'M. Rodriguez'),
('Wing', 'wing', 'SP-W-107', 'Aileron Hinge Bracket', 6.0, 9, 240.00, 'K. Chen'),
('Wing', 'wing', 'SP-W-108', 'Fuel Tank Access Panel', 4.0, 7, 95.00, 'L. Thompson');
