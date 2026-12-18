import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Utensils, Clock, CheckCircle2, XCircle, Search, Eye } from 'lucide-react';
import { KPICard } from '../components/ui/KPICard';
import { StatusChip } from '../components/ui/StatusChip';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Avatar } from '../components/ui/Avatar';
import { useCateringStore } from '../store/useCateringStore';
import type { MealDistribution } from '../types';

export const MealDistributionPage: React.FC = () => {
  const { mealDistributions, markMealDelivered, informAdminMissingMeal, addToast } = useCateringStore();
  const navigate = useNavigate();

  const [ward, setWard] = useState('All');
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return mealDistributions.filter((m) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q || m.patientName.toLowerCase().includes(q) || m.uhid.toLowerCase().includes(q);
      const matchWard = ward === 'All' || m.ward === ward;
      const matchStatus = status === 'All' || m.status === status;
      return matchSearch && matchWard && matchStatus;
    });
  }, [mealDistributions, ward, status, search]);

  const columns: Column<MealDistribution>[] = [
    {
      key: 'ward',
      header: 'Ward',
      render: (m) => <span className="text-xs font-medium text-slate-800">{m.ward}</span>,
    },
    {
      key: 'patient',
      header: 'Patient',
      render: (m) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={m.patientName} size="sm" />
          <span className="text-xs font-semibold text-slate-900">{m.patientName}</span>
        </div>
      ),
    },
    {
      key: 'uhid',
      header: 'UHID',
      render: (m) => <span className="text-xs text-slate-600">{m.uhid}</span>,
    },
    {
      key: 'meal',
      header: 'Meal',
      render: (m) => <span className="text-xs font-medium text-slate-800">{m.meal}</span>,
    },
    {
      key: 'time',
      header: 'Time',
      render: (m) => <span className="text-xs text-slate-600">{m.time}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (m) => <StatusChip label={m.status} />,
    },
    {
      key: 'action',
      header: 'Action',
      render: (m) => (
        <div className="flex items-center gap-2">
          {m.status === 'Missing' ? (
            <button
              type="button"
              onClick={() => informAdminMissingMeal(m.id)}
              className="px-3 py-1.5 rounded-lg bg-[#D92D20] text-white text-xs font-medium hover:bg-red-700 transition-colors"
            >
              Inform admin
            </button>
          ) : (
            <button
              type="button"
              disabled={m.status === 'Delivered'}
              onClick={() => markMealDelivered(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                m.status === 'Delivered'
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-[#0B63F6] text-white hover:bg-[#0952CC]'
              }`}
            >
              {m.status === 'Delivered' ? 'Delivered' : 'Mark Delivered'}
            </button>
          )}
          <button
            type="button"
            aria-label={`View distribution details for ${m.patientName}`}
            onClick={() => navigate(`/meal-distribution/${m.patientId}`)}
            className="p-1.5 rounded-lg border border-[#EEF0F4] text-slate-600 hover:bg-slate-50"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Meal Distribution</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track real-time ward meal deliveries and escalate missing trays
          </p>
        </div>
        <button
          type="button"
          onClick={() => addToast('info', 'Distribution status refreshed')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE] self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Meals" value={356} subtitle="Scheduled Today" icon={Utensils} tint="blue" />
        <KPICard title="Pending" value={86} subtitle="Awaiting Delivery" icon={Clock} tint="orange" />
        <KPICard title="Delivered" value={248} subtitle="Completed Trays" icon={CheckCircle2} tint="green" />
        <KPICard title="Not Delivered" value={22} subtitle="Missing / Delayed" icon={XCircle} tint="red" />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <select
          aria-label="Filter by Ward"
          value={ward}
          onChange={(e) => setWard(e.target.value)}
          className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Wards</option>
          <option value="General Ward">General Ward</option>
          <option value="ICU">ICU</option>
          <option value="Pediatrics">Pediatrics</option>
        </select>
        <select
          aria-label="Filter by Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
        >
          <option value="All">All Status</option>
          <option value="Delivered">Delivered</option>
          <option value="Pending">Pending</option>
          <option value="Missing">Missing</option>
          <option value="Not Delivered">Not Delivered</option>
        </select>
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patient name or UHID..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#EEF0F4] text-xs focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
          />
        </div>
      </div>

      <DataTable columns={columns} data={filtered} keyExtractor={(m) => m.id} />
    </div>
  );
};
