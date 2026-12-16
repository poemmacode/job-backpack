'use client';

import { useState, useTransition } from 'react';
import { createNoteAction } from '../actions/notes';
import { NOTE_TYPES, type NoteType } from '../types';
import { buttonClassName } from '@/components/Button';

interface NoteFormProps {
  applicationId: string;
  onNoteCreated: () => void;
}

export function NoteForm({ applicationId, onNoteCreated }: NoteFormProps) {
  const [content, setContent] = useState('');
  const [type, setType] = useState<NoteType>('general');
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    startTransition(async () => {
      await createNoteAction(applicationId, content.trim(), type);
      setContent('');
      setType('general');
      onNoteCreated();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-ground rounded-lg p-4">
      <div className="flex gap-2 mb-3">
        {NOTE_TYPES.map((noteType) => (
          <button
            key={noteType.value}
            type="button"
            onClick={() => setType(noteType.value)}
            className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              type === noteType.value ? noteType.color : 'bg-surface text-muted hover:bg-line'
            }`}
          >
            {noteType.label}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
          rows={2}
          className="flex-1 px-3 py-2 text-sm border border-line-strong rounded-lg focus:border-action resize-none text-ink placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={isPending || !content.trim()}
          className={buttonClassName({ size: 'sm', className: 'self-end' })}
        >
          {isPending ? 'Adding...' : 'Add'}
        </button>
      </div>
    </form>
  );
}
