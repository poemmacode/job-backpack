'use client';

import { useState, useTransition } from 'react';
import { createRecruiterAction, updateRecruiterAction } from '../actions/recruiters';
import type { Recruiter } from '../types';
import { buttonClassName } from '@/components/Button';

interface RecruiterFormProps {
  recruiter?: Recruiter;
  onSaved?: () => void;
  onCancel?: () => void;
}

export function RecruiterForm({ recruiter, onSaved, onCancel }: RecruiterFormProps) {
  const [name, setName] = useState(recruiter?.name || '');
  const [email, setEmail] = useState(recruiter?.email || '');
  const [phone, setPhone] = useState(recruiter?.phone || '');
  const [company, setCompany] = useState(recruiter?.company || '');
  const [linkedIn, setLinkedIn] = useState(recruiter?.linkedIn || '');
  const [notes, setNotes] = useState(recruiter?.notes || '');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isEditing = !!recruiter;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const data = {
        name,
        email: email || undefined,
        phone: phone || undefined,
        company: company || undefined,
        linkedIn: linkedIn || undefined,
        notes: notes || undefined,
      };

      const result = isEditing
        ? await updateRecruiterAction(recruiter.id, data)
        : await createRecruiterAction(data);

      if (result.error) {
        setError(result.error);
      } else {
        onSaved?.();
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
          Name *
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
          placeholder="John Smith"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
            placeholder="john@company.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink mb-1">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
            placeholder="+1 234 567 890"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-ink mb-1">
          Company
        </label>
        <input
          type="text"
          id="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
          placeholder="TechCorp Inc."
        />
      </div>

      <div>
        <label htmlFor="linkedIn" className="block text-sm font-medium text-ink mb-1">
          LinkedIn URL
        </label>
        <input
          type="url"
          id="linkedIn"
          value={linkedIn}
          onChange={(e) => setLinkedIn(e.target.value)}
          className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
          placeholder="https://linkedin.com/in/johnsmith"
        />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-ink mb-1">
          Notes
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
          placeholder="Additional notes about this recruiter..."
        />
      </div>

      <div className="flex gap-3 justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className={buttonClassName({ variant: 'secondary', size: 'sm' })}
          >
            Cancel
          </button>
        )}
        <button type="submit" disabled={isPending} className={buttonClassName({ size: 'sm' })}>
          {isPending ? 'Saving...' : isEditing ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}
