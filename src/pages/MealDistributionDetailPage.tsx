import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Printer, CheckCircle2, XCircle } from 'lucide-react';
import { useCateringStore } from '../store/useCateringStore';
import { Avatar } from '../components/ui/Avatar';
import { StatusChip } from '../components/ui/StatusChip';

const INITIAL_5DAY_GRID = [
  { day: 'Day 1 (13 May)', breakfast: 'Delivered', lunch: 'Delivered', evening: 'Delivered', dinner: 'Delivered', night: 'Delivered' },
  { day: 'Day 2 (14 May)', breakfast: 'Delivered', lunch: 'Delivered', evening: 'Delivered', dinner: 'Delivered', night: 'Delivered' },
  { day: 'Day 3 (15 May)', breakfast: 'Delivered', lunch: 'Missing', evening: 'Delivered', dinner: 'Delivered', night: 'Pending' },
  { day: 'Day 4 (16 May)', breakfast: 'Delivered', lunch: 'Delivered', evening: 'Pending', dinner: 'Pending', night: 'Pending' },
  { day: 'Day 5 (17 May)', breakfast: 'Delivered', lunch: 'Pending', evening: 'Pending', dinner: 'Pending', night: 'Pending' },
];

export const MealDistributionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { patients, addToast } = useCateringStore();
  const [grid, setGrid] = useState(INITIAL_5DAY_GRID);

  const patient = patients.find((p) => p.id === id) || patients[0];

  const handleStatusChange = (dayIdx: number, field: keyof (typeof INITIAL_5DAY_GRID)[0], value: string) => {
    setGrid((prev) =>
      prev.map((row, idx) => (idx === dayIdx ? { ...row, [field]: value } : row))
    );
    addToast('success', 'Meal distribution status updated');
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/meal-distribution')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#EEF0F4] bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <h1 className="text-xl font-bold text-slate-900">Patient Meal Distribution Detail</h1>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC] self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          Print & Download
        </button>
      </div>

      {/* Patient Header + Diet Info + Missing Diet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
          <div className="flex items-center gap-3 border-b border-[#EEF0F4] pb-3">
            <Avatar name={patient.name} size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-slate-900">{patient.name}</h2>
                <StatusChip label="Inpatient" />
              </div>
              <p className="text-xs text-slate-500">{patient.uhid}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <span className="text-slate-500">Ward / Room-Bed</span>
            <span className="font-medium text-slate-800">{patient.ward} • {patient.bed}</span>
            <span className="text-slate-500">Age / Gender</span>
            <span className="text-slate-800">{patient.age} yrs / {patient.gender}</span>
            <span className="text-slate-500">Admitted</span>
            <span className="text-slate-800">{patient.admittedDate || '2026-05-09'}</span>
            <span className="text-slate-500">Expected Discharge</span>
            <span className="text-slate-800">{patient.expectedDischarge || '2026-05-20'}</span>
            <span className="text-slate-500">Consultant</span>
            <span className="text-slate-800">{patient.consultant || 'Dr. Arvind Kumar'}</span>
            <span className="text-slate-500">Phone</span>
            <span className="text-slate-800">{patient.contact}</span>
          </div>
        </div>

        <div className="lg:col-span-4 print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 border-b border-[#EEF0F4] pb-3">Diet Information</h2>
          <div className="grid grid-cols-2 gap-y-2.5 text-xs">
            <span className="text-slate-500">Diet Plan</span>
            <span className="font-semibold text-slate-900">{patient.dietPlanName}</span>
            <span className="text-slate-500">Diet Type</span>
            <span><StatusChip label={patient.dietType} /></span>
            <span className="text-slate-500">Food Type</span>
            <span><StatusChip label={patient.foodType} /></span>
            <span className="text-slate-500">Daily Calories</span>
            <span className="font-semibold text-slate-900">{patient.calories} kcal</span>
            <span className="text-slate-500">Assigned By</span>
            <span className="text-slate-800">{patient.assignedBy}</span>
          </div>
        </div>

        <div className="lg:col-span-3 print-card bg-[#FFE9E9]/50 rounded-[12px] border border-[#D92D20]/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#D92D20]">
              <AlertTriangle className="w-5 h-5" />
              <h2 className="text-sm font-bold">Missing Diet Alert</h2>
            </div>
            <p className="text-xs text-slate-700 mt-2 leading-relaxed">
              Day 3 Lunch tray was reported missing during ward round. Escalate immediately to kitchen & admin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToast('info', `Missing diet escalated to Admin for ${patient.name}`)}
            className="mt-4 w-full py-2 rounded-lg bg-[#D92D20] text-white text-xs font-semibold hover:bg-red-700 transition-colors"
          >
            Inform to Admin
          </button>
        </div>
      </div>

      {/* Detailed Meal Distribution Table (5 days, editable) */}
      <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EEF0F4]">
          <h2 className="text-sm font-semibold text-slate-900">Detailed Meal Distribution (5 Days)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#EEF0F4]">
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Breakfast</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Lunch</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Evening Snack</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Dinner</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Night Snack</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {grid.map((row, idx) => (
                <tr key={row.day}>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{row.day}</td>
                  {(['breakfast', 'lunch', 'evening', 'dinner', 'night'] as const).map((field) => (
                    <td key={field} className="px-4 py-3">
                      <select
                        aria-label={`${row.day} ${field}`}
                        value={row[field]}
                        onChange={(e) => handleStatusChange(idx, field, e.target.value)}
                        className="rounded-lg border border-[#EEF0F4] px-2.5 py-1 text-xs bg-white"
                      >
                        <option value="Delivered">Delivered</option>
                        <option value="Pending">Pending</option>
                        <option value="Missing">Missing</option>
                      </select>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Separator Food: Allowed vs Avoid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
          <h2 className="text-sm font-semibold text-[#118D57] mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Allowed Foods
          </h2>
          <div className="flex flex-wrap gap-2">
            {['Oats', 'Multigrain Roti', 'Steamed Greens', 'Moong Dal', 'Buttermilk', 'Guava'].map((f) => (
              <span key={f} className="px-3 py-1 rounded-full text-xs font-medium bg-[#E7F8EE] text-[#118D57]">
                {f}
              </span>
            ))}
          </div>
        </div>
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
          <h2 className="text-sm font-semibold text-[#D92D20] mb-3 flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Avoid Foods
          </h2>
          <div className="flex flex-wrap gap-2">
            {['Refined Sugar', 'White Rice', 'Deep-Fried Snacks', 'Pickles', 'Soda'].map((f) => (
              <span key={f} className="px-3 py-1 rounded-full text-xs font-medium bg-[#FFE9E9] text-[#D92D20]">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Discharge Diet Plan & Billing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-2.5 text-xs">
          <h2 className="text-sm font-semibold text-slate-900 border-b border-[#EEF0F4] pb-2">Discharge Diet Plan</h2>
          <p><span className="text-slate-500">Type:</span> <span className="font-medium text-slate-900">Therapeutic Low-GI Home Diet</span></p>
          <p><span className="text-slate-500">Duration:</span> <span className="font-medium text-slate-900">30 Days Post-Discharge</span></p>
          <p><span className="text-slate-500">Instructions:</span> Maintain 3-hour meal intervals and 2.5L daily hydration.</p>
          <p><span className="text-slate-500">Special Instructions:</span> Follow up with Clinical Nutritionist after 2 weeks.</p>
        </div>

        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-2.5 text-xs">
          <h2 className="text-sm font-semibold text-slate-900 border-b border-[#EEF0F4] pb-2">Billing & Payment Details</h2>
          <div className="flex justify-between">
            <span className="text-slate-500">Catering Package (5 Days)</span>
            <span className="font-semibold text-slate-900">₹4,500</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Status</span>
            <StatusChip label="Completed" />
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Insurance Coverage</span>
            <span className="font-medium text-slate-800">Star Health • Policy #SH-99210</span>
          </div>
        </div>
      </div>
    </div>
  );
};
