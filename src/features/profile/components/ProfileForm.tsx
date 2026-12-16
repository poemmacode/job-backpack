'use client';

import { useState, useTransition } from 'react';
import { updateProfileAction } from '../actions/profile';
import type { UserProfile } from '../types';
import { buttonClassName } from '@/components/Button';

interface ProfileFormProps {
  user: UserProfile;
}

export function ProfileForm({ user }: ProfileFormProps) {
  const [name, setName] = useState(user.name || '');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    startTransition(async () => {
      const result = await updateProfileAction({ name });
      if (result.error) {
        setMessage({ type: 'error', text: result.error });
      } else if (result.success) {
        setMessage({ type: 'success', text: result.success });
      }
    });
  }

  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h3 className="text-lg font-semibold text-ink mb-4">Personal Information</h3>

      {message && (
        <div
          className={`p-3 rounded-lg mb-4 text-sm ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-700'
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border border-line-strong rounded-lg focus:border-action"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={user.email}
            disabled
            className="w-full px-3 py-2 border border-line rounded-lg bg-ground text-muted"
          />
          <p className="text-xs text-muted mt-1">Email cannot be changed</p>
        </div>

        <button
          type="submit"
          disabled={isPending || name === (user.name || '')}
          className={buttonClassName({ size: 'sm' })}
        >
          {isPending ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
