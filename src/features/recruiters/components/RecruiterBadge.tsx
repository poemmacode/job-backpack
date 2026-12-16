import type { Recruiter } from '../types';

interface RecruiterBadgeProps {
  recruiter: Recruiter;
  role?: string | null;
}

export function RecruiterBadge({ recruiter, role }: RecruiterBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface rounded-full">
      <div className="w-6 h-6 bg-surface rounded-full flex items-center justify-center">
        <span className="text-xs font-medium text-muted">
          {recruiter.name.charAt(0).toUpperCase()}
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-medium text-ink">{recruiter.name}</span>
        {recruiter.company && <span className="text-[10px] text-muted">{recruiter.company}</span>}
      </div>
      {role && (
        <span className="text-[10px] px-1.5 py-0.5 bg-surface rounded text-muted capitalize">
          {role.replace('_', ' ')}
        </span>
      )}
    </div>
  );
}
