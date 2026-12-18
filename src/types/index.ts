export type UserRole = 'Admin' | 'Dietitian' | 'Kitchen Staff' | 'Ward Nurse';

export type DietType = 'Solid' | 'Liquid';
export type FoodType = 'Vegetarian' | 'Non-Vegetarian';
export type DietStatus = 'Active' | 'Pending' | 'Completed';
export type MealDistributionStatus = 'Delivered' | 'Pending' | 'Missing' | 'Not Delivered';
export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Expired';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  uhid: string;
  encounterNo: string;
  ward: string;
  bed: string;
  dietType: DietType;
  foodType: FoodType;
  dietPlanName: string;
  calories: number;
  schedule: string;
  dietStartDate: string;
  reviewDate: string;
  assignedBy: string;
  status: DietStatus;
  avatar?: string;
  contact: string;
  admittedDate?: string;
  expectedDischarge?: string;
  consultant?: string;
}

export interface DietPlan {
  id: string;
  planId: string;
  patientId: string;
  dateTime: string;
  status: DietStatus;
  duration: string;
  recommendedBy: string;
  department: string;
  reviewDate: string;
  followUp: string;
  diagnosis: string;
  heightCm: number;
  weightKg: number;
  bmi: number;
  allergies: string;
  medicalHistory: string;
  lifestyle: string;
  caloriesPerDay: number;
  dietType: DietType;
  goal: string;
  targetWeightKg: number;
  expectedResult: string;
  recommendedFoods: string[];
  foodsToAvoid: string[];
  dailySchedule: {
    meal: string;
    time: string;
    items: string;
    calories: number;
  }[];
  specialInstructions: string;
  dietitianNotes: string;
  totalMeals: number;
}

export interface MealSchedule {
  id: string;
  meal: 'Breakfast' | 'Lunch' | 'Dinner';
  time: string;
  department: string;
  patientId: string;
  patientName: string;
  uhid: string;
  foodType: FoodType;
  dietType: DietType;
  days: Record<string, string>; // e.g. 'Mon': 'Oatmeal & Fruits'
  status: 'Scheduled' | 'Completed';
}

export interface MealDistribution {
  id: string;
  ward: string;
  patientId: string;
  patientName: string;
  uhid: string;
  avatar?: string;
  meal: 'Breakfast' | 'Lunch' | 'Evening Snack' | 'Dinner';
  time: string;
  status: MealDistributionStatus;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Grains' | 'Vegetables' | 'Dairy' | 'Proteins' | 'Beverages' | 'Spices';
  quantity: number;
  unit: 'kg' | 'L' | 'pcs' | 'packs';
  minThreshold: number;
  expiryDate: string;
  status: InventoryStatus;
  image?: string;
}

export interface StockUpdate {
  id: string;
  itemId: string;
  itemName: string;
  previousQty: number;
  newQty: number;
  unit: string;
  updatedBy: string;
  timestamp: string;
}

export interface Report {
  id: string;
  date: string;
  ward: string;
  mealsServed: number;
  specialDietMeals: number;
  pendingMeals: number;
  status: 'Completed' | 'Pending';
}

export interface Dietitian {
  id: string;
  name: string;
  department: string;
  qualification: string;
}

export interface Ward {
  id: string;
  name: string;
  totalPatients: number;
  delivered: number;
  pending: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'error' | 'info';
  timestamp: string;
  read: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
