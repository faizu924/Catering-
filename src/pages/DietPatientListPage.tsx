import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UtensilsCrossed,
  CupSoda,
  Leaf,
  Drumstick,
  Search,
  Eye,
  MoreVertical,
  Plus,
  Activity,
} from 'lucide-react';
import { KPICard } from '../components/ui/KPICard';
import { StatusChip } from '../components/ui/StatusChip';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Avatar } from '../components/ui/Avatar';
import { useCateringStore } from '../store/useCateringStore';
import type { Patient } from '../types';

export const DietPatientListPage: React.FC = () => {
  const { patients, setCreatePlanModalOpen } = useCateringStore();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [dietType, setDietType] = useState('All');
  const [foodType, setFoodType] = useState('All');
  const [wardFilter, setWardFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.uhid.toLowerCase().includes(q) ||
        p.encounterNo.toLowerCase().includes(q);
      const matchesDiet = dietType === 'All' || p.dietType === dietType;
      const matchesFood = foodType === 'All' || p.foodType === foodType;
      const matchesWard = wardFilter === 'All' || p.ward === wardFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesFrom = !fromDate || p.dietStartDate >= fromDate;
      const matchesTo = !toDate || p.dietStartDate <= toDate;
      return matchesSearch && matchesDiet && matchesFood && matchesWard && matchesStatus && matchesFrom && matchesTo;
    });
  }, [patients, search, dietType, foodType, wardFilter, statusFilter, fromDate, toDate]);

  const clearFilters = () => {
    setSearch('');
    setDietType('All');
    setFoodType('All');
    setWardFilter('All');
    setStatusFilter('All');
    setFromDate('');
    setToDate('');
    setPage(1);
  };

  const columns: Column<Patient>[] = [
    {
      key: 'index',
      header: '#',
      render: (_row, idx) => <span className="text-slate-500 font-medium">{(page - 1) * pageSize + idx + 1}</span>,
    },
    {
      key: 'patient',
      header: 'Patient Details',
      render: (p) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={p.name} size="sm" />
          <div>
            <p className="text-xs font-semibold text-slate-900">{p.name}</p>
            <p className="text-[11px] text-slate-500">
              {p.age} yrs / {p.gender}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'uhid',
      header: 'UHID / Encounter No.',
      render: (p) => (
        <div>
          <p className="text-xs font-medium text-slate-800">{p.uhid}</p>
          <p className="text-[11px] text-slate-500">{p.encounterNo}</p>
        </div>
      ),
    },
    {
      key: 'ward',
      header: 'Ward / Bed',
      render: (p) => (
        <div>
          <p className="text-xs font-medium text-slate-800">{p.ward}</p>
          <p className="text-[11px] text-slate-500">{p.bed}</p>
        </div>
      ),
    },
    {
      key: 'dietType',
      header: 'Diet Type',
      render: (p) => <StatusChip label={p.dietType} />,
    },
    {
      key: 'foodType',
      header: 'Food Type',
      render: (p) => <StatusChip label={p.foodType} />,
    },
    {
      key: 'schedule',
      header: 'Schedule',
      render: (p) => <span className="text-xs text-slate-700">{p.schedule}</span>,
    },
    {
      key: 'startDate',
      header: 'Diet Start Date',
      render: (p) => <span className="text-xs text-slate-600">{p.dietStartDate}</span>,
    },
    {
      key: 'reviewDate',
      header: 'Review Date',
      render: (p) => <span className="text-xs text-slate-600">{p.reviewDate}</span>,
    },
    {
      key: 'assignedBy',
      header: 'Dietician / Assigned To',
      render: (p) => <span className="text-xs font-medium text-slate-700">{p.assignedBy}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (p) => <StatusChip label={p.status} />,
    },
    {
      key: 'action',
      header: 'Action',
      render: (p) => (
        <div className="flex items-center gap-1.5 relative">
          <button
            type="button"
            onClick={() => navigate(`/diet-patients/${p.id}`)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            View
          </button>
          <button
            type="button"
            aria-label="More options"
            onClick={() => setOpenMenuId(openMenuId === p.id ? null : p.id)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          {openMenuId === p.id && (
            <div className="absolute right-0 top-8 z-20 w-44 bg-white rounded-xl border border-[#EEF0F4] shadow-lg py-1">
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  navigate(`/diet-patients/${p.id}/nutrition`);
                }}
                className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
              >
                <Activity className="w-3.5 h-3.5 text-[#0B63F6]" />
                Nutrition Monitoring
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpenMenuId(null);
                  navigate(`/meal-scheduling/patient/${p.id}`);
                }}
                className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                Daily Meal Plan
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Diet Patient List</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage inpatient therapeutic diet plans, food preferences, and review schedules
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreatePlanModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B63F6] text-white text-sm font-medium hover:bg-[#0952CC] transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Schedule Diet Plan
        </button>
      </div>

      {/* 5 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard title="Total Patients" value={32} subtitle="Active Inpatients" icon={Users} tint="blue" />
        <KPICard title="On Solid Diet" value={20} subtitle="62.5% of total" icon={UtensilsCrossed} tint="green" />
        <KPICard title="On Liquid Diet" value={8} subtitle="25% of total" icon={CupSoda} tint="purple" />
        <KPICard title="Vegetarian" value={18} subtitle="56.25% of total" icon={Leaf} tint="green" />
        <KPICard title="Non-Vegetarian" value={14} subtitle="43.75% of total" icon={Drumstick} tint="orange" />
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          <div className="relative xl:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, UHID, encounter..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#EEF0F4] text-xs focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
            />
          </div>
          <select
            aria-label="Diet Type"
            value={dietType}
            onChange={(e) => setDietType(e.target.value)}
            className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
          >
            <option value="All">All Diet Types</option>
            <option value="Solid">Solid</option>
            <option value="Liquid">Liquid</option>
          </select>
          <select
            aria-label="Food Type"
            value={foodType}
            onChange={(e) => setFoodType(e.target.value)}
            className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
          >
            <option value="All">All Food Types</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
          </select>
          <select
            aria-label="Ward"
            value={wardFilter}
            onChange={(e) => setWardFilter(e.target.value)}
            className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
          >
            <option value="All">All Wards</option>
            <option value="General Ward">General Ward</option>
            <option value="ICU">ICU</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
          <select
            aria-label="Diet Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearFilters}
              className="flex-1 px-3 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setPage(1)}
              className="flex-1 px-3 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC]"
            >
              Filter
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 whitespace-nowrap">From Date:</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded-lg border border-[#EEF0F4] px-2.5 py-1.5 text-xs"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 whitespace-nowrap">To Date:</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded-lg border border-[#EEF0F4] px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Table + Pagination */}
      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(p) => p.id}
        footer={
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-600">
            <span>Showing 1 to {filtered.length} of 32 entries</span>
            <div className="flex items-center gap-2">
              <select
                aria-label="Rows per page"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="rounded-lg border border-[#EEF0F4] px-2 py-1 text-xs bg-white"
              >
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={32}>32 / page</option>
              </select>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    onClick={() => setPage(pNum)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium ${
                      page === pNum
                        ? 'bg-[#0B63F6] text-white'
                        : 'border border-[#EEF0F4] text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {pNum}
                  </button>
                ))}
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
};
