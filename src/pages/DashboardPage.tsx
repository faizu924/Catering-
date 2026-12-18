import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Utensils,
  HeartPulse,
  AlertTriangle,
  Plus,
  CalendarPlus,
  PackageCheck,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { KPICard } from '../components/ui/KPICard';
import { StatusChip } from '../components/ui/StatusChip';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Avatar } from '../components/ui/Avatar';
import { useCateringStore } from '../store/useCateringStore';
import { SEED_WARDS } from '../mock/seedData';

export const DashboardPage: React.FC = () => {
  const { patients, setCreatePlanModalOpen } = useCateringStore();
  const navigate = useNavigate();

  const recentPatients = patients.slice(0, 5);

  const todayMeals = [
    { name: 'Breakfast', time: '08:00 AM', count: 120, status: 'Scheduled' },
    { name: 'Lunch', time: '01:00 PM', count: 180, status: 'Scheduled' },
    { name: 'Dinner', time: '07:00 PM', count: 118, status: 'Scheduled' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Catering Dashboard</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Overview of hospital diet plans, meal schedules, ward distribution, and kitchen stock
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreatePlanModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B63F6] text-white text-sm font-medium hover:bg-[#0952CC] transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Create Diet Plan
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Diet Plans"
          value={128}
          trend="+12.5% from last month"
          subtitle="Active Plans"
          icon={ClipboardList}
          tint="blue"
        />
        <KPICard
          title="Meals Today"
          value="1,248"
          trend="+12% vs last month"
          subtitle="Meals Scheduled"
          icon={Utensils}
          tint="green"
        />
        <KPICard
          title="Special Diets"
          value={86}
          trend="+5% vs last month"
          subtitle="Patients on Special Diet"
          icon={HeartPulse}
          tint="purple"
        />
        <KPICard
          title="Inventory Alerts"
          value="₹12,580"
          trend="+15% vs last month"
          trendPositive={false}
          subtitle="Low Stock Value"
          icon={AlertTriangle}
          tint="orange"
        />
      </div>

      {/* 3-Column Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* a) Patient Diet List (Recent) */}
        <div className="lg:col-span-6 bg-white rounded-[12px] border border-[#EEF0F4] shadow-card flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EEF0F4] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Patient Diet List (Recent)</h2>
            <Link
              to="/diet-patients"
              className="text-xs font-medium text-[#0B63F6] hover:underline inline-flex items-center gap-1"
            >
              View all Patients
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-[#EEF0F4]">
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase">Patient</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase">UHID</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase">Diet Plan</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase">Calories</th>
                  <th className="px-4 py-2.5 text-[11px] font-semibold text-slate-500 uppercase">Assigned by</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {recentPatients.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => navigate(`/diet-patients/${p.id}`)}
                    className="hover:bg-slate-50/70 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={p.name} size="sm" />
                        <span className="text-xs font-semibold text-slate-900">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{p.uhid}</td>
                    <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">{p.dietPlanName}</td>
                    <td className="px-4 py-3 text-xs font-medium text-slate-900 whitespace-nowrap">
                      {p.calories} kcal
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{p.assignedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* b) Meal Schedule (Today) */}
        <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">Meal Schedule (Today)</h2>
              <Link to="/meal-scheduling" className="text-xs font-medium text-[#0B63F6] hover:underline">
                View Calendar
              </Link>
            </div>
            <div className="space-y-3">
              {todayMeals.map((m) => (
                <div
                  key={m.name}
                  className="p-3 rounded-xl border border-[#EEF0F4] bg-slate-50/50 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{m.name}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {m.time} • {m.count} meals
                    </p>
                  </div>
                  <StatusChip label={m.status} />
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 mt-4 pt-4 border-t border-[#EEF0F4]">
            <button
              type="button"
              onClick={() => navigate('/meal-scheduling')}
              className="px-3 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC] transition-colors"
            >
              Schedule Meal
            </button>
            <button
              type="button"
              onClick={() => navigate('/meal-scheduling')}
              className="px-3 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE] transition-colors"
            >
              Edit Schedule
            </button>
          </div>
        </div>

        {/* c) Distribution Status (Today) */}
        <div className="lg:col-span-3 bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">Distribution Status (Today)</h2>
              <Link to="/meal-distribution" className="text-xs font-medium text-[#0B63F6] hover:underline">
                Details
              </Link>
            </div>
            <div className="space-y-4">
              {SEED_WARDS.map((w) => {
                const pct = Math.round((w.delivered / w.totalPatients) * 100);
                return (
                  <div key={w.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{w.name}</span>
                      <span className="text-slate-500">
                        {w.totalPatients} / <span className="text-[#118D57] font-medium">{w.delivered}</span> /{' '}
                        <span className="text-[#B76E00] font-medium">{w.pending}</span>
                      </span>
                    </div>
                    <ProgressBar value={pct} showLabel />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#EEF0F4] text-[11px] text-slate-500 flex items-center justify-between">
            <span>Total / Delivered / Pending</span>
            <span className="font-medium text-slate-700">260 / 200 / 60</span>
          </div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div>
        <h2 className="text-sm font-semibold text-slate-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => setCreatePlanModalOpen(true)}
            className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 text-left hover:border-[#0B63F6]/40 hover:shadow-md transition-all flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#EBF3FE] text-[#0B63F6] flex items-center justify-center shrink-0">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Create Diet Plan</p>
              <p className="text-xs text-slate-500 mt-0.5">Assign therapeutic diet & follow-up</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/meal-scheduling')}
            className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 text-left hover:border-[#118D57]/40 hover:shadow-md transition-all flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#E7F8EE] text-[#118D57] flex items-center justify-center shrink-0">
              <CalendarPlus className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Schedule Meals</p>
              <p className="text-xs text-slate-500 mt-0.5">Manage weekly ward meal calendar</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/kitchen-inventory/update')}
            className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 text-left hover:border-[#D9531E]/40 hover:shadow-md transition-all flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#FFF4E5] text-[#D9531E] flex items-center justify-center shrink-0">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Update Inventory</p>
              <p className="text-xs text-slate-500 mt-0.5">Adjust kitchen stock & expiry dates</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
