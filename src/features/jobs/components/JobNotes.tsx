interface JobNotesProps {
  notes?: string | null;
}

export function JobNotes({ notes }: JobNotesProps) {
  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h2 className="text-lg font-semibold text-ink mb-4">Notes</h2>

      {notes ? (
        <p className="text-ink whitespace-pre-wrap">{notes}</p>
      ) : (
        <p className="text-muted italic">No notes yet</p>
      )}
    </div>
  );
}
