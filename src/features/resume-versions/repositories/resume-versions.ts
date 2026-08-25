import { prisma } from '@/lib/prisma';
import type { ResumeVersionFilters } from '../types/resume-versions';

export async function getResumeVersions(userId: string, filters?: ResumeVersionFilters) {
  const where: {
    userId: string;
    name?: { contains: string; mode: 'insensitive' };
    tags?: { hasSome: string[] };
    isDefault?: boolean;
  } = { userId };

  if (filters?.search) {
    where.name = { contains: filters.search, mode: 'insensitive' };
  }

  if (filters?.tags && filters.tags.length > 0) {
    where.tags = { hasSome: filters.tags };
  }

  if (filters?.isDefault !== undefined) {
    where.isDefault = filters.isDefault;
  }

  return prisma.resumeVersion.findMany({
    where,
    orderBy: [{ isDefault: 'desc' }, { updatedAt: 'desc' }],
  });
}

export async function getResumeVersion(id: string, userId: string) {
  return prisma.resumeVersion.findFirst({
    where: { id, userId },
  });
}

export async function getDefaultResumeVersion(userId: string) {
  return prisma.resumeVersion.findFirst({
    where: { userId, isDefault: true },
  });
}

export async function createResumeVersion(
  userId: string,
  name: string,
  url: string,
  size: number,
  type: string,
  tags: string[] = [],
  isDefault: boolean = false
) {
  if (isDefault) {
    await prisma.resumeVersion.updateMany({
      where: { userId, isDefault: true },
      data: { isDefault: false },
    });
  }

  return prisma.resumeVersion.create({
    data: {
      userId,
      name,
      url,
      size,
      type,
      tags,
      isDefault,
    },
  });
}

export async function updateResumeVersion(
  id: string,
  userId: string,
  data: { name?: string; tags?: string[]; isDefault?: boolean; url?: string; size?: number; type?: string }
) {
  const version = await prisma.resumeVersion.findFirst({
    where: { id, userId },
  });

  if (!version) {
    throw new Error('Resume version not found');
  }

  if (data.isDefault) {
    await prisma.resumeVersion.updateMany({
      where: { userId, isDefault: true, id: { not: id } },
      data: { isDefault: false },
    });
  }

  return prisma.resumeVersion.update({
    where: { id },
    data,
  });
}

export async function deleteResumeVersion(id: string, userId: string) {
  const version = await prisma.resumeVersion.findFirst({
    where: { id, userId },
  });

  if (!version) {
    throw new Error('Resume version not found');
  }

  return prisma.resumeVersion.delete({
    where: { id },
  });
}

export async function setDefaultResumeVersion(id: string, userId: string) {
  const version = await prisma.resumeVersion.findFirst({
    where: { id, userId },
  });

  if (!version) {
    throw new Error('Resume version not found');
  }

  await prisma.resumeVersion.updateMany({
    where: { userId, isDefault: true },
    data: { isDefault: false },
  });

  return prisma.resumeVersion.update({
    where: { id },
    data: { isDefault: true },
  });
}

export async function cloneResumeVersion(id: string, userId: string, newName: string) {
  const version = await prisma.resumeVersion.findFirst({
    where: { id, userId },
  });

  if (!version) {
    throw new Error('Resume version not found');
  }

  return prisma.resumeVersion.create({
    data: {
      userId,
      name: newName,
      url: version.url,
      size: version.size,
      type: version.type,
      tags: version.tags,
      isDefault: false,
    },
  });
}

export async function getResumeVersionsByTags(userId: string, tags: string[]) {
  return prisma.resumeVersion.findMany({
    where: {
      userId,
      tags: { hasSome: tags },
    },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function searchResumeVersions(userId: string, query: string) {
  return prisma.resumeVersion.findMany({
    where: {
      userId,
      OR: [
        { name: { contains: query, mode: 'insensitive' } },
        { tags: { has: query } },
      ],
    },
    orderBy: { updatedAt: 'desc' },
  });
}
