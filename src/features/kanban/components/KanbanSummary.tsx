'use client';

interface KanbanSummaryProps {
  total: number;
  applied: number;
  interview: number;
  offer: number;
  rejected: number;
}

export function KanbanSummary({ total, applied, interview, offer, rejected }: KanbanSummaryProps) {
  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-action" />
        <span className="text-muted">Applied: {applied}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-yellow-500" />
        <span className="text-muted">Interview: {interview}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-green-500" />
        <span className="text-muted">Offer: {offer}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-red-500" />
        <span className="text-muted">Rejected: {rejected}</span>
      </div>
      <div className="ml-auto text-muted">Total: {total}</div>
    </div>
  );
}
