'use client';

import { useState } from 'react';
import { createResumeVersionAction } from '../actions/resume-versions';
import { ALLOWED_RESUME_FILE_TYPES, MAX_RESUME_FILE_SIZE } from '../types/resume-versions';
import { buttonClassName } from '@/components/Button';

interface ResumeVersionFormProps {
  onCreated: () => void;
}

export function ResumeVersionForm({ onCreated }: ResumeVersionFormProps) {
  const [name, setName] = useState('');
  const [tags, setTags] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    if (!file) {
      setError('Please select a file');
      return;
    }

    if (file.size > MAX_RESUME_FILE_SIZE) {
      setError('File size must be less than 10MB');
      return;
    }

    if (!ALLOWED_RESUME_FILE_TYPES.includes(file.type)) {
      setError('File type not allowed. Allowed: PDF, DOC, DOCX');
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('tags', tags);
    formData.append('isDefault', isDefault.toString());
    formData.append('file', file);

    const result = await createResumeVersionAction(formData);

    if (result?.error) {
      setError(result.error);
      setIsSubmitting(false);
      return;
    }

    setName('');
    setTags('');
    setIsDefault(false);
    setFile(null);
    setIsSubmitting(false);
    onCreated();
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-line p-6">
      <h3 className="text-lg font-semibold text-ink mb-4">Create New Resume Version</h3>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
            Name *
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Frontend Developer CV"
            className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-ink mb-1">
            Tags (comma separated)
          </label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g., frontend, react, senior"
            className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label htmlFor="file" className="block text-sm font-medium text-ink mb-1">
            Resume File *
          </label>
          <input
            type="file"
            id="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
            disabled={isSubmitting}
          />
          <p className="mt-1 text-xs text-muted">PDF, DOC, or DOCX. Max 10MB.</p>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="isDefault"
            checked={isDefault}
            onChange={(e) => setIsDefault(e.target.checked)}
            className="h-4 w-4 text-action border-line-strong rounded"
            disabled={isSubmitting}
          />
          <label htmlFor="isDefault" className="ml-2 text-sm text-ink">
            Set as default resume
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClassName({ size: 'sm', fullWidth: true })}
        >
          {isSubmitting ? 'Creating...' : 'Create Resume Version'}
        </button>
      </div>
    </form>
  );
}
