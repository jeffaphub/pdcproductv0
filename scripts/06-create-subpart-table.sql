-- Create sub_part_detail table for in-house manufactured sub-assemblies
CREATE TABLE IF NOT EXISTS sub_part_detail (
  id SERIAL PRIMARY KEY,
  subsystem VARCHAR(50) NOT NULL,
  subsystem_slug VARCHAR(50) NOT NULL,
  part_no VARCHAR(50) NOT NULL,
  part_name VARCHAR(200) NOT NULL,
  qty_per_unit DECIMAL(10,2) NOT NULL,
  internal_lead_time_days INT NOT NULL,
  price_to_build DECIMAL(10,2) NOT NULL,
  part_owner VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subpart_subsystem_slug ON sub_part_detail(subsystem_slug);
CREATE INDEX idx_subpart_part_no ON sub_part_detail(part_no);
