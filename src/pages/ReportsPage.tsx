import React, { useMemo, useState } from 'react';
import {
  Utensils,
  Users,
  HeartPulse,
  Clock,
  CheckCircle2,
  Download,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { KPICard } from '../components/ui/KPICard';
import { StatusChip } from '../components/ui/StatusChip';
import { DataTable, type Column } from '../components/ui/DataTable';
import { useCateringStore } from '../store/useCateringStore';
import type { Report } from '../types';

const CHART_DATA = [
  { day: '11 May', meals: 810 },
  { day: '12 May', meals: 845 },
  { day: '13 May', meals: 830 },
  { day: '14 May', meals: 890 },
  { day: '15 May', meals: 870 },
  { day: '16 May', meals: 828 },
  { day: '17 May', meals: 840 },
];

export const ReportsPage: React.FC = () => {
  const { reports, addToast } = useCateringStore();
  const [wardFilter, setWardFilter] = useState('All');
  const [dietTypeFilter, setDietTypeFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      const matchWard = wardFilter === 'All' || r.ward === wardFilter;
      const matchDate = !dateFilter || r.date === dateFilter;
      return matchWard && matchDate;
    });
  }, [reports, wardFilter, dateFilter]);

  const handleExportCSV = () => {
    const header = 'Date,Ward,Meals Served,Special Diet Meals,Pending Meals,Status\n';
    const rows = filtered
      .map((r) => `${r.date},${r.ward},${r.mealsServed},${r.specialDietMeals},${r.pendingMeals},${r.status}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bloomlife-catering-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    addToast('success', 'Exported catering report as CSV');
  };

  const columns: Column<Report>[] = [
    { key: 'date', header: 'Date', render: (r) => <span className="text-xs font-medium text-slate-800">{r.date}</span> },
    { key: 'ward', header: 'Ward', render: (r) => <span className="text-xs text-slate-700">{r.ward}</span> },
    { key: 'mealsServed', header: 'Meals Served', render: (r) => <span className="text-xs font-semibold text-slate-900">{r.mealsServed}</span> },
    { key: 'specialDietMeals', header: 'Special Diet Meals', render: (r) => <span className="text-xs text-slate-700">{r.specialDietMeals}</span> },
    { key: 'pendingMeals', header: 'Pending Meals', render: (r) => <span className="text-xs text-slate-700">{r.pendingMeals}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusChip label={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Reports</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Hospital catering analytics, ward delivery performance, and exportable summaries
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE]"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC]"
          >
            <Download className="w-3.5 h-3.5" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4 flex flex-wrap items-center gap-3">
        <input
          type="date"
          aria-label="Filter by Date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs"
        />
        <select
          aria-label="Filter by Ward"
          value={wardFilter}
          onChange={(e) => setWardFilter(e.target.value)}
          className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Wards</option>
          <option value="General Ward">General Ward</option>
          <option value="ICU">ICU</option>
          <option value="Pediatrics">Pediatrics</option>
        </select>
        <select
          aria-label="Filter by Diet Type"
          value={dietTypeFilter}
          onChange={(e) => setDietTypeFilter(e.target.value)}
          className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Diet Types</option>
          <option value="Solid">Solid</option>
          <option value="Liquid">Liquid</option>
        </select>
        <button
          type="button"
          onClick={() => {
            setWardFilter('All');
            setDietTypeFilter('All');
            setDateFilter('');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#EEF0F4] text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard title="Total Meals Served" value="18,742" trend="+8.4%" icon={Utensils} tint="blue" />
        <KPICard title="Patients Served" value="1,248" trend="+4.2%" icon={Users} tint="green" />
        <KPICard title="Special Diet Meals" value="2,315" trend="+6.1%" icon={HeartPulse} tint="purple" />
        <KPICard title="Pending Deliveries" value={78} trend="-12%" icon={Clock} tint="orange" />
        <KPICard title="Meal Delivery Rate" value="96.4%" trend="+1.2%" icon={CheckCircle2} tint="green" />
      </div>

      {/* Table + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <DataTable columns={columns} data={filtered} keyExtractor={(r) => r.id} />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Meals Served Summary</h2>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="mealsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0B63F6" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0B63F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F4" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="meals" stroke="#0B63F6" strokeWidth={2} fill="url(#mealsGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-2.5">
            <h2 className="text-sm font-semibold text-slate-900">Report Insights</h2>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>• ICU achieved 100% on-time meal delivery across all 3 shifts.</li>
              <li>• Special therapeutic diets increased by 6.1% compared to last month.</li>
              <li>• Pediatrics evening snack pending rate reduced by 12%.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
