'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { resetPassword } from '../actions/auth';
import { AuthFormWrapper } from './AuthFormWrapper';
import type { AuthState } from '../types';
import { buttonClassName } from '@/components/Button';

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    async (prev: AuthState | null, formData: FormData) => {
      return resetPassword(formData);
    },
    null
  );

  return (
    <AuthFormWrapper
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link"
    >
      <form action={formAction} className="mt-8 space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
            placeholder="you@example.com"
          />
          {state?.error?.email && (
            <p className="mt-1 text-sm text-red-600">{state.error.email[0]}</p>
          )}
        </div>

        {state?.success && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-700">{state.success}</p>
          </div>
        )}

        <button type="submit" disabled={isPending} className={buttonClassName({ fullWidth: true })}>
          {isPending ? 'Sending...' : 'Send reset link'}
        </button>

        <p className="text-center text-sm text-muted">
          Remember your password?{' '}
          <Link
            href="/login"
            className="font-medium text-action underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
}
