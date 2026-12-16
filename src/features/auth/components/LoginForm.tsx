'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { login } from '../actions/auth';
import { AuthFormWrapper } from './AuthFormWrapper';
import type { AuthState } from '../types';
import { buttonClassName } from '@/components/Button';

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    async (prev: AuthState | null, formData: FormData) => {
      return login(formData);
    },
    null
  );

  return (
    <AuthFormWrapper title="Welcome back" subtitle="Sign in to your account">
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
              autoComplete="current-password"
              required
              className="mt-1 block w-full px-4 py-3 border border-line-strong rounded-lg shadow-sm focus:border-action text-ink placeholder:text-muted"
              placeholder="••••••••"
            />
            {state?.error?.password && (
              <p className="mt-1 text-sm text-red-600">{state.error.password[0]}</p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end">
          <Link
            href="/forgot-password"
            className="text-sm text-action underline-offset-4 hover:underline"
          >
            Forgot your password?
          </Link>
        </div>

        <button type="submit" disabled={isPending} className={buttonClassName({ fullWidth: true })}>
          {isPending ? 'Signing in...' : 'Sign in'}
        </button>

        <p className="text-center text-sm text-muted">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="font-medium text-action underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
}
