import Link from 'next/link';
import { DeleteJobButton } from './DeleteJobButton';
import { ApplyButton } from '@/features/applications/components/ApplyButton';
import { buttonClassName } from '@/components/Button';

interface JobHeaderProps {
  id: string;
  title: string;
  company: string;
  url?: string | null;
  hasApplied: boolean;
}

export function JobHeader({ id, title, company, url, hasApplied }: JobHeaderProps) {
  return (
    <div className="mb-8">
      <nav className="flex items-center space-x-2 text-sm text-muted mb-4">
        <Link href="/dashboard" className="hover:text-ink">
          Dashboard
        </Link>
        <span className="text-muted">/</span>
        <Link href="/dashboard/jobs" className="hover:text-ink">
          Jobs
        </Link>
        <span className="text-muted">/</span>
        <span className="text-ink font-medium">{title}</span>
      </nav>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">{title}</h1>
          <p className="text-lg text-ink">{company}</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <ApplyButton jobId={id} hasApplied={hasApplied} />
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-action bg-accent-soft rounded-lg hover:bg-accent-soft"
            >
              View Original
            </a>
          )}
          <Link
            href={`/dashboard/jobs/${id}/edit`}
            className={buttonClassName({ variant: 'secondary', size: 'sm' })}
          >
            Edit
          </Link>
          <DeleteJobButton jobId={id} />
          <Link
            href="/dashboard/jobs"
            className={buttonClassName({ variant: 'secondary', size: 'sm' })}
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
