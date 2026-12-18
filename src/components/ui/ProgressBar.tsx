import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'green' | 'amber' | 'blue' | 'red';
  showLabel?: boolean;
  heightClass?: string;
}

const COLOR_MAP = {
  green: 'bg-[#118D57]',
  amber: 'bg-[#F59E0B]',
  blue: 'bg-[#0B63F6]',
  red: 'bg-[#D92D20]',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color,
  showLabel = false,
  heightClass = 'h-2',
}) => {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  const resolvedColor = color ?? (pct < 70 ? 'amber' : 'green');

  return (
    <div className="w-full flex items-center gap-2.5">
      <div className={`flex-1 bg-slate-100 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${COLOR_MAP[resolvedColor]} ${heightClass} rounded-full transition-all duration-300`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && <span className="text-xs font-semibold text-slate-700 w-9 text-right">{pct}%</span>}
    </div>
  );
};
