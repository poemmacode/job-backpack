'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteApplicationAction } from '@/features/applications/actions/applications';
import { buttonClassName } from '@/components/Button';

interface DeleteApplicationButtonProps {
  applicationId: string;
}

export function DeleteApplicationButton({ applicationId }: DeleteApplicationButtonProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleDelete() {
    startTransition(async () => {
      await deleteApplicationAction(applicationId);
      router.push('/dashboard/applications');
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowConfirm(true)}
        className="px-4 py-2 text-sm font-medium text-red-600 bg-card border border-red-300 rounded-lg hover:bg-red-50"
      >
        Remove
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-card rounded-xl p-6 max-w-sm mx-4 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Remove Application</h3>
            <p className="mt-2 text-muted">
              Are you sure you want to remove this application? This action cannot be undone.
            </p>
            <div className="mt-4 flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className={buttonClassName({ variant: 'secondary', size: 'sm' })}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isPending}
                className={buttonClassName({ variant: 'danger', size: 'sm' })}
              >
                {isPending ? 'Removing...' : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
