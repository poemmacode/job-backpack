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
      <label htmlFor="resumeVersion" className="block text-sm font-medium text-ink mb-1">
        Resume Version
      </label>
      <select
        id="resumeVersion"
        value={selectedId || ''}
        onChange={(e) => onChange(e.target.value || null)}
        disabled={disabled}
        className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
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
