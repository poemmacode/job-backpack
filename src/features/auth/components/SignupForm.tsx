'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { signup } from '../actions/auth';
import { AuthFormWrapper } from './AuthFormWrapper';
import type { AuthState } from '../types';
import { buttonClassName } from '@/components/Button';

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    async (prev: AuthState | null, formData: FormData) => {
      return signup(formData);
    },
    null
  );

  return (
    <AuthFormWrapper title="Create an account" subtitle="Start tracking your job applications">
      <form action={formAction} className="mt-8 space-y-6">
        <div className="space-y-4">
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
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
              placeholder="••••••••"
            />
            {state?.error?.password && (
              <p className="mt-1 text-sm text-red-600">{state.error.password[0]}</p>
            )}
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-ink">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
              placeholder="••••••••"
            />
            {state?.error?.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">{state.error.confirmPassword[0]}</p>
            )}
          </div>
        </div>

        {state?.success && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-700">{state.success}</p>
          </div>
        )}

        <button type="submit" disabled={isPending} className={buttonClassName({ fullWidth: true })}>
          {isPending ? 'Creating account...' : 'Create account'}
        </button>

        <p className="text-center text-sm text-muted">
          Already have an account?{' '}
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
