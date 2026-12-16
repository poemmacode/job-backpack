'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { createJobAction, updateJobAction } from '../actions/jobs';
import { buttonClassName } from '@/components/Button';

interface JobFormProps {
  jobId?: string;
  initialData?: {
    title?: string;
    company?: string;
    location?: string | null;
    url?: string | null;
    salary?: string | null;
    notes?: string | null;
    englishRequired?: boolean;
    englishLevel?: string | null;
    employmentType?: string | null;
  };
  submitLabel: string;
}

export function JobForm({ jobId, initialData, submitLabel }: JobFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isPending, setIsPending] = useState(false);
  const [englishRequired, setEnglishRequired] = useState(initialData?.englishRequired || false);

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    const result = jobId ? await updateJobAction(jobId, formData) : await createJobAction(formData);
    if (result?.error) {
      setErrors(result.error);
      setIsPending(false);
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-ink">
          Job Title *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={initialData?.title}
          className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
          placeholder="Software Engineer"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title[0]}</p>}
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-ink">
          Company *
        </label>
        <input
          id="company"
          name="company"
          type="text"
          required
          defaultValue={initialData?.company}
          className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
          placeholder="Google"
        />
        {errors.company && <p className="mt-1 text-sm text-red-600">{errors.company[0]}</p>}
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-ink">
          Location
        </label>
        <input
          id="location"
          name="location"
          type="text"
          defaultValue={initialData?.location ?? ''}
          className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
          placeholder="San Francisco, CA or Remote"
        />
      </div>

      <div>
        <label htmlFor="url" className="block text-sm font-medium text-ink">
          Job URL
        </label>
        <input
          id="url"
          name="url"
          type="url"
          defaultValue={initialData?.url ?? ''}
          className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
          placeholder="https://..."
        />
        {errors.url && <p className="mt-1 text-sm text-red-600">{errors.url[0]}</p>}
      </div>

      <div>
        <label htmlFor="salary" className="block text-sm font-medium text-ink">
          Salary
        </label>
        <input
          id="salary"
          name="salary"
          type="text"
          defaultValue={initialData?.salary ?? ''}
          className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
          placeholder="$100,000 - $150,000"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label htmlFor="employmentType" className="block text-sm font-medium text-ink">
            Employment Type
          </label>
          <select
            id="employmentType"
            name="employmentType"
            defaultValue={initialData?.employmentType ?? ''}
            className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink"
          >
            <option value="">Select type</option>
            <option value="fulltime">Full Time</option>
            <option value="contractor">Contractor</option>
          </select>
        </div>

        <div className="flex-1">
          <div className="flex items-center h-full pt-6">
            <input
              type="checkbox"
              id="englishRequired"
              name="englishRequired"
              checked={englishRequired}
              onChange={(e) => setEnglishRequired(e.target.checked)}
              className="h-4 w-4 accent-action border-line-strong rounded"
            />
            <label htmlFor="englishRequired" className="ml-2 text-sm text-ink">
              English Required
            </label>
          </div>
        </div>
      </div>

      {englishRequired && (
        <div>
          <label htmlFor="englishLevel" className="block text-sm font-medium text-ink">
            English Level
          </label>
          <input
            id="englishLevel"
            name="englishLevel"
            type="text"
            defaultValue={initialData?.englishLevel ?? ''}
            className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
            placeholder="e.g. B2, C1, Fluent, Native"
          />
        </div>
      )}

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-ink">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          defaultValue={initialData?.notes ?? ''}
          className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
          placeholder="Any additional notes..."
        />
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isPending}
          className={buttonClassName({ className: 'flex-1' })}
        >
          {isPending ? 'Saving...' : submitLabel}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className={buttonClassName({ variant: 'secondary' })}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
