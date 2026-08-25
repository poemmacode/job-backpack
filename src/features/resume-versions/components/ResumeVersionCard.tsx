'use client';

import { useState } from 'react';
import type { ResumeVersion } from '../types/resume-versions';
import { formatResumeFileSize, RESUME_FILE_TYPE_LABELS } from '../types/resume-versions';
import {
  setDefaultResumeVersionAction,
  deleteResumeVersionAction,
  cloneResumeVersionAction,
} from '../actions/resume-versions';

interface ResumeVersionCardProps {
  resumeVersion: ResumeVersion;
  onRefresh: () => void;
}

export function ResumeVersionCard({ resumeVersion, onRefresh }: ResumeVersionCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCloning, setIsCloning] = useState(false);
  const [isSettingDefault, setIsSettingDefault] = useState(false);

  async function handleSetDefault() {
    setIsSettingDefault(true);
    await setDefaultResumeVersionAction(resumeVersion.id);
    onRefresh();
    setIsSettingDefault(false);
  }

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this resume version?')) {
      return;
    }
    setIsDeleting(true);
    await deleteResumeVersionAction(resumeVersion.id);
    onRefresh();
    setIsDeleting(false);
  }

  async function handleClone() {
    const newName = prompt('Enter a name for the clone:');
    if (!newName || newName.trim().length === 0) {
      return;
    }
    setIsCloning(true);
    await cloneResumeVersionAction(resumeVersion.id, newName.trim());
    onRefresh();
    setIsCloning(false);
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-gray-900">{resumeVersion.name}</h3>
            {resumeVersion.isDefault && (
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                Default
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {RESUME_FILE_TYPE_LABELS[resumeVersion.type] || resumeVersion.type} •{' '}
            {formatResumeFileSize(resumeVersion.size)}
          </p>
          {resumeVersion.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {resumeVersion.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <a
          href={resumeVersion.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-green-600 hover:text-green-800 px-3 py-1.5"
        >
          View
        </a>
        {!resumeVersion.isDefault && (
          <button
            onClick={handleSetDefault}
            disabled={isSettingDefault}
            className="text-sm text-blue-600 hover:text-blue-800 px-3 py-1.5"
          >
            {isSettingDefault ? 'Setting...' : 'Set as Default'}
          </button>
        )}
        <button
          onClick={handleClone}
          disabled={isCloning}
          className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1.5"
        >
          {isCloning ? 'Cloning...' : 'Clone'}
        </button>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-sm text-red-600 hover:text-red-800 px-3 py-1.5"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>

      <p className="mt-3 text-xs text-gray-500">
        Created {new Date(resumeVersion.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}
