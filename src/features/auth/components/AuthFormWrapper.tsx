import Link from 'next/link';
import { ReactNode } from 'react';
import BackpackIcon from '@/components/BackpackIcon';

interface AuthFormWrapperProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

/** Sign in, sign up and reset (Feature 041): the mark back to the landing, one white card on the ground. */
export function AuthFormWrapper({ title, subtitle, children }: AuthFormWrapperProps) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-ground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-lg font-medium tracking-tight text-ink no-underline"
        >
          <span className="h-7 w-7 flex-none">
            <BackpackIcon aria-hidden="true" />
          </span>
          Job Backpack
        </Link>
        <div className="mt-6 rounded-2xl border border-line bg-card p-6 sm:p-8">
          <h1 className="text-3xl font-medium tracking-tight text-ink">{title}</h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
          {children}
        </div>
      </div>
    </main>
  );
}
