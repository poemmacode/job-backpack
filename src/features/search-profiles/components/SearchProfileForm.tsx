'use client';

import { useState } from 'react';
import { SearchProfile, SearchProfileFormData, WorkType } from '../types/search-profiles';
import { buttonClassName } from '@/components/Button';

interface SearchProfileFormProps {
  profile: SearchProfile | null;
  onSubmit: (data: SearchProfileFormData) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

const WORK_TYPES: { value: WorkType; label: string }[] = [
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'onsite', label: 'Onsite' },
  { value: 'any', label: 'Any' },
];

export function SearchProfileForm({
  profile,
  onSubmit,
  onClose,
  isLoading,
}: SearchProfileFormProps) {
  const [name, setName] = useState(profile?.name || '');
  const [locations, setLocations] = useState(profile?.locations.join(', ') || '');
  const [workType, setWorkType] = useState<WorkType | ''>((profile?.workType as WorkType) || '');
  const [salaryMin, setSalaryMin] = useState(profile?.salaryMin?.toString() || '');
  const [salaryMax, setSalaryMax] = useState(profile?.salaryMax?.toString() || '');
  const [skills, setSkills] = useState(profile?.skills.join(', ') || '');
  const [notes, setNotes] = useState(profile?.notes || '');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    const data: SearchProfileFormData = {
      name: name.trim(),
      locations: locations
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
      workType: (workType as WorkType) || null,
      salaryMin: salaryMin ? parseInt(salaryMin) : null,
      salaryMax: salaryMax ? parseInt(salaryMax) : null,
      skills: skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      notes: notes.trim() || null,
    };

    await onSubmit(data);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-ink">
              {profile ? 'Edit Profile' : 'New Search Profile'}
            </h2>
            <button onClick={onClose} className="text-muted hover:text-ink text-2xl leading-none">
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Remote Backend Developer"
                className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Locations (comma separated)
              </label>
              <input
                type="text"
                value={locations}
                onChange={(e) => setLocations(e.target.value)}
                placeholder="e.g., Remote, US, Europe"
                className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">Work Type</label>
              <div className="flex flex-wrap gap-2">
                {WORK_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setWorkType(workType === type.value ? '' : type.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      workType === type.value
                        ? 'bg-action text-white'
                        : 'bg-surface text-ink hover:bg-line'
                    }`}
                    disabled={isLoading}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1">Min Salary</label>
                <input
                  type="number"
                  value={salaryMin}
                  onChange={(e) => setSalaryMin(e.target.value)}
                  placeholder="e.g., 80000"
                  className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1">Max Salary</label>
                <input
                  type="number"
                  value={salaryMax}
                  onChange={(e) => setSalaryMax(e.target.value)}
                  placeholder="e.g., 120000"
                  className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Skills (comma separated)
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g., React, Node.js, TypeScript"
                className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-1">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Prefer startups, flexible hours"
                rows={3}
                className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action resize-none"
                disabled={isLoading}
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className={buttonClassName({
                  variant: 'secondary',
                  size: 'sm',
                  className: 'flex-1',
                })}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className={buttonClassName({ size: 'sm', className: 'flex-1' })}
              >
                {isLoading ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
