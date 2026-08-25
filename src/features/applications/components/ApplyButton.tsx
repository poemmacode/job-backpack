'use client';

import { useState, useEffect } from 'react';
import { createApplicationAction } from '../actions/applications';
import { Button } from '@/components/Button';
import type { ResumeVersion } from '@/features/resume-versions/types/resume-versions';

interface ApplyButtonProps {
  jobId: string;
  hasApplied: boolean;
}

export function ApplyButton({ jobId, hasApplied }: ApplyButtonProps) {
  const [isApplying, setIsApplying] = useState(false);
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>([]);
  const [selectedResumeVersionId, setSelectedResumeVersionId] = useState<string | null>(null);
  const [showSelector, setShowSelector] = useState(false);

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

  if (hasApplied) {
    return (
      <Button variant="secondary" disabled>
        Already Applied
      </Button>
    );
  }

  async function handleApply() {
    if (resumeVersions.length > 0 && !showSelector) {
      setShowSelector(true);
      return;
    }

    setIsApplying(true);
    await createApplicationAction(jobId, selectedResumeVersionId || undefined);
  }

  function handleCancel() {
    setShowSelector(false);
    setSelectedResumeVersionId(null);
  }

  if (showSelector) {
    return (
      <div className="flex flex-col gap-2">
        <select
          value={selectedResumeVersionId || ''}
          onChange={(e) => setSelectedResumeVersionId(e.target.value || null)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">No resume selected</option>
          {resumeVersions.map((rv) => (
            <option key={rv.id} value={rv.id}>
              {rv.name} {rv.isDefault ? '(Default)' : ''}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <Button onClick={handleApply} disabled={isApplying} className="flex-1">
            {isApplying ? 'Applying...' : 'Apply'}
          </Button>
          <Button onClick={handleCancel} variant="secondary" className="flex-1">
            Cancel
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Button onClick={handleApply} disabled={isApplying}>
      {isApplying ? 'Applying...' : 'Apply'}
    </Button>
  );
}
