'use client';

import { useState } from 'react';
import type { ResumeVersion } from '../types/resume-versions';

interface UseResumeVersionsOptions {
  initialData?: ResumeVersion[];
}

export function useResumeVersions({ initialData = [] }: UseResumeVersionsOptions = {}) {
  const [resumeVersions, setResumeVersions] = useState<ResumeVersion[]>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/resume-versions');
      if (!response.ok) {
        throw new Error('Failed to fetch resume versions');
      }
      const data = await response.json();
      setResumeVersions(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    resumeVersions,
    isLoading,
    error,
    refresh,
  };
}
