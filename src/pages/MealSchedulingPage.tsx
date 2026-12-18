import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar, List, Plus, Edit3 } from 'lucide-react';
import { useCateringStore } from '../store/useCateringStore';
import { StatusChip } from '../components/ui/StatusChip';

const WEEK_DAYS = [
  { key: 'Mon', date: '11 May' },
  { key: 'Tue', date: '12 May' },
  { key: 'Wed', date: '13 May' },
  { key: 'Thu', date: '14 May' },
  { key: 'Fri', date: '15 May' },
  { key: 'Sat', date: '16 May' },
  { key: 'Sun', date: '17 May' },
];

export const MealSchedulingPage: React.FC = () => {
  const { mealSchedules, addToast } = useCateringStore();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedMonth, setSelectedMonth] = useState('May 2026');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Meal Scheduling</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Weekly patient meal calendar (11–17 May 2026)
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => addToast('info', 'Edit Schedule mode enabled')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE]"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Schedule
          </button>
          <button
            type="button"
            onClick={() => addToast('success', 'New meal slot scheduled')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC]"
          >
            <Plus className="w-3.5 h-3.5" />
            Schedule Meal
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous week"
            className="p-1.5 rounded-lg border border-[#EEF0F4] text-slate-600 hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg border border-[#EEF0F4] text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Today
          </button>
          <button
            type="button"
            aria-label="Next week"
            className="p-1.5 rounded-lg border border-[#EEF0F4] text-slate-600 hover:bg-slate-50"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <select
            aria-label="Select Month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="ml-2 rounded-lg border border-[#EEF0F4] px-3 py-1.5 text-xs font-medium bg-white"
          >
            <option value="May 2026">May 2026</option>
            <option value="June 2026">June 2026</option>
          </select>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('calendar')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium ${
              viewMode === 'calendar' ? 'bg-white text-[#0B63F6] shadow-sm' : 'text-slate-600'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Calendar View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium ${
              viewMode === 'list' ? 'bg-white text-[#0B63F6] shadow-sm' : 'text-slate-600'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            List View
          </button>
        </div>
      </div>

      {/* Weekly Grid */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#EEF0F4]">
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Meal</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Time</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Department</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Patient</th>
                {WEEK_DAYS.map((d) => (
                  <th key={d.key} className="px-3 py-3 text-xs font-semibold text-slate-500 uppercase whitespace-nowrap">
                    {d.key} <span className="text-[10px] font-normal text-slate-400">({d.date})</span>
                  </th>
                ))}
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Food Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {mealSchedules.map((ms) => (
                <tr key={ms.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{ms.meal}</td>
                  <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{ms.time}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">{ms.department}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => navigate(`/meal-scheduling/patient/${ms.patientId}`)}
                      className="text-left hover:underline"
                    >
                      <p className="text-xs font-semibold text-[#0B63F6]">{ms.patientName}</p>
                      <p className="text-[11px] text-slate-500">{ms.uhid}</p>
                    </button>
                  </td>
                  {WEEK_DAYS.map((d) => (
                    <td
                      key={d.key}
                      onClick={() => navigate(`/meal-scheduling/patient/${ms.patientId}`)}
                      className="px-3 py-3 cursor-pointer hover:bg-[#EBF3FE]/40 transition-colors min-w-[130px]"
                    >
                      <p className="text-xs font-medium text-slate-800">{ms.days[d.key]}</p>
                      <div className="mt-1">
                        <StatusChip label="Scheduled" />
                      </div>
                    </td>
                  ))}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusChip label={ms.foodType} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-[#EEF0F4] bg-slate-50/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <StatusChip label="Solid" /> Solid Diet
            </span>
            <span className="flex items-center gap-1.5">
              <StatusChip label="Liquid" /> Liquid Diet
            </span>
          </div>
          <span>Click on any meal to view details or make changes.</span>
        </div>
      </div>

      {/* Meal Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-[12px] border border-[#0B63F6]/20 bg-[#EBF3FE]/50 p-5">
          <p className="text-xs font-semibold text-[#0B63F6] uppercase">Breakfast Summary</p>
          <p className="text-lg font-bold text-slate-900 mt-1">120 Meals Scheduled</p>
          <p className="text-xs text-slate-600 mt-1">07:00 AM – 08:30 AM • 88 Solid, 32 Liquid</p>
        </div>
        <div className="rounded-[12px] border border-[#118D57]/20 bg-[#E7F8EE]/50 p-5">
          <p className="text-xs font-semibold text-[#118D57] uppercase">Lunch Summary</p>
          <p className="text-lg font-bold text-slate-900 mt-1">180 Meals Scheduled</p>
          <p className="text-xs text-slate-600 mt-1">12:30 PM – 02:00 PM • 140 Solid, 40 Liquid</p>
        </div>
        <div className="rounded-[12px] border border-[#D9531E]/20 bg-[#FFF4E5]/50 p-5">
          <p className="text-xs font-semibold text-[#D9531E] uppercase">Dinner Summary</p>
          <p className="text-lg font-bold text-slate-900 mt-1">118 Meals Scheduled</p>
          <p className="text-xs text-slate-600 mt-1">07:00 PM – 08:30 PM • 90 Solid, 28 Liquid</p>
        </div>
      </div>
    </div>
  );
};
