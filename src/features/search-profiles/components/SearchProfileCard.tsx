'use client';

import { SearchProfile } from '../types/search-profiles';

interface SearchProfileCardProps {
  profile: SearchProfile;
  onEdit: (profile: SearchProfile) => void;
  onDelete: (profile: SearchProfile) => void;
  onSetDefault: (id: string) => void;
  isLoading: boolean;
}

const WORK_TYPE_LABELS: Record<string, string> = {
  remote: 'Remote',
  hybrid: 'Hybrid',
  onsite: 'Onsite',
  any: 'Any',
};

export function SearchProfileCard({
  profile,
  onEdit,
  onDelete,
  onSetDefault,
  isLoading,
}: SearchProfileCardProps) {
  return (
    <div
      className={`bg-card rounded-xl border p-5 transition-all hover:shadow-md ${
        profile.isDefault ? 'border-action ring-2 ring-accent-soft' : 'border-line'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-ink">{profile.name}</h3>
          {profile.isDefault && (
            <span className="text-xs bg-accent-soft text-action px-2 py-0.5 rounded-full font-medium">
              Active
            </span>
          )}
        </div>
      </div>

      <div className="space-y-2 text-sm text-muted mb-4">
        {profile.locations.length > 0 && (
          <div className="flex items-center gap-2">
            <span>📍</span>
            <span>{profile.locations.join(', ')}</span>
          </div>
        )}

        {profile.workType && (
          <div className="flex items-center gap-2">
            <span>💼</span>
            <span>{WORK_TYPE_LABELS[profile.workType]}</span>
          </div>
        )}

        {(profile.salaryMin || profile.salaryMax) && (
          <div className="flex items-center gap-2">
            <span>💰</span>
            <span>
              {profile.salaryMin && profile.salaryMax
                ? `$${profile.salaryMin.toLocaleString()} - $${profile.salaryMax.toLocaleString()}`
                : profile.salaryMin
                  ? `From $${profile.salaryMin.toLocaleString()}`
                  : `Up to $${profile.salaryMax?.toLocaleString()}`}
            </span>
          </div>
        )}

        {profile.skills.length > 0 && (
          <div className="flex items-start gap-2">
            <span>🛠</span>
            <div className="flex flex-wrap gap-1">
              {profile.skills.map((skill) => (
                <span key={skill} className="bg-surface text-ink px-2 py-0.5 rounded text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {profile.notes && (
          <div className="flex items-start gap-2">
            <span>📝</span>
            <span className="text-muted">{profile.notes}</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-line">
        {!profile.isDefault && (
          <button
            onClick={() => onSetDefault(profile.id)}
            disabled={isLoading}
            className="text-xs text-action underline-offset-4 hover:underline font-medium disabled:opacity-50"
          >
            Set as Active
          </button>
        )}
        <button
          onClick={() => onEdit(profile)}
          disabled={isLoading}
          className="text-xs text-muted hover:text-ink font-medium disabled:opacity-50 ml-auto"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(profile)}
          disabled={isLoading}
          className="text-xs text-red-600 hover:text-red-700 font-medium disabled:opacity-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
