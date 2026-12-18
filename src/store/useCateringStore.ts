import { create } from 'zustand';
import type {
  Patient,
  DietPlan,
  MealSchedule,
  MealDistribution,
  InventoryItem,
  StockUpdate,
  Report,
  Notification,
  UserRole,
  ToastMessage,
  InventoryStatus,
} from '../types';
import {
  SEED_PATIENTS,
  SEED_DIET_PLANS,
  SEED_MEAL_SCHEDULES,
  SEED_MEAL_DISTRIBUTIONS,
  SEED_INVENTORY,
  SEED_STOCK_UPDATES,
  SEED_REPORTS,
  SEED_NOTIFICATIONS,
} from '../mock/seedData';

interface CateringState {
  currentRole: UserRole;
  patients: Patient[];
  dietPlans: Record<string, DietPlan>;
  mealSchedules: MealSchedule[];
  mealDistributions: MealDistribution[];
  inventory: InventoryItem[];
  stockUpdates: StockUpdate[];
  reports: Report[];
  notifications: Notification[];
  toasts: ToastMessage[];
  isCreatePlanModalOpen: boolean;

  setRole: (role: UserRole) => void;
  setCreatePlanModalOpen: (open: boolean) => void;
  addToast: (type: ToastMessage['type'], message: string) => void;
  removeToast: (id: string) => void;

  // Patient & Diet Plan actions
  addPatientWithDietPlan: (patient: Patient, plan: DietPlan) => void;

  // Meal Distribution actions
  markMealDelivered: (distributionId: string) => void;
  informAdminMissingMeal: (distributionId: string) => void;

  // Inventory actions
  addInventoryItem: (item: InventoryItem) => void;
  deleteInventoryItem: (id: string) => void;
  bulkUpdateInventory: (items: InventoryItem[]) => void;

  // Notification actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

export function computeInventoryStatus(quantity: number, minThreshold: number, expiryDate: string): InventoryStatus {
  const today = new Date('2026-05-17');
  const exp = new Date(expiryDate);
  if (exp < today) return 'Expired';
  if (quantity < minThreshold) return 'Low Stock';
  return 'In Stock';
}

export const useCateringStore = create<CateringState>((set, get) => ({
  currentRole: 'Admin',
  patients: SEED_PATIENTS,
  dietPlans: SEED_DIET_PLANS,
  mealSchedules: SEED_MEAL_SCHEDULES,
  mealDistributions: SEED_MEAL_DISTRIBUTIONS,
  inventory: SEED_INVENTORY,
  stockUpdates: SEED_STOCK_UPDATES,
  reports: SEED_REPORTS,
  notifications: SEED_NOTIFICATIONS,
  toasts: [],
  isCreatePlanModalOpen: false,

  setRole: (role) => set({ currentRole: role }),
  setCreatePlanModalOpen: (open) => set({ isCreatePlanModalOpen: open }),

  addToast: (type, message) => {
    const id = Math.random().toString(36).slice(2, 9);
    set((state) => ({ toasts: [...state.toasts, { id, type, message }] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 3500);
  },

  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  addPatientWithDietPlan: (patient, plan) => {
    set((state) => ({
      patients: [patient, ...state.patients],
      dietPlans: { ...state.dietPlans, [patient.id]: plan },
    }));
    get().addToast('success', `Diet plan ${plan.planId} scheduled for ${patient.name}`);
  },

  markMealDelivered: (distributionId) => {
    set((state) => ({
      mealDistributions: state.mealDistributions.map((md) =>
        md.id === distributionId ? { ...md, status: 'Delivered' } : md
      ),
    }));
    get().addToast('success', 'Meal marked as Delivered');
  },

  informAdminMissingMeal: (distributionId) => {
    const target = get().mealDistributions.find((m) => m.id === distributionId);
    if (!target) return;
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title: 'Missing Meal Escalated',
      message: `${target.meal} for ${target.patientName} (${target.ward}) escalated to Admin.`,
      type: 'error',
      timestamp: 'Just now',
      read: false,
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications],
    }));
    get().addToast('info', `Admin notified about missing meal for ${target.patientName}`);
  },

  addInventoryItem: (item) => {
    const status = computeInventoryStatus(item.quantity, item.minThreshold, item.expiryDate);
    set((state) => ({
      inventory: [{ ...item, status }, ...state.inventory],
    }));
    get().addToast('success', `${item.name} added to inventory`);
  },

  deleteInventoryItem: (id) => {
    set((state) => ({
      inventory: state.inventory.filter((i) => i.id !== id),
    }));
    get().addToast('info', 'Inventory item removed');
  },

  bulkUpdateInventory: (updatedItems) => {
    const prevMap = new Map(get().inventory.map((i) => [i.id, i]));
    const newUpdates: StockUpdate[] = [];
    const normalized = updatedItems.map((item) => {
      const prev = prevMap.get(item.id);
      if (prev && prev.quantity !== item.quantity) {
        newUpdates.push({
          id: `su-${Date.now()}-${item.id}`,
          itemId: item.id,
          itemName: item.name,
          previousQty: prev.quantity,
          newQty: item.quantity,
          unit: item.unit,
          updatedBy: get().currentRole,
          timestamp: 'Just now',
        });
      }
      return {
        ...item,
        status: computeInventoryStatus(item.quantity, item.minThreshold, item.expiryDate),
      };
    });

    set((state) => ({
      inventory: normalized,
      stockUpdates: [...newUpdates, ...state.stockUpdates].slice(0, 15),
    }));
    get().addToast('success', 'All inventory stock changes updated');
  },

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),

  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),
}));
