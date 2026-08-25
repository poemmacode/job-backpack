'use client';

import type { ResumeVersion } from '../types/resume-versions';

interface ResumeVersionSelectorProps {
  resumeVersions: ResumeVersion[];
  selectedId: string | null;
  onChange: (id: string | null) => void;
  disabled?: boolean;
}

export function ResumeVersionSelector({
  resumeVersions,
  selectedId,
  onChange,
  disabled = false,
}: ResumeVersionSelectorProps) {
  return (
    <div>
      <label htmlFor="resumeVersion" className="block text-sm font-medium text-gray-700 mb-1">
        Resume Version
      </label>
      <select
        id="resumeVersion"
        value={selectedId || ''}
        onChange={(e) => onChange(e.target.value || null)}
        disabled={disabled}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">No resume selected</option>
        {resumeVersions.map((rv) => (
          <option key={rv.id} value={rv.id}>
            {rv.name} {rv.isDefault ? '(Default)' : ''}
          </option>
        ))}
      </select>
    </div>
  );
}
