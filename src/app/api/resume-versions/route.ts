import { NextResponse } from 'next/server';
import { getUser } from '@/features/auth/hooks/useAuth';
import { getResumeVersions } from '@/features/resume-versions/repositories/resume-versions';

export async function GET() {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const resumeVersions = await getResumeVersions(user.id);
  return NextResponse.json(resumeVersions);
}
