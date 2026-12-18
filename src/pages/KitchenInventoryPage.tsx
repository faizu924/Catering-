import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Layers, AlertTriangle, CalendarX2, Plus, RefreshCw, Trash2, Edit2, Search } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { KPICard } from '../components/ui/KPICard';
import { StatusChip } from '../components/ui/StatusChip';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { useCateringStore } from '../store/useCateringStore';
import type { InventoryItem } from '../types';

const CATEGORY_COLORS: Record<string, string> = {
  Grains: '#0B63F6',
  Vegetables: '#118D57',
  Dairy: '#F59E0B',
  Proteins: '#8B5CF6',
  Beverages: '#06B6D4',
  Spices: '#EC4899',
};

export const KitchenInventoryPage: React.FC = () => {
  const { inventory, addInventoryItem, deleteInventoryItem } = useCateringStore();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<InventoryItem['category']>('Grains');
  const [newQty, setNewQty] = useState(20);
  const [newUnit, setNewUnit] = useState<InventoryItem['unit']>('kg');
  const [newExpiry, setNewExpiry] = useState('2026-12-31');

  const filtered = useMemo(() => {
    return inventory.filter((item) => {
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });
  }, [inventory, search, categoryFilter, statusFilter]);

  const lowStockItems = inventory.filter((i) => i.status === 'Low Stock');
  const expiredItems = inventory.filter((i) => i.status === 'Expired');

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    inventory.forEach((i) => {
      counts[i.category] = (counts[i.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || '#64748B',
    }));
  }, [inventory]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addInventoryItem({
      id: `inv-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      quantity: Number(newQty),
      unit: newUnit,
      minThreshold: 15,
      expiryDate: newExpiry,
      status: 'In Stock',
    });
    setNewName('');
    setIsAddOpen(false);
  };

  const columns: Column<InventoryItem>[] = [
    {
      key: 'select',
      header: '',
      render: (item) => <input type="checkbox" aria-label={`Select ${item.name}`} className="rounded" />,
    },
    {
      key: 'name',
      header: 'Item',
      render: (item) => <span className="text-xs font-semibold text-slate-900">{item.name}</span>,
    },
    {
      key: 'category',
      header: 'Category',
      render: (item) => <span className="text-xs text-slate-600">{item.category}</span>,
    },
    {
      key: 'quantity',
      header: 'Quantity',
      render: (item) => <span className="text-xs font-semibold text-slate-900">{item.quantity}</span>,
    },
    {
      key: 'unit',
      header: 'Unit',
      render: (item) => <span className="text-xs text-slate-600">{item.unit}</span>,
    },
    {
      key: 'expiry',
      header: 'Expiry Date',
      render: (item) => (
        <span
          className={`text-xs font-medium ${
            item.status === 'Expired' ? 'text-[#D92D20]' : 'text-slate-600'
          }`}
        >
          {item.expiryDate}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusChip label={item.status} />,
    },
    {
      key: 'actions',
      header: 'Action',
      render: (item) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={`Edit ${item.name}`}
            onClick={() => navigate('/kitchen-inventory/update')}
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0B63F6] hover:bg-[#EBF3FE]"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label={`Delete ${item.name}`}
            onClick={() => deleteInventoryItem(item.id)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#D92D20] hover:bg-[#FFE9E9]"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Kitchen Inventory</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor ingredient stock levels, expiry dates, and category distribution
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/kitchen-inventory/update')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Update Stock
          </button>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC]"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Item
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Items" value={128} subtitle="Active SKUs" icon={Package} tint="blue" />
        <KPICard title="Total Quantity" value="3,245" subtitle="Units in Store" icon={Layers} tint="green" />
        <KPICard title="Low Stock Items" value={18} subtitle="Below Threshold" icon={AlertTriangle} tint="orange" />
        <KPICard title="Expired Items" value={5} subtitle="Needs Disposal" icon={CalendarX2} tint="red" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-4">
          {/* Filters */}
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search inventory item..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#EEF0F4] text-xs"
              />
            </div>
            <select
              aria-label="Category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
            >
              <option value="All">All Categories</option>
              {Object.keys(CATEGORY_COLORS).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              aria-label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-[#EEF0F4] px-3 py-2 text-xs bg-white"
            >
              <option value="All">All Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Expired">Expired</option>
            </select>
          </div>

          <DataTable columns={columns} data={filtered} keyExtractor={(i) => i.id} />
        </div>

        {/* Right Panel: Alerts & Category Summary */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">Alerts</h2>
              <button
                type="button"
                onClick={() => navigate('/kitchen-inventory/update')}
                className="text-xs font-medium text-[#0B63F6] hover:underline"
              >
                View All
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#B76E00] mb-2">Low Stock ({lowStockItems.length})</p>
              <div className="space-y-2">
                {lowStockItems.map((i) => (
                  <div key={i.id} className="flex items-center justify-between text-xs bg-[#FFF4E5]/60 px-3 py-2 rounded-lg">
                    <span className="font-medium text-slate-800">{i.name}</span>
                    <span className="text-[#B76E00] font-semibold">
                      {i.quantity} {i.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#D92D20] mb-2">Expired Items ({expiredItems.length})</p>
              <div className="space-y-2">
                {expiredItems.map((i) => (
                  <div key={i.id} className="flex items-center justify-between text-xs bg-[#FFE9E9]/60 px-3 py-2 rounded-lg">
                    <span className="font-medium text-slate-800">{i.name}</span>
                    <span className="text-[#D92D20] font-semibold">{i.expiryDate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Category Summary</h2>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" innerRadius={42} outerRadius={64} paddingAngle={3}>
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {categoryData.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                    {c.name}
                  </span>
                  <span className="font-semibold text-slate-900">{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Item Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add Inventory Item" maxWidthClass="max-w-md">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Item Name</label>
            <input
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Brown Rice"
              className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as InventoryItem['category'])}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm bg-white"
              >
                {Object.keys(CATEGORY_COLORS).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Expiry Date</label>
              <input
                type="date"
                value={newExpiry}
                onChange={(e) => setNewExpiry(e.target.value)}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Quantity</label>
              <input
                type="number"
                value={newQty}
                onChange={(e) => setNewQty(Number(e.target.value))}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Unit</label>
              <select
                value={newUnit}
                onChange={(e) => setNewUnit(e.target.value as InventoryItem['unit'])}
                className="w-full rounded-lg border border-[#EEF0F4] px-3 py-2 text-sm bg-white"
              >
                <option value="kg">kg</option>
                <option value="L">L</option>
                <option value="pcs">pcs</option>
                <option value="packs">packs</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-[#EEF0F4]">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-4 py-2 rounded-lg border border-[#0B63F6] text-[#0B63F6] text-xs font-medium"
            >
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium">
              Add Item
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
