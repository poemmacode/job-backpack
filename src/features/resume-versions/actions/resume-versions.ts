'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getUser } from '@/features/auth/hooks/useAuth';
import { createClient } from '@/lib/supabase-server';
import {
  createResumeVersion as createResumeVersionRepo,
  updateResumeVersion as updateResumeVersionRepo,
  deleteResumeVersion as deleteResumeVersionRepo,
  setDefaultResumeVersion as setDefaultResumeVersionRepo,
  cloneResumeVersion as cloneResumeVersionRepo,
} from '../repositories/resume-versions';
import { ALLOWED_RESUME_FILE_TYPES, MAX_RESUME_FILE_SIZE } from '../types/resume-versions';
import { createResumeVersionSchema, updateResumeVersionSchema } from '../schemas/resume-versions';

export async function createResumeVersionAction(formData: FormData) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const name = formData.get('name') as string;
  const tagsStr = formData.get('tags') as string;
  const isDefault = formData.get('isDefault') === 'true';
  const file = formData.get('file') as File;

  const validationResult = createResumeVersionSchema.safeParse({
    name,
    tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [],
    isDefault,
  });

  if (!validationResult.success) {
    return { error: validationResult.error.issues[0].message };
  }

  if (!file) {
    return { error: 'No file provided' };
  }

  if (file.size > MAX_RESUME_FILE_SIZE) {
    return { error: 'File size must be less than 10MB' };
  }

  if (!ALLOWED_RESUME_FILE_TYPES.includes(file.type)) {
    return { error: 'File type not allowed. Allowed: PDF, DOC, DOCX' };
  }

  const supabase = await createClient();
  const fileName = `${user.id}/${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage.from('resumes').upload(fileName, file);

  if (uploadError) {
    return { error: 'Failed to upload file' };
  }

  const { data: urlData } = supabase.storage.from('resumes').getPublicUrl(fileName);
  const publicUrl = urlData.publicUrl;

  const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [];

  await createResumeVersionRepo(
    user.id,
    name,
    publicUrl,
    file.size,
    file.type,
    tags,
    isDefault
  );

  revalidatePath('/dashboard/resumes');
  return { success: true };
}

export async function updateResumeVersionAction(id: string, formData: FormData) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const name = formData.get('name') as string;
  const tagsStr = formData.get('tags') as string;
  const isDefault = formData.get('isDefault') === 'true';

  const validationResult = updateResumeVersionSchema.safeParse({
    name,
    tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [],
    isDefault,
  });

  if (!validationResult.success) {
    return { error: validationResult.error.issues[0].message };
  }

  const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [];

  await updateResumeVersionRepo(id, user.id, {
    name,
    tags,
    isDefault,
  });

  revalidatePath('/dashboard/resumes');
  revalidatePath(`/dashboard/resumes/${id}`);
  return { success: true };
}

export async function deleteResumeVersionAction(id: string) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const supabase = await createClient();
  const { data: files } = await supabase.storage.from('resumes').list();

  const file = files?.find(f => f.name.includes(id));
  if (file) {
    await supabase.storage.from('resumes').remove([file.name]);
  }

  await deleteResumeVersionRepo(id, user.id);
  revalidatePath('/dashboard/resumes');
  return { success: true };
}

export async function setDefaultResumeVersionAction(id: string) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  await setDefaultResumeVersionRepo(id, user.id);
  revalidatePath('/dashboard/resumes');
  return { success: true };
}

export async function cloneResumeVersionAction(id: string, newName: string) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  if (!newName || newName.trim().length === 0) {
    return { error: 'New name is required' };
  }

  await cloneResumeVersionRepo(id, user.id, newName.trim());
  revalidatePath('/dashboard/resumes');
  return { success: true };
}

export async function uploadResumeVersionFileAction(id: string, formData: FormData) {
  const user = await getUser();
  if (!user) {
    redirect('/login');
  }

  const file = formData.get('file') as File;
  if (!file) {
    return { error: 'No file provided' };
  }

  if (file.size > MAX_RESUME_FILE_SIZE) {
    return { error: 'File size must be less than 10MB' };
  }

  if (!ALLOWED_RESUME_FILE_TYPES.includes(file.type)) {
    return { error: 'File type not allowed. Allowed: PDF, DOC, DOCX' };
  }

  const supabase = await createClient();
  const fileName = `${user.id}/${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage.from('resumes').upload(fileName, file);

  if (uploadError) {
    return { error: 'Failed to upload file' };
  }

  const { data: urlData } = supabase.storage.from('resumes').getPublicUrl(fileName);
  const publicUrl = urlData.publicUrl;

  await updateResumeVersionRepo(id, user.id, {
    name: undefined,
    url: publicUrl,
    size: file.size,
    type: file.type,
  });

  revalidatePath('/dashboard/resumes');
  revalidatePath(`/dashboard/resumes/${id}`);
  return { success: true };
}
