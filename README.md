# BloomLife Hospital – Catering Management System

A responsive hospital catering and clinical nutrition management application built with React 18, TypeScript, Vite, Tailwind CSS, React Router v6, Zustand, Recharts, React Hook Form + Zod, and Lucide Icons.

## Features

- **Catering Dashboard (`/dashboard`)**: KPI cards, recent patient diet list, today's meal schedule, ward distribution progress bars, and quick actions.
- **Diet Patient List (`/diet-patients`)**: Summary KPIs, multi-field filter bar, paginated patient table, and quick navigation to diet plans & nutrition monitoring.
- **Diet Plan / Consultation Details (`/diet-patients/:id`)**: Printable consultation summary with clinical info, recommended/avoid foods, daily meal schedule, and dietitian notes.
- **Schedule Diet Plan Modal**: Validated form (`react-hook-form` + `zod`) to create new patient diet plans.
- **Nutrition Monitoring (`/diet-patients/:id/nutrition`)**: Macronutrient progress cards, diet history table, distribution donut chart, and 7-day calorie/protein intake bar charts.
- **Meal Scheduling (`/meal-scheduling` & `/meal-scheduling/patient/:id`)**: Weekly patient meal calendar and individual daily meal timeline.
- **Meal Distribution (`/meal-distribution` & `/meal-distribution/:id`)**: Real-time ward delivery tracking, instant "Mark Delivered" & "Inform admin" actions, and 5-day editable patient distribution grid.
- **Kitchen Inventory (`/kitchen-inventory` & `/kitchen-inventory/update`)**: Stock KPIs, category donut chart, low-stock/expired alerts, and bulk stock editor with live status recalculation.
- **Reports (`/reports`)**: Catering analytics, area chart, insights, and CSV/PDF export.

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
