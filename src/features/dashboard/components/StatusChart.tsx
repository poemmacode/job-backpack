'use client';

import type { ApplicationStatus } from '@/features/applications/types';

interface StatusChartProps {
  byStatus: Record<string, number>;
}

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  interested: 'bg-muted',
  applied: 'bg-action',
  interview: 'bg-yellow-500',
  offer: 'bg-green-500',
  accepted: 'bg-emerald-600',
  rejected: 'bg-red-500',
  ghosted: 'bg-line-strong',
  withdrawn: 'bg-orange-500',
};

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  interested: 'Interested',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  accepted: 'Accepted',
  rejected: 'Rejected',
  ghosted: 'Ghosted',
  withdrawn: 'Withdrawn',
};

export function StatusChart({ byStatus }: StatusChartProps) {
  const maxCount = Math.max(...Object.values(byStatus), 1);

  const allStatuses: ApplicationStatus[] = [
    'interested',
    'applied',
    'interview',
    'offer',
    'accepted',
    'rejected',
    'ghosted',
    'withdrawn',
  ];

  const activeStatuses = allStatuses.filter((s) => (byStatus[s] || 0) > 0);

  if (activeStatuses.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-line p-6">
        <h3 className="text-sm font-medium text-muted mb-4">Status Distribution</h3>
        <p className="text-muted text-sm">No applications yet</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h3 className="text-sm font-medium text-muted mb-4">Status Distribution</h3>
      <div className="space-y-3">
        {activeStatuses.map((status) => {
          const count = byStatus[status] || 0;
          const percentage = (count / maxCount) * 100;

          return (
            <div key={status}>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-ink">{STATUS_LABELS[status]}</span>
                <span className="font-medium text-ink">{count}</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${STATUS_COLORS[status]}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
