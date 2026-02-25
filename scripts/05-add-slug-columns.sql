-- Add computed slug columns to all detail tables for canonical filtering

-- labor_op_detail
ALTER TABLE labor_op_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED,
ADD COLUMN operation_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(operation, ' ', '-'))) STORED;

CREATE INDEX idx_labor_op_detail_slugs ON labor_op_detail(subsystem_slug, operation_slug);

-- purchased_part_detail
ALTER TABLE purchased_part_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED;

CREATE INDEX idx_purchased_part_detail_slug ON purchased_part_detail(subsystem_slug);

-- raw_material_detail
ALTER TABLE raw_material_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED;

CREATE INDEX idx_raw_material_detail_slug ON raw_material_detail(subsystem_slug);

-- special_process_detail
ALTER TABLE special_process_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED;

CREATE INDEX idx_special_process_detail_slug ON special_process_detail(subsystem_slug);

-- fastener_detail
ALTER TABLE fastener_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED;

CREATE INDEX idx_fastener_detail_slug ON fastener_detail(subsystem_slug);

-- logistics_detail
ALTER TABLE logistics_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED;

CREATE INDEX idx_logistics_detail_slug ON logistics_detail(subsystem_slug);

-- nre_tooling_detail
ALTER TABLE nre_tooling_detail 
ADD COLUMN subsystem_slug VARCHAR(100) GENERATED ALWAYS AS (LOWER(REPLACE(subsystem, ' ', '-'))) STORED;

CREATE INDEX idx_nre_tooling_detail_slug ON nre_tooling_detail(subsystem_slug);
