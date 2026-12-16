'use client';
import { buttonClassName } from '@/components/Button';

interface DeleteProfileDialogProps {
  profileName: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading: boolean;
}

export function DeleteProfileDialog({
  profileName,
  onConfirm,
  onCancel,
  isLoading,
}: DeleteProfileDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl w-full max-w-sm p-6">
        <h2 className="text-lg font-semibold text-ink mb-2">Delete Profile</h2>
        <p className="text-muted mb-6">
          Are you sure you want to delete &quot;{profileName}&quot;? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className={buttonClassName({ variant: 'secondary', size: 'sm', className: 'flex-1' })}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={buttonClassName({ variant: 'danger', size: 'sm', className: 'flex-1' })}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
