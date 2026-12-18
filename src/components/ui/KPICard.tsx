import React from 'react';
import type { LucideIcon } from 'lucide-react';

export type KPITint = 'blue' | 'green' | 'purple' | 'orange' | 'red';

const TINT_MAP: Record<KPITint, { bg: string; iconText: string; cardBg: string }> = {
  blue: { bg: 'bg-[#EBF3FE]', iconText: 'text-[#0B63F6]', cardBg: 'bg-white' },
  green: { bg: 'bg-[#E7F8EE]', iconText: 'text-[#118D57]', cardBg: 'bg-white' },
  purple: { bg: 'bg-[#F3E8FF]', iconText: 'text-[#7E22CE]', cardBg: 'bg-white' },
  orange: { bg: 'bg-[#FFF4E5]', iconText: 'text-[#D9531E]', cardBg: 'bg-white' },
  red: { bg: 'bg-[#FFE9E9]', iconText: 'text-[#D92D20]', cardBg: 'bg-white' },
};

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendPositive?: boolean;
  icon: LucideIcon;
  tint?: KPITint;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon: Icon,
  tint = 'blue',
}) => {
  const colors = TINT_MAP[tint];
  return (
    <div className={`${colors.cardBg} rounded-[12px] border border-[#EEF0F4] shadow-card p-5 flex items-start justify-between gap-4`}>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide truncate">{title}</p>
        <p className="mt-2 text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
        {(subtitle || trend) && (
          <div className="mt-1.5 flex items-center gap-2 flex-wrap">
            {trend && (
              <span
                className={`text-xs font-semibold ${
                  trendPositive ? 'text-[#118D57]' : 'text-[#D92D20]'
                }`}
              >
                {trend}
              </span>
            )}
            {subtitle && <span className="text-xs text-slate-500">{subtitle}</span>}
          </div>
        )}
      </div>
      <div className={`w-11 h-11 rounded-xl ${colors.bg} ${colors.iconText} flex items-center justify-center shrink-0`}>
        <Icon className="w-5 h-5" />
      </div>
    </div>
  );
};
