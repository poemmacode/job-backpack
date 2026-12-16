import type { ResumeVersion } from '../types/resume-versions';

interface ResumeVersionBadgeProps {
  resumeVersion: ResumeVersion | null;
}

export function ResumeVersionBadge({ resumeVersion }: ResumeVersionBadgeProps) {
  if (!resumeVersion) {
    return null;
  }

  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-soft text-action">
      <svg
        className="mr-1.5 h-3 w-3"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      {resumeVersion.name}
    </span>
  );
}
