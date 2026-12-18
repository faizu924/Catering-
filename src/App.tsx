import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ScheduleDietPlanModal } from './components/modals/ScheduleDietPlanModal';
import { DashboardPage } from './pages/DashboardPage';
import { DietPatientListPage } from './pages/DietPatientListPage';
import { DietPlanDetailPage } from './pages/DietPlanDetailPage';
import { NutritionMonitoringPage } from './pages/NutritionMonitoringPage';
import { MealSchedulingPage } from './pages/MealSchedulingPage';
import { DailyMealPlanPage } from './pages/DailyMealPlanPage';
import { MealDistributionPage } from './pages/MealDistributionPage';
import { MealDistributionDetailPage } from './pages/MealDistributionDetailPage';
import { KitchenInventoryPage } from './pages/KitchenInventoryPage';
import { UpdateStockPage } from './pages/UpdateStockPage';
import { ReportsPage } from './pages/ReportsPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/diet-patients" element={<DietPatientListPage />} />
          <Route path="/diet-patients/:id" element={<DietPlanDetailPage />} />
          <Route path="/diet-patients/:id/nutrition" element={<NutritionMonitoringPage />} />
          <Route path="/meal-scheduling" element={<MealSchedulingPage />} />
          <Route path="/meal-scheduling/patient/:id" element={<DailyMealPlanPage />} />
          <Route path="/meal-distribution" element={<MealDistributionPage />} />
          <Route path="/meal-distribution/:id" element={<MealDistributionDetailPage />} />
          <Route path="/kitchen-inventory" element={<KitchenInventoryPage />} />
          <Route path="/kitchen-inventory/update" element={<UpdateStockPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
      <ScheduleDietPlanModal />
    </BrowserRouter>
  );
}

export default App;
