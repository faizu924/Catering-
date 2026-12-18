import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../ui/Modal';
import { useCateringStore } from '../../store/useCateringStore';
import type { DietPlan, Patient } from '../../types';

const MEAL_OPTIONS = [
  'Early Morning',
  'Breakfast',
  'Mid Morning',
  'Lunch',
  'Evening Snack',
  'Dinner',
  'Bed Time',
];

const scheduleSchema = z.object({
  patientName: z.string().min(2, 'Patient name is required'),
  uhid: z.string().min(3, 'UHID is required'),
  contact: z.string().min(6, 'Contact number is required'),
  ageGender: z.string().min(2, 'Age / Gender is required'),
  planType: z.enum(['Solid', 'Liquid']),
  category: z.enum(['Vegetarian', 'Non-Vegetarian']),
  caloriesPerDay: z.number().min(500).max(5000),
  duration: z.string().min(1, 'Duration is required'),
  goal: z.string().min(2, 'Goal is required'),
  clinicalIndication: z.string().optional(),
  mealsIncluded: z.array(z.string()).min(1, 'Select at least one meal'),
  specialInstructions: z.string().optional(),
  followUpDate: z.string().min(1, 'Follow-up date is required'),
  timeSlot: z.string().min(1, 'Time slot is required'),
  locationRoom: z.string().min(1, 'Location / Room is required'),
  dietitian: z.string().min(2, 'Dietitian / Doctor is required'),
  notes: z.string().optional(),
});

type ScheduleFormValues = z.infer<typeof scheduleSchema>;

export const ScheduleDietPlanModal: React.FC = () => {
  const { isCreatePlanModalOpen, setCreatePlanModalOpen, addPatientWithDietPlan } = useCateringStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ScheduleFormValues>({
    resolver: zodResolver(scheduleSchema),
    defaultValues: {
      planType: 'Solid',
      category: 'Vegetarian',
      caloriesPerDay: 1800,
      duration: '14 Days',
      mealsIncluded: ['Breakfast', 'Lunch', 'Dinner'],
      followUpDate: '2026-05-24',
      timeSlot: '10:00 AM',
      locationRoom: 'General Ward - GW-110',
      dietitian: 'Dr. Meena Iyer',
    },
  });

  const onSubmit = (data: ScheduleFormValues) => {
    const newId = `p-${Date.now()}`;
    const [agePart, genderPart] = data.ageGender.split('/').map((s) => s.trim());
    const age = parseInt(agePart, 10) || 40;
    const gender = genderPart?.toLowerCase().startsWith('f') ? 'Female' : 'Male';

    const newPatient: Patient = {
      id: newId,
      name: data.patientName,
      age,
      gender,
      uhid: data.uhid,
      encounterNo: `ENC-${Math.floor(1000 + Math.random() * 9000)}`,
      ward: data.locationRoom.split('-')[0]?.trim() || 'General Ward',
      bed: data.locationRoom.split('-')[1]?.trim() || 'GW-110',
      dietType: data.planType,
      foodType: data.category,
      dietPlanName: data.goal,
      calories: data.caloriesPerDay,
      schedule: `${data.mealsIncluded.length} Meals / Day`,
      dietStartDate: '2026-05-17',
      reviewDate: data.followUpDate,
      assignedBy: data.dietitian,
      status: 'Active',
      contact: data.contact,
    };

    const newPlan: DietPlan = {
      id: `dp-${Date.now()}`,
      planId: `DP${Math.floor(10000 + Math.random() * 90000)}`,
      patientId: newId,
      dateTime: '2026-05-17 09:00 AM',
      status: 'Active',
      duration: data.duration,
      recommendedBy: data.dietitian,
      department: 'Clinical Nutrition & Dietetics',
      reviewDate: data.followUpDate,
      followUp: `${data.followUpDate} ${data.timeSlot}`,
      diagnosis: data.clinicalIndication || 'Nutritional Support',
      heightCm: 170,
      weightKg: 70,
      bmi: 24.2,
      allergies: 'None reported',
      medicalHistory: 'Standard inpatient monitoring',
      lifestyle: 'Hospitalized',
      caloriesPerDay: data.caloriesPerDay,
      dietType: data.planType,
      goal: data.goal,
      targetWeightKg: 68,
      expectedResult: 'Improved nutritional status',
      recommendedFoods: ['Whole grains', 'Steamed vegetables', 'Lean protein'],
      foodsToAvoid: ['Refined sugar', 'Deep-fried items'],
      dailySchedule: data.mealsIncluded.map((m) => ({
        meal: m,
        time: m === 'Breakfast' ? '08:00 AM' : m === 'Lunch' ? '01:00 PM' : '07:00 PM',
        items: 'Customized therapeutic meal',
        calories: Math.round(data.caloriesPerDay / data.mealsIncluded.length),
      })),
      specialInstructions: data.specialInstructions || 'Follow standard hydration protocol.',
      dietitianNotes: data.notes || 'Initial diet plan created.',
      totalMeals: data.mealsIncluded.length,
    };

    addPatientWithDietPlan(newPatient, newPlan);
    reset();
    setCreatePlanModalOpen(false);
  };

  return (
    <Modal
      isOpen={isCreatePlanModalOpen}
      onClose={() => setCreatePlanModalOpen(false)}
      title="Schedule Diet Plan"
      subtitle="Create a new therapeutic diet plan and follow-up schedule"
      maxWidthClass="max-w-3xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Patient Information */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Patient Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Name <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('patientName')}
                placeholder="e.g. Ramesh Kumar"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
              {errors.patientName && <p className="text-xs text-[#D92D20] mt-1">{errors.patientName.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                UHID <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('uhid')}
                placeholder="e.g. UHID-2026-0112"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
              {errors.uhid && <p className="text-xs text-[#D92D20] mt-1">{errors.uhid.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Contact <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('contact')}
                placeholder="+91 98765 43210"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
              {errors.contact && <p className="text-xs text-[#D92D20] mt-1">{errors.contact.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Age / Gender <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('ageGender')}
                placeholder="e.g. 45 / Male"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
              {errors.ageGender && <p className="text-xs text-[#D92D20] mt-1">{errors.ageGender.message}</p>}
            </div>
          </div>
        </div>

        {/* Diet Plan Information */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Diet Plan Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Plan Type <span className="text-[#D92D20]">*</span>
              </label>
              <select
                {...register('planType')}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              >
                <option value="Solid">Solid</option>
                <option value="Liquid">Liquid</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category <span className="text-[#D92D20]">*</span>
              </label>
              <select
                {...register('category')}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Calories / Day</label>
              <input
                type="number"
                {...register('caloriesPerDay', { valueAsNumber: true })}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Duration <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('duration')}
                placeholder="14 Days"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Goal <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('goal')}
                placeholder="Glycemic Control"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
              {errors.goal && <p className="text-xs text-[#D92D20] mt-1">{errors.goal.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Clinical Indication</label>
              <input
                {...register('clinicalIndication')}
                placeholder="e.g. Type 2 Diabetes"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
          </div>
        </div>

        {/* Diet Plan Details */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-2">
            Meals Included <span className="text-[#D92D20]">*</span>
          </h3>
          <div className="flex flex-wrap gap-3 mb-3">
            {MEAL_OPTIONS.map((meal) => (
              <label key={meal} className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg border border-[#EEF0F4] cursor-pointer">
                <input
                  type="checkbox"
                  value={meal}
                  {...register('mealsIncluded')}
                  className="rounded text-[#0B63F6] focus:ring-[#0B63F6]"
                />
                {meal}
              </label>
            ))}
          </div>
          {errors.mealsIncluded && <p className="text-xs text-[#D92D20] mb-2">{errors.mealsIncluded.message}</p>}
          <label className="block text-xs font-medium text-slate-700 mb-1">Special Instructions</label>
          <textarea
            {...register('specialInstructions')}
            rows={2}
            placeholder="Allergies, texture modifications, fluid restrictions..."
            className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
          />
        </div>

        {/* Appointment / Follow Up */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Appointment / Follow Up</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Date <span className="text-[#D92D20]">*</span>
              </label>
              <input
                type="date"
                {...register('followUpDate')}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Time Slot <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('timeSlot')}
                placeholder="10:00 AM"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location / Room <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('locationRoom')}
                placeholder="General Ward - GW-110"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Dietitian / Doctor <span className="text-[#D92D20]">*</span>
              </label>
              <input
                {...register('dietitian')}
                placeholder="Dr. Meena Iyer"
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EEF0F4]">
          <button
            type="button"
            onClick={() => setCreatePlanModalOpen(false)}
            className="px-4 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-sm font-medium hover:bg-[#EBF3FE] transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#0B63F6] text-white text-sm font-medium hover:bg-[#0952CC] transition-colors"
          >
            Schedule Diet Plan
          </button>
        </div>
      </form>
    </Modal>
  );
};
