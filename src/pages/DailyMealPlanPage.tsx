import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Droplets, CheckCircle2, Clock } from 'lucide-react';
import { useCateringStore } from '../store/useCateringStore';
import { Avatar } from '../components/ui/Avatar';
import { StatusChip } from '../components/ui/StatusChip';
import { ProgressBar } from '../components/ui/ProgressBar';

const TIMELINE_MEALS = [
  {
    meal: 'Breakfast',
    time: '08:00 AM',
    calories: 480,
    items: ['Vegetable Oats Upma (1 bowl)', 'Green Tea (1 cup)', 'Soaked Almonds (4 pcs)'],
    consumedAt: '08:15 AM',
    status: 'Completed',
    notes: 'Finished 100% of meal without discomfort.',
  },
  {
    meal: 'Lunch',
    time: '01:00 PM',
    calories: 680,
    items: ['Multigrain Roti (2 pcs)', 'Palak Dal (1 bowl)', 'Cucumber Salad (100g)', 'Buttermilk (1 glass)'],
    consumedAt: '01:20 PM',
    status: 'Completed',
    notes: 'Good appetite; blood sugar checked post-meal.',
  },
  {
    meal: 'Dinner',
    time: '07:00 PM',
    calories: 640,
    items: ['Phulka (2 pcs)', 'Grilled Vegetable Soup (1 bowl)', 'Sautéed Greens (100g)'],
    consumedAt: '—',
    status: 'Pending',
    notes: 'Scheduled for evening ward round.',
  },
];

export const DailyMealPlanPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { patients } = useCateringStore();
  const [dateLabel] = useState('17 May 2026');

  const patient = patients.find((p) => p.id === id) || patients[0];
  const sidebarPatients = patients.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/meal-scheduling')}
            aria-label="Back to Meal Scheduling"
            className="p-2 rounded-lg border border-[#EEF0F4] text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <Avatar name={patient.name} size="lg" />
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-lg font-bold text-slate-900">{patient.name}</h1>
              <StatusChip label={patient.status} />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {patient.uhid} • {patient.age} yrs / {patient.gender} • {patient.dietPlanName} •{' '}
              <span className="font-semibold text-slate-800">{patient.calories} kcal/day</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start lg:self-auto">
          <button type="button" aria-label="Previous day" className="p-1.5 rounded-lg border border-[#EEF0F4] hover:bg-slate-50">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 py-1.5 rounded-lg border border-[#EEF0F4] text-xs font-semibold text-slate-800">
            {dateLabel}
          </span>
          <button type="button" aria-label="Next day" className="p-1.5 rounded-lg border border-[#EEF0F4] hover:bg-slate-50">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900">Patients</h2>
              <button
                type="button"
                onClick={() => navigate('/diet-patients')}
                className="text-xs font-medium text-[#0B63F6] hover:underline"
              >
                View All Patients
              </button>
            </div>
            <div className="space-y-2">
              {sidebarPatients.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate(`/meal-scheduling/patient/${p.id}`)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-colors flex items-center gap-2.5 ${
                    p.id === patient.id
                      ? 'border-[#0B63F6] bg-[#EBF3FE]/50'
                      : 'border-[#EEF0F4] hover:bg-slate-50'
                  }`}
                >
                  <Avatar name={p.name} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">{p.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{p.ward} • {p.bed}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Daily Summary */}
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4 space-y-3 text-xs">
            <h2 className="text-sm font-semibold text-slate-900">Daily Summary</h2>
            <div className="flex justify-between">
              <span className="text-slate-500">Target</span>
              <span className="font-semibold text-slate-900">1,800 kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Consumed</span>
              <span className="font-semibold text-[#118D57]">1,160 kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Pending</span>
              <span className="font-semibold text-[#B76E00]">640 kcal</span>
            </div>
            <div className="pt-2 border-t border-[#EEF0F4]">
              <div className="flex justify-between mb-1.5">
                <span className="text-slate-500">Meals Completed</span>
                <span className="font-semibold text-slate-900">2 / 3</span>
              </div>
              <ProgressBar value={67} color="blue" />
            </div>
            <div className="pt-2 border-t border-[#EEF0F4] flex items-center justify-between">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#0B63F6]" />
                Hydration
              </span>
              <span className="font-semibold text-slate-900">1.5 L / 2.5 L</span>
            </div>
          </div>
        </div>

        {/* Right: Progress Strip + Vertical Timeline */}
        <div className="lg:col-span-9 space-y-5">
          {/* Daily Progress Overview Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-3.5 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">Breakfast</p>
                <p className="text-xs font-semibold text-[#118D57] mt-0.5">Completed</p>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#118D57]" />
            </div>
            <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-3.5 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">Lunch</p>
                <p className="text-xs font-semibold text-[#118D57] mt-0.5">Completed</p>
              </div>
              <CheckCircle2 className="w-4 h-4 text-[#118D57]" />
            </div>
            <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-3.5 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500">Dinner</p>
                <p className="text-xs font-semibold text-[#B76E00] mt-0.5">Pending</p>
              </div>
              <Clock className="w-4 h-4 text-[#B76E00]" />
            </div>
            <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-3.5">
              <p className="text-[11px] text-slate-500">Daily Target</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">1,800 kcal</p>
            </div>
          </div>

          {/* Vertical Timeline */}
          <div className="space-y-4">
            {TIMELINE_MEALS.map((m) => (
              <div
                key={m.meal}
                className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 grid grid-cols-1 md:grid-cols-12 gap-4"
              >
                <div className="md:col-span-7 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      {m.meal} <span className="text-xs font-normal text-slate-500">({m.time})</span>
                    </h3>
                    <span className="text-xs font-semibold text-[#0B63F6]">{m.calories} kcal</span>
                  </div>
                  <ul className="space-y-1">
                    {m.items.map((item) => (
                      <li key={item} className="text-xs text-slate-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 md:border-l md:border-[#EEF0F4] md:pl-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Status</span>
                    <StatusChip label={m.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Consumed At</span>
                    <span className="font-medium text-slate-800">{m.consumedAt}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Notes</span>
                    <p className="text-slate-700 mt-0.5">{m.notes}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
