'use client';

import { PeriodComparison } from '../types/analytics';

interface ComparisonCardProps {
  label: string;
  comparison: PeriodComparison;
  suffix?: string;
}

export function ComparisonCard({ label, comparison, suffix = '' }: ComparisonCardProps) {
  const { changePercent, direction } = comparison;

  const directionIcon = direction === 'up' ? '↑' : direction === 'down' ? '↓' : '→';
  const directionColor =
    direction === 'up' ? 'text-green-600' : direction === 'down' ? 'text-red-600' : 'text-muted';

  return (
    <div className="bg-card rounded-xl border border-line p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="text-2xl font-bold text-ink mt-1">
        {comparison.current}
        {suffix}
      </p>
      <p className={`text-xs mt-1 ${directionColor}`}>
        {directionIcon} {Math.abs(changePercent)}% vs previous period
      </p>
    </div>
  );
}
