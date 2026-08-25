'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getUser } from '@/features/auth/hooks/useAuth';
import {
  createApplication,
  updateApplicationStatus,
  deleteApplication,
} from '../repositories/applications';
import { prisma } from '@/lib/prisma';

const VALID_STATUSES = ['interested', 'applied', 'interview', 'offer', 'rejected'];

export async function createApplicationAction(jobId: string, resumeVersionId?: string) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  await createApplication(jobId, user.id, resumeVersionId);
  revalidatePath('/dashboard');
  revalidatePath('/dashboard/applications');
}

export async function updateApplicationStatusAction(id: string, status: string) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  if (!VALID_STATUSES.includes(status)) {
    return { error: 'Invalid status' };
  }

  await updateApplicationStatus(id, status, user.id);
  revalidatePath('/dashboard');
  revalidatePath('/dashboard/applications');
}

export async function deleteApplicationAction(id: string) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  await deleteApplication(id, user.id);
  revalidatePath('/dashboard');
  revalidatePath('/dashboard/applications');
}

export async function updateApplicationResumeVersionAction(
  applicationId: string,
  resumeVersionId: string | null
) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const application = await prisma.application.findFirst({
    where: { id: applicationId, userId: user.id },
  });

  if (!application) {
    return { error: 'Application not found' };
  }

  await prisma.application.update({
    where: { id: applicationId },
    data: { resumeVersionId },
  });

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/applications');
  revalidatePath(`/dashboard/applications/${applicationId}`);
  return { success: true };
}
