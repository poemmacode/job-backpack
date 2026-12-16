import type { UserProfile } from '../types';

interface ProfileHeaderProps {
  user: UserProfile;
}

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

function getInitials(name: string | null, email: string) {
  if (name) {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
  return email.charAt(0).toUpperCase();
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="bg-card rounded-xl border border-line p-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-accent-soft rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold text-action">
            {getInitials(user.name, user.email)}
          </span>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-ink">{user.name || 'No name set'}</h2>
          <p className="text-muted">{user.email}</p>
          <p className="text-sm text-muted mt-1">Member since {formatDate(user.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}
