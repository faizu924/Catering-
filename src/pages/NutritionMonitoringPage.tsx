import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Flame, Beef, Wheat, Droplet } from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { useCateringStore } from '../store/useCateringStore';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatusChip } from '../components/ui/StatusChip';

const DONUT_DATA = [
  { name: 'Carbohydrate', value: 52, color: '#0B63F6' },
  { name: 'Protein', value: 22, color: '#118D57' },
  { name: 'Fat', value: 12, color: '#F59E0B' },
  { name: 'Others', value: 14, color: '#8B5CF6' },
];

const WEEKLY_DATA = [
  { day: 'Mon', calories: 1850, protein: 70 },
  { day: 'Tue', calories: 2100, protein: 82 },
  { day: 'Wed', calories: 1920, protein: 72 },
  { day: 'Thu', calories: 2250, protein: 88 },
  { day: 'Fri', calories: 1980, protein: 75 },
  { day: 'Sat', calories: 2050, protein: 79 },
  { day: 'Sun', calories: 1920, protein: 72 },
];

const DIET_HISTORY = [
  { meal: 'Breakfast', calories: 480, protein: 18, carbs: 64, fat: 14, status: 'Completed' },
  { meal: 'Mid-Morning Snack', calories: 180, protein: 6, carbs: 26, fat: 5, status: 'Completed' },
  { meal: 'Lunch', calories: 680, protein: 26, carbs: 88, fat: 20, status: 'Completed' },
  { meal: 'Evening Snack', calories: 160, protein: 6, carbs: 22, fat: 4, status: 'Completed' },
  { meal: 'Dinner', calories: 420, protein: 16, carbs: 48, fat: 13, status: 'Pending' },
];

export const NutritionMonitoringPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { patients } = useCateringStore();
  const [selectedDate, setSelectedDate] = useState('2026-05-17');
  const [range, setRange] = useState<'7D' | '14D'>('7D');

  const currentPatient = patients.find((p) => p.id === id) || patients[0];

  const macroCards = [
    { label: 'Calories', current: '1,920', target: '2,400 kcal', pct: 80, icon: Flame, bg: 'bg-[#EBF3FE]', text: 'text-[#0B63F6]' },
    { label: 'Protein', current: '72', target: '90 g', pct: 80, icon: Beef, bg: 'bg-[#E7F8EE]', text: 'text-[#118D57]' },
    { label: 'Carbs', current: '248', target: '300 g', pct: 80, icon: Wheat, bg: 'bg-[#FFF4E5]', text: 'text-[#B76E00]' },
    { label: 'Fat', current: '56', target: '70 g', pct: 80, icon: Droplet, bg: 'bg-[#F3E8FF]', text: 'text-[#7E22CE]' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(`/diet-patients/${currentPatient.id}`)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#EEF0F4] bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Nutrition Monitoring</h1>
            <p className="text-xs text-slate-500">Daily macronutrient tracking and intake trends</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <select
            aria-label="Select Patient"
            value={currentPatient.id}
            onChange={(e) => navigate(`/diet-patients/${e.target.value}/nutrition`)}
            className="rounded-lg border border-[#EEF0F4] bg-white px-3 py-2 text-xs font-medium text-slate-700"
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.uhid})
              </option>
            ))}
          </select>
          <input
            type="date"
            aria-label="Select Date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-[#EEF0F4] bg-white px-3 py-2 text-xs text-slate-700"
          />
        </div>
      </div>

      {/* 4 Progress KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {macroCards.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">{m.label}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">
                    {m.current} <span className="text-xs font-normal text-slate-500">/ {m.target}</span>
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-xl ${m.bg} ${m.text} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <ProgressBar value={m.pct} color="blue" showLabel />
            </div>
          );
        })}
      </div>

      {/* Diet History + Right Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-[12px] border border-[#EEF0F4] shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EEF0F4]">
            <h2 className="text-sm font-semibold text-slate-900">Diet History ({selectedDate})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#EEF0F4]">
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Meal</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Calories</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Protein</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Carbs</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Fat</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {DIET_HISTORY.map((row) => (
                  <tr key={row.meal}>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-900">{row.meal}</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{row.calories} kcal</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{row.protein} g</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{row.carbs} g</td>
                    <td className="px-4 py-3 text-xs text-slate-700">{row.fat} g</td>
                    <td className="px-4 py-3">
                      <StatusChip label={row.status} />
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-semibold">
                  <td className="px-4 py-3 text-xs text-slate-900">Total</td>
                  <td className="px-4 py-3 text-xs text-slate-900">1,920 kcal</td>
                  <td className="px-4 py-3 text-xs text-slate-900">72 g</td>
                  <td className="px-4 py-3 text-xs text-slate-900">248 g</td>
                  <td className="px-4 py-3 text-xs text-slate-900">56 g</td>
                  <td className="px-4 py-3 text-xs text-[#0B63F6]">80% Goal</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Dietician Notes, Nutrition Goal, Donut */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-2">Dietician Notes</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Patient is meeting 80% of daily caloric and protein targets. Encourage completion of dinner soup to reach
              full 2,400 kcal recovery target.
            </p>
          </div>

          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Nutrition Distribution</h2>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-40 h-40 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={DONUT_DATA} dataKey="value" innerRadius={42} outerRadius={64} paddingAngle={3}>
                      {DONUT_DATA.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2 w-full">
                {DONUT_DATA.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                      {d.name}
                    </span>
                    <span className="font-semibold text-slate-900">{d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Bar Charts */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-900">Intake Trends</h2>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            {(['7D', '14D'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`px-3 py-1 rounded-md text-xs font-medium ${
                  range === r ? 'bg-white text-[#0B63F6] shadow-sm' : 'text-slate-600'
                }`}
              >
                {r === '7D' ? 'Last 7 Days' : 'Last 14 Days'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-600 mb-2">Daily Calorie Intake (Goal: 2,400 kcal)</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F4" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine y={2400} stroke="#D92D20" strokeDasharray="4 4" />
                  <Bar dataKey="calories" fill="#0B63F6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-600 mb-2">Daily Protein Intake (Goal: 90 g)</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF0F4" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine y={90} stroke="#118D57" strokeDasharray="4 4" />
                  <Bar dataKey="protein" fill="#118D57" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
