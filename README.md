# Product Unit Cost Dashboard

A comprehensive aerospace manufacturing cost analysis dashboard built with Next.js, featuring detailed driver analysis and what-if scenario planning.

## Features

### Overview Dashboard
- **KPI Tiles**: Current Unit Cost, Target, Gap, YTD Savings, Potential Savings
- **Interactive Visualizations**: Stacked bar charts, sunburst, treemap, cost trends
- **Filtering**: By subsystem, cost category, and date version
- **Drill-down**: Click any subsystem bar to access detailed driver analysis

### Enhanced Drilldown View (Wing Subsystem)

When you click on the Wing subsystem, you'll access a comprehensive driver analysis with:

#### 1. Driver Summary Cards
- Labor Hours/Unit (Actual vs Standard)
- Average Loaded Rate ($/hr)
- Overtime Percentage
- First-Pass Yield & Rework Hours
- Material Yield (Buy-to-Fly ratio)
- Scrap Percentage
- Special Process Cost per Unit
- Tooling/NRE Amortized Cost

#### 2. Side-by-Side Charts
- **Labor Drivers Pareto**: Cost breakdown by operation (Assembly, Fastening, Layup, etc.)
- **Non-Labor Drivers**: Cost breakdown by category (Raw Materials, Special Processes, etc.)
- **Time Trends**: 12-period historical view of key metrics

#### 3. Detailed Driver Table
- Comprehensive list of all cost drivers
- Current vs Target comparison
- Cost impact and sensitivity analysis
- Owner assignment and mitigation ideas
- Export to CSV functionality

#### 4. Operations & BOM Pane
- **Routing/Stations Tab**: Manufacturing stations with takt time, crew size, uptime, and bottleneck identification
- **Indented BOM Tab**: Complete bill of materials with specs, quantities, pricing, scrap rates, buy-to-fly ratios, vendor info, and NADCAP certification

#### 5. Variance Waterfall
- Visual breakdown of cost changes vs prior period
- Shows impact of material prices, learning curve, overtime, yield/scrap, and special processes

#### 6. What-If Analysis
- Interactive sliders for Learning Curve Slope (80-95%)
- Material Scrap Percentage adjustment (0-15%)
- Real-time cost impact calculations

## Database Setup

The dashboard includes SQL scripts to create and seed detailed cost driver tables:

### Tables
- `labor_ops`: Labor operations with hours, rates, overtime, learning curves, and efficiency metrics
- `labor_stations`: Manufacturing routing and station information
- `nonlabor_costs`: Material costs, special processes, purchased parts with detailed drivers
- `materials_master`: Material specifications and pricing
- `vendor_master`: Vendor performance metrics

### Running Scripts
1. Connect a database integration (Supabase or Neon recommended)
2. Navigate to the Scripts section
3. Run `01-create-tables.sql` to create the schema
4. Run `02-seed-wing-data.sql` to populate Wing subsystem data

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **UI Components**: shadcn/ui with Radix UI primitives
- **Charts**: Recharts for all visualizations
- **Styling**: Tailwind CSS v4
- **Type Safety**: TypeScript

## Cost Driver Libraries

### Labor Cost Drivers
- Hours/Unit by Operation (Assembly, Fastening, Layup, Trim/Drill, Sealant/Adhesive, NDT/Inspection, Test, Rework)
- Skill Band Mix (A/B/C) & Loaded Rate
- Overtime % / Shift Premium
- Learning Curve Slope
- First-Pass Yield % / Rework Hours %
- Utilization/Uptime %

### Non-Labor Cost Drivers
- **Raw Materials**: Aluminum alloys, Titanium, Carbon prepreg, Fasteners
  - Drivers: Unit Price, Buy-to-Fly Ratio, Scrap %, Cut Nest Efficiency
- **Special Processes**: Autoclave Cure, Heat Treat, Anodize/PAA, Shot-Peen, Coatings
  - Drivers: Process Rate, Cycle Hours, Outsourced vs In-house
- **Purchased Parts**: Actuators, pumps, sensors
  - Drivers: Piece Price, Sourcing Region, Should-Cost gap
- **Tooling/NRE**: Tools, fixtures, mandrels, molds
  - Drivers: Amortization Volume, Tool Maintenance

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Future Enhancements

- Expand detailed driver analysis to all subsystems
- Add user authentication and role-based access
- Implement data persistence with database integration
- Add export functionality for all visualizations
- Create custom reporting and dashboards
