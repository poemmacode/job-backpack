'use client';

import { useState, useTransition } from 'react';
import { updateNoteAction, deleteNoteAction } from '../actions/notes';
import { NOTE_TYPES, type Note } from '../types';
import { getTimeAgo } from '../utils/getTimeAgo';
import { buttonClassName } from '@/components/Button';

interface NoteCardProps {
  note: Note;
  onNoteUpdated: () => void;
  onNoteDeleted: () => void;
}

export function NoteCard({ note, onNoteUpdated, onNoteDeleted }: NoteCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(note.content);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  const noteType = NOTE_TYPES.find((t) => t.value === note.type);

  function handleUpdate() {
    if (!content.trim()) return;

    startTransition(async () => {
      await updateNoteAction(note.id, content.trim());
      setIsEditing(false);
      onNoteUpdated();
    });
  }

  function handleDelete() {
    startTransition(async () => {
      await deleteNoteAction(note.id);
      setShowDeleteConfirm(false);
      onNoteDeleted();
    });
  }

  return (
    <div className="bg-card border border-line rounded-lg p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                noteType?.color || 'bg-surface text-ink'
              }`}
            >
              {noteType?.label || note.type}
            </span>
            <span className="text-xs text-muted">{getTimeAgo(note.createdAt)}</span>
          </div>

          {isEditing ? (
            <div className="space-y-2">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg focus:border-action resize-none text-ink placeholder:text-muted"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleUpdate}
                  disabled={isPending || !content.trim()}
                  className={buttonClassName({ size: 'sm' })}
                >
                  {isPending ? 'Saving...' : 'Save'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setContent(note.content);
                  }}
                  className={buttonClassName({ variant: 'secondary', size: 'sm' })}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-ink whitespace-pre-wrap">{note.content}</p>
          )}
        </div>

        {!isEditing && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="p-1.5 text-muted hover:text-ink rounded-lg hover:bg-surface"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(true)}
              className="p-1.5 text-muted hover:text-red-600 rounded-lg hover:bg-surface"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-card rounded-xl p-6 max-w-sm mx-4 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Delete Note</h3>
            <p className="mt-2 text-muted">
              Are you sure you want to delete this note? This action cannot be undone.
            </p>
            <div className="mt-4 flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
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
                {isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
