interface JobInfoProps {
  location?: string | null;
  salary?: string | null;
  url?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export function JobInfo({ location, salary, url, createdAt, updatedAt }: JobInfoProps) {
  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <h2 className="text-lg font-semibold text-ink mb-4">Details</h2>

      <dl className="space-y-4">
        {location && (
          <div>
            <dt className="text-sm font-medium text-muted">Location</dt>
            <dd className="mt-1 text-ink">{location}</dd>
          </div>
        )}

        {salary && (
          <div>
            <dt className="text-sm font-medium text-muted">Salary</dt>
            <dd className="mt-1 text-green-600 font-medium">{salary}</dd>
          </div>
        )}

        {url && (
          <div>
            <dt className="text-sm font-medium text-muted">Job URL</dt>
            <dd className="mt-1">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-action hover:underline break-all"
              >
                {url}
              </a>
            </dd>
          </div>
        )}

        <div className="pt-4 border-t border-line">
          <dt className="text-sm font-medium text-muted">Created</dt>
          <dd className="mt-1 text-muted">
            {new Date(createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </dd>
        </div>

        <div>
          <dt className="text-sm font-medium text-muted">Last Updated</dt>
          <dd className="mt-1 text-muted">
            {new Date(updatedAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </dd>
        </div>
      </dl>
    </div>
  );
}
