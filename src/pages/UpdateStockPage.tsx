import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, RotateCcw, Save } from 'lucide-react';
import { useCateringStore, computeInventoryStatus } from '../store/useCateringStore';
import { StatusChip } from '../components/ui/StatusChip';
import type { InventoryItem } from '../types';

export const UpdateStockPage: React.FC = () => {
  const { inventory, stockUpdates, bulkUpdateInventory, addToast } = useCateringStore();
  const navigate = useNavigate();

  const [draft, setDraft] = useState<InventoryItem[]>(() => inventory.map((i) => ({ ...i })));

  const updateField = <K extends keyof InventoryItem>(id: string, key: K, value: InventoryItem[K]) => {
    setDraft((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, [key]: value };
        updated.status = computeInventoryStatus(updated.quantity, updated.minThreshold, updated.expiryDate);
        return updated;
      })
    );
  };

  const removeRow = (id: string) => {
    setDraft((prev) => prev.filter((i) => i.id !== id));
  };

  const handleReset = () => {
    setDraft(inventory.map((i) => ({ ...i })));
    addToast('info', 'Changes reset to saved stock');
  };

  const handleSaveAll = () => {
    bulkUpdateInventory(draft);
    navigate('/kitchen-inventory');
  };

  const summary = useMemo(() => {
    const inStock = draft.filter((i) => i.status === 'In Stock').length;
    const lowStock = draft.filter((i) => i.status === 'Low Stock').length;
    const expired = draft.filter((i) => i.status === 'Expired').length;
    return { total: draft.length, inStock, lowStock, expired };
  }, [draft]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500 mb-1">Kitchen Inventory / Update Stock</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/kitchen-inventory')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#EEF0F4] bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Inventory
            </button>
            <h1 className="text-xl font-bold text-slate-900">Update Stock</h1>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0B63F6] bg-white text-[#0B63F6] text-xs font-medium hover:bg-[#EBF3FE]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Changes
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B63F6] text-white text-xs font-medium hover:bg-[#0952CC]"
          >
            <Save className="w-3.5 h-3.5" />
            Update All Changes
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Editable Table */}
        <div className="lg:col-span-8 bg-white rounded-[12px] border border-[#EEF0F4] shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#EEF0F4]">
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Item</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Category</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Quantity</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Unit</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Expiry Date</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF0F4]">
                {draft.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{item.name}</td>
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{item.category}</td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        aria-label={`Quantity for ${item.name}`}
                        value={item.quantity}
                        onChange={(e) => updateField(item.id, 'quantity', Number(e.target.value))}
                        className="w-20 rounded-lg border border-[#EEF0F4] px-2.5 py-1 text-xs"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Unit for ${item.name}`}
                        value={item.unit}
                        onChange={(e) => updateField(item.id, 'unit', e.target.value as InventoryItem['unit'])}
                        className="rounded-lg border border-[#EEF0F4] px-2 py-1 text-xs bg-white"
                      >
                        <option value="kg">kg</option>
                        <option value="L">L</option>
                        <option value="pcs">pcs</option>
                        <option value="packs">packs</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="date"
                        aria-label={`Expiry date for ${item.name}`}
                        value={item.expiryDate}
                        onChange={(e) => updateField(item.id, 'expiryDate', e.target.value)}
                        className="rounded-lg border border-[#EEF0F4] px-2 py-1 text-xs"
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusChip label={item.status} />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeRow(item.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#D92D20] hover:bg-[#FFE9E9]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">Stock Summary (After Update)</h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-[#EEF0F4]">
                <p className="text-slate-500">Total SKUs</p>
                <p className="text-lg font-bold text-slate-900 mt-0.5">{summary.total}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#E7F8EE]/60 border border-[#118D57]/20">
                <p className="text-[#118D57]">In Stock</p>
                <p className="text-lg font-bold text-[#118D57] mt-0.5">{summary.inStock}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF4E5]/60 border border-[#B76E00]/20">
                <p className="text-[#B76E00]">Low Stock</p>
                <p className="text-lg font-bold text-[#B76E00] mt-0.5">{summary.lowStock}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FFE9E9]/60 border border-[#D92D20]/20">
                <p className="text-[#D92D20]">Expired</p>
                <p className="text-lg font-bold text-[#D92D20] mt-0.5">{summary.expired}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[12px] border border-[#EEF0F4] shadow-card p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">Recent Stock Updates</h2>
            <div className="space-y-2.5">
              {stockUpdates.slice(0, 5).map((su) => (
                <div key={su.id} className="text-xs border-b border-[#EEF0F4] pb-2 last:border-0 last:pb-0">
                  <div className="flex justify-between font-medium text-slate-800">
                    <span>{su.itemName}</span>
                    <span>
                      {su.previousQty} → {su.newQty} {su.unit}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {su.updatedBy} • {su.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#EBF3FE]/60 rounded-[12px] border border-[#0B63F6]/20 p-5 text-xs text-slate-700 space-y-1.5">
            <h2 className="text-sm font-semibold text-[#0B63F6]">Important Notes</h2>
            <p>• Items below minimum threshold automatically switch to Low Stock.</p>
            <p>• Items past today&apos;s date are flagged Expired and must be quarantined.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
