import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Printer, Download, CheckCircle2, XCircle, Activity } from 'lucide-react';
import { useCateringStore } from '../store/useCateringStore';
import { StatusChip } from '../components/ui/StatusChip';
import { Avatar } from '../components/ui/Avatar';

export const DietPlanDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { patients, dietPlans, addToast } = useCateringStore();

  const patient = patients.find((p) => p.id === id) || patients[0];
  const plan = dietPlans[patient.id] || dietPlans['p1'];

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    addToast('success', `Downloaded ${plan.planId} PDF summary`);
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/diet-patients')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#EEF0F4] bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to List
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Diet Plan / Consultation Details</h1>
            <p className="text-xs text-slate-500">Plan ID: {plan.planId}</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate(`/diet-patients/${patient.id}/nutrition`)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE]"
          >
            <Activity className="w-4 h-4" />
            Nutrition Monitoring
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#EEF0F4] bg-white text-slate-700 text-xs font-medium hover:bg-slate-50"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC]"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>

      {/* Top Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Diet Plan Information */}
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF0F4] pb-3">
            <h2 className="text-sm font-semibold text-slate-900">Diet Plan Information</h2>
            <StatusChip label={plan.status} />
          </div>
          <div className="grid grid-cols-2 gap-y-2.5 text-xs">
            <span className="text-slate-500">Plan ID</span>
            <span className="font-semibold text-slate-900">{plan.planId}</span>
            <span className="text-slate-500">Date & Time</span>
            <span className="text-slate-800">{plan.dateTime}</span>
            <span className="text-slate-500">Duration</span>
            <span className="text-slate-800">{plan.duration}</span>
            <span className="text-slate-500">Recommended By</span>
            <span className="font-medium text-slate-800">{plan.recommendedBy}</span>
            <span className="text-slate-500">Department</span>
            <span className="text-slate-800">{plan.department}</span>
            <span className="text-slate-500">Review Date</span>
            <span className="text-slate-800">{plan.reviewDate}</span>
            <span className="text-slate-500">Follow-up</span>
            <span className="text-slate-800">{plan.followUp}</span>
          </div>
        </div>

        {/* Patient Information */}
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
          <div className="flex items-center gap-3 border-b border-[#EEF0F4] pb-3">
            <Avatar name={patient.name} size="md" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">{patient.name}</h2>
              <p className="text-xs text-slate-500">
                {patient.age} yrs / {patient.gender} • {patient.uhid}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-y-2.5 text-xs">
            <span className="text-slate-500">Encounter No.</span>
            <span className="font-medium text-slate-800">{patient.encounterNo}</span>
            <span className="text-slate-500">Ward / Bed</span>
            <span className="text-slate-800">
              {patient.ward} ({patient.bed})
            </span>
            <span className="text-slate-500">Contact</span>
            <span className="text-slate-800">{patient.contact}</span>
            <span className="text-slate-500">Food Preference</span>
            <span>
              <StatusChip label={patient.foodType} />
            </span>
            <span className="text-slate-500">Diet Type</span>
            <span>
              <StatusChip label={patient.dietType} />
            </span>
          </div>
        </div>

        {/* Clinical Information */}
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900 border-b border-[#EEF0F4] pb-3">
            Clinical Information
          </h2>
          <div className="grid grid-cols-2 gap-y-2.5 text-xs">
            <span className="text-slate-500">Diagnosis</span>
            <span className="font-medium text-slate-800">{plan.diagnosis}</span>
            <span className="text-slate-500">Height / Weight</span>
            <span className="text-slate-800">
              {plan.heightCm} cm / {plan.weightKg} kg
            </span>
            <span className="text-slate-500">BMI</span>
            <span className="font-semibold text-slate-900">{plan.bmi} kg/m²</span>
            <span className="text-slate-500">Allergies</span>
            <span className="text-[#D92D20] font-medium">{plan.allergies}</span>
            <span className="text-slate-500">Medical History</span>
            <span className="text-slate-800">{plan.medicalHistory}</span>
            <span className="text-slate-500">Lifestyle</span>
            <span className="text-slate-800">{plan.lifestyle}</span>
          </div>
        </div>
      </div>

      {/* Diet Summary */}
      <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">Diet Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-[#EEF0F4]">
            <p className="text-slate-500">Daily Calories</p>
            <p className="text-base font-bold text-slate-900 mt-1">{plan.caloriesPerDay} kcal</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-[#EEF0F4]">
            <p className="text-slate-500">Diet Type</p>
            <div className="mt-1.5">
              <StatusChip label={plan.dietType} />
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-[#EEF0F4]">
            <p className="text-slate-500">Goal</p>
            <p className="font-semibold text-slate-800 mt-1">{plan.goal}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-[#EEF0F4]">
            <p className="text-slate-500">Target Weight</p>
            <p className="text-base font-bold text-slate-900 mt-1">{plan.targetWeightKg} kg</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-[#EEF0F4]">
            <p className="text-slate-500">Expected Result</p>
            <p className="font-medium text-slate-800 mt-1">{plan.expectedResult}</p>
          </div>
        </div>
      </div>

      {/* Recommended Foods vs Foods to Avoid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
          <h2 className="text-sm font-semibold text-[#118D57] mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Recommended Foods
          </h2>
          <ul className="space-y-2">
            {plan.recommendedFoods.map((item) => (
              <li
                key={item}
                className="text-xs text-slate-700 bg-[#E7F8EE]/60 border border-[#118D57]/15 rounded-lg px-3 py-2 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#118D57]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
          <h2 className="text-sm font-semibold text-[#D92D20] mb-3 flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Foods to Avoid
          </h2>
          <ul className="space-y-2">
            {plan.foodsToAvoid.map((item) => (
              <li
                key={item}
                className="text-xs text-slate-700 bg-[#FFE9E9]/60 border border-[#D92D20]/15 rounded-lg px-3 py-2 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D92D20]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Meal Schedule (Daily Plan) Table */}
      <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EEF0F4]">
          <h2 className="text-sm font-semibold text-slate-900">Meal Schedule (Daily Plan)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#EEF0F4]">
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Meal</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Time</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Recommended Items</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Calories</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF0F4]">
              {plan.dailySchedule.map((row) => (
                <tr key={row.meal}>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900">{row.meal}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{row.time}</td>
                  <td className="px-4 py-3 text-xs text-slate-700">{row.items}</td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-900">{row.calories} kcal</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Special Instructions, Dietitian Notes & Plan Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-2">Special Instructions</h2>
          <p className="text-xs text-slate-600 leading-relaxed">{plan.specialInstructions}</p>
        </div>

        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-2">Dietitian Notes</h2>
            <p className="text-xs text-slate-600 leading-relaxed">{plan.dietitianNotes}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#EEF0F4] flex items-center justify-between text-xs">
            <span className="text-slate-500">Signed by</span>
            <span className="font-semibold text-slate-900 italic">{plan.recommendedBy}</span>
          </div>
        </div>

        <div className="print-card bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-2.5 text-xs">
          <h2 className="text-sm font-semibold text-slate-900 mb-2">Plan Summary</h2>
          <div className="flex justify-between">
            <span className="text-slate-500">Total Meals / Day</span>
            <span className="font-semibold text-slate-900">{plan.totalMeals}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Total Calories</span>
            <span className="font-semibold text-slate-900">{plan.caloriesPerDay} kcal</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Duration</span>
            <span className="font-semibold text-slate-900">{plan.duration}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Status</span>
            <StatusChip label={plan.status} />
          </div>
        </div>
      </div>
    </div>
  );
};
