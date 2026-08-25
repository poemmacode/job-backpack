'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateApplicationResumeVersionAction } from '../actions/applications';
import type { ResumeVersion } from '@/features/resume-versions/types/resume-versions';

interface ResumeVersionSectionProps {
  applicationId: string;
  currentResumeVersion: ResumeVersion | null;
}

export function ResumeVersionSection({ applicationId, currentResumeVersion }: ResumeVersionSectionProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>([]);
  const [selectedId, setSelectedId] = useState<string>(currentResumeVersion?.id || '');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    async function fetchResumeVersions() {
      try {
        const response = await fetch('/api/resume-versions');
        if (response.ok) {
          const data = await response.json();
          setResumeVersions(data);
        }
      } catch (error) {
        console.error('Failed to fetch resume versions:', error);
      }
    }
    fetchResumeVersions();
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setSelectedId(e.target.value);
    setHasChanges(e.target.value !== (currentResumeVersion?.id || ''));
  }

  function handleSave() {
    startTransition(async () => {
      await updateApplicationResumeVersionAction(
        applicationId,
        selectedId || null
      );
      setHasChanges(false);
      router.refresh();
    });
  }

  function handleClear() {
    setSelectedId('');
    setHasChanges(true);
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Resume Version</h3>

      <div className="flex items-center gap-3">
        <select
          value={selectedId}
          onChange={handleChange}
          disabled={isPending}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
        >
          <option value="">No resume attached</option>
          {resumeVersions.map((rv) => (
            <option key={rv.id} value={rv.id}>
              {rv.name} {rv.isDefault ? '(Default)' : ''}
            </option>
          ))}
        </select>

        {hasChanges && (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={isPending}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {isPending ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={handleClear}
              disabled={isPending}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {currentResumeVersion && !hasChanges && (
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Currently attached:</span>
          <a
            href={currentResumeVersion.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            {currentResumeVersion.name}
          </a>
          <button
            onClick={handleClear}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {!currentResumeVersion && !hasChanges && (
        <p className="text-sm text-gray-500">No resume attached to this application.</p>
      )}
    </div>
  );
}
