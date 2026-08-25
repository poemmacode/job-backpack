import { getUser } from '@/features/auth/hooks/useAuth';
import { redirect } from 'next/navigation';
import { getResumeVersions } from '@/features/resume-versions/repositories/resume-versions';
import { ResumeVersionList } from '@/features/resume-versions/components/ResumeVersionList';

export default async function ResumesPage() {
  const user = await getUser();
  if (!user) redirect('/login');

  const resumeVersions = await getResumeVersions(user.id);

  return (
    <div className="p-6">
      <ResumeVersionList initialResumeVersions={resumeVersions} />
    </div>
  );
}
