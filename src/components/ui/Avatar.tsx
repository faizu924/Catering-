import React from 'react';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-emerald-100 text-emerald-700',
  'bg-purple-100 text-purple-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
];

export const Avatar: React.FC<AvatarProps> = ({ name, size = 'sm' }) => {
  const parts = name.trim().split(' ');
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : name.slice(0, 2).toUpperCase();

  const colorIndex = name.charCodeAt(0) % COLORS.length;
  const sizeClass =
    size === 'lg' ? 'w-12 h-12 text-base' : size === 'md' ? 'w-9 h-9 text-xs' : 'w-8 h-8 text-xs';

  return (
    <div
      className={`${sizeClass} ${COLORS[colorIndex]} rounded-full font-semibold flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
};
