'use client';

import { useDroppable } from '@dnd-kit/core';
import { KanbanCard } from './KanbanCard';
import type { KanbanColumn as KanbanColumnType } from '../types';

interface KanbanColumnProps {
  column: KanbanColumnType;
}

export function KanbanColumn({ column }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div
      className={`flex flex-col min-w-[280px] max-w-[320px] rounded-xl border-2 ${column.color} ${column.bgColor} ${
        isOver ? 'ring-2 ring-action ring-opacity-50' : ''
      }`}
    >
      <div className="p-3 border-b border-line">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-ink">{column.title}</h3>
          <span className="text-sm font-medium text-muted bg-card px-2 py-0.5 rounded-full">
            {column.applications.length}
          </span>
        </div>
      </div>

      <div ref={setNodeRef} className="p-2 flex-1 overflow-y-auto max-h-[calc(100vh-280px)]">
        <div className="space-y-2">
          {column.applications.length === 0 ? (
            <div className="text-center py-8 text-muted text-sm">No applications</div>
          ) : (
            column.applications.map((app) => <KanbanCard key={app.id} application={app} />)
          )}
        </div>
      </div>
    </div>
  );
}
