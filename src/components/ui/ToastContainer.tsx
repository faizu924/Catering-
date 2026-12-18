import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useCateringStore } from '../../store/useCateringStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useCateringStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => {
        const icon =
          t.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#118D57] shrink-0" />
          ) : t.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-[#D92D20] shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-[#0B63F6] shrink-0" />
          );
        const border =
          t.type === 'success'
            ? 'border-[#118D57]/30 bg-[#E7F8EE]'
            : t.type === 'error'
            ? 'border-[#D92D20]/30 bg-[#FFE9E9]'
            : 'border-[#0B63F6]/30 bg-[#EBF3FE]';

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border shadow-md text-sm font-medium text-slate-800 ${border}`}
          >
            <div className="flex items-center gap-2.5">
              {icon}
              <span>{t.message}</span>
            </div>
            <button
              type="button"
              onClick={() => removeToast(t.id)}
              aria-label="Dismiss notification"
              className="text-slate-500 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
