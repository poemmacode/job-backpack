'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import * as Sentry from '@sentry/nextjs';
import { buttonClassName } from '@/components/Button';

export default function NotFound() {
  useEffect(() => {
    Sentry.captureMessage('Page not found (404)', 'warning');
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-ground">
      <div className="max-w-md w-full bg-card shadow-lg rounded-lg p-6 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
          <span className="text-3xl font-bold text-yellow-600">404</span>
        </div>
        <h2 className="text-xl font-semibold text-ink mb-2">Page Not Found</h2>
        <p className="text-muted mb-6">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className={buttonClassName({ size: 'sm' })}>
          Go Home
        </Link>
      </div>
    </div>
  );
}
