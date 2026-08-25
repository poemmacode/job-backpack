import type { ResumeVersion } from '@prisma/client';

export type { ResumeVersion };

export const ALLOWED_RESUME_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const MAX_RESUME_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const RESUME_FILE_TYPE_LABELS: Record<string, string> = {
  'application/pdf': 'PDF',
  'application/msword': 'DOC',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
};

export interface CreateResumeVersionInput {
  name: string;
  tags?: string[];
  isDefault?: boolean;
}

export interface UpdateResumeVersionInput {
  name?: string;
  tags?: string[];
  isDefault?: boolean;
}

export interface ResumeVersionFilters {
  search?: string;
  tags?: string[];
  isDefault?: boolean;
}

export function formatResumeFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
