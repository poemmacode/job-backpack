import { getUser } from '@/features/auth/hooks/useAuth';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { getApplication } from '@/features/applications/repositories/applications';
import { StatusBadge } from '@/features/applications/components/StatusBadge';
import { StatusUpdateButton } from '@/features/applications/components/StatusUpdateButton';
import { StatusHistory } from '@/features/applications/components/StatusHistory';
import { DeleteApplicationButton } from './DeleteApplicationButton';
import { NoteSection } from '@/features/notes/components/NoteSection';
import { getNotesByApplication } from '@/features/notes/repositories/notes';
import { AttachmentSection } from '@/features/attachments/components/AttachmentSection';
import { getAttachments } from '@/features/attachments/repositories/attachments';
import { RecruiterSection } from '@/features/recruiters/components/RecruiterSection';
import { getRecruitersByApplication } from '@/features/recruiters/repositories/recruiters';
import { ResumeVersionSection } from '@/features/applications/components/ResumeVersionSection';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ApplicationDetailPage({ params }: PageProps) {
  const user = await getUser();

  if (!user) {
    redirect('/login');
  }

  const { id } = await params;
  const application = await getApplication(id, user.id);

  if (!application) {
    notFound();
  }

  const [notes, attachments, recruiters] = await Promise.all([
    getNotesByApplication(id),
    getAttachments(id),
    getRecruitersByApplication(id),
  ]);

  return (
    <div className="min-h-screen bg-ground pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <Link href="/dashboard/applications" className="text-sm text-muted hover:text-ink">
            ← Back to Applications
          </Link>
        </div>

        <div className="bg-card rounded-xl border border-line p-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-ink">{application.job.title}</h1>
              <p className="text-muted mt-1">{application.job.company}</p>
            </div>
            <StatusBadge status={application.status} />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            {application.job.location && (
              <div>
                <span className="text-muted">Location</span>
                <p className="text-ink">{application.job.location}</p>
              </div>
            )}
            {application.job.salary && (
              <div>
                <span className="text-muted">Salary</span>
                <p className="text-ink">{application.job.salary}</p>
              </div>
            )}
            {application.job.url && (
              <div className="col-span-2">
                <span className="text-muted">URL</span>
                <p>
                  <a
                    href={application.job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action hover:underline"
                  >
                    {application.job.url}
                  </a>
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-line">
            <StatusHistory createdAt={application.createdAt} updatedAt={application.updatedAt} />
          </div>

          <div className="mt-6 flex gap-3">
            <StatusUpdateButton applicationId={application.id} currentStatus={application.status} />
            <DeleteApplicationButton applicationId={application.id} />
          </div>
        </div>

        <div className="mt-6 bg-card rounded-xl border border-line p-6">
          <ResumeVersionSection
            applicationId={application.id}
            currentResumeVersion={application.resumeVersion}
          />
        </div>

        <div className="mt-6 bg-card rounded-xl border border-line p-6">
          <NoteSection applicationId={application.id} initialNotes={notes} />
        </div>

        <div className="mt-6 bg-card rounded-xl border border-line p-6">
          <RecruiterSection applicationId={application.id} recruiters={recruiters} />
        </div>

        <div className="mt-6 bg-card rounded-xl border border-line p-6">
          <AttachmentSection applicationId={application.id} initialAttachments={attachments} />
        </div>
      </div>
    </div>
  );
}
