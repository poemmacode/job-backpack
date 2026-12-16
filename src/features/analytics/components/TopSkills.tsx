'use client';

import { TopSkill } from '../types/analytics';

interface TopSkillsProps {
  skills: TopSkill[];
}

export function TopSkills({ skills }: TopSkillsProps) {
  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h3 className="text-sm font-medium text-muted mb-4">Top Skills</h3>

      {skills.length === 0 ? (
        <p className="text-muted text-sm">No data available</p>
      ) : (
        <div className="space-y-3">
          {skills.map((item, index) => (
            <div key={item.skill} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted w-5">{index + 1}</span>
                <span className="text-sm text-ink">{item.skill}</span>
              </div>
              <span className="text-sm font-medium text-ink">{item.count}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
