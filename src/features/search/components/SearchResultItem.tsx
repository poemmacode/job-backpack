'use client';

import type { SearchResult, SearchResultType } from '../types';

interface SearchResultItemProps {
  result: SearchResult;
  isSelected: boolean;
  onSelect: () => void;
  onHover: () => void;
}

const TYPE_ICONS: Record<SearchResultType, string> = {
  job: '💼',
  application: '📋',
  note: '📝',
  recruiter: '👤',
};

const TYPE_COLORS: Record<SearchResultType, string> = {
  job: 'text-action',
  application: 'text-amber-700',
  note: 'text-yellow-600',
  recruiter: 'text-green-600',
};

export function SearchResultItem({ result, isSelected, onSelect, onHover }: SearchResultItemProps) {
  return (
    <a
      href={result.href}
      onClick={(e) => {
        e.preventDefault();
        onSelect();
      }}
      onMouseEnter={onHover}
      className={`flex items-center gap-3 px-4 py-3 transition-colors ${
        isSelected ? 'bg-accent-soft' : 'hover:bg-ground'
      }`}
    >
      <span className="text-lg">{TYPE_ICONS[result.type]}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink truncate">{result.title}</p>
        <p className={`text-xs ${TYPE_COLORS[result.type]}`}>{result.subtitle}</p>
      </div>
    </a>
  );
}
