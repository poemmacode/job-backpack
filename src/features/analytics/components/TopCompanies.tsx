'use client';

import { TopCompany } from '../types/analytics';

interface TopCompaniesProps {
  companies: TopCompany[];
}

export function TopCompanies({ companies }: TopCompaniesProps) {
  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h3 className="text-sm font-medium text-muted mb-4">Top Companies</h3>

      {companies.length === 0 ? (
        <p className="text-muted text-sm">No data available</p>
      ) : (
        <div className="space-y-3">
          {companies.map((item, index) => (
            <div key={item.company} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted w-5">{index + 1}</span>
                <span className="text-sm text-ink">{item.company}</span>
              </div>
              <span className="text-sm font-medium text-ink">{item.count}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
