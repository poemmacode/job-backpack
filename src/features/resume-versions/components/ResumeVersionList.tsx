'use client';

import { useState } from 'react';
import type { ResumeVersion } from '../types/resume-versions';
import { ResumeVersionCard } from './ResumeVersionCard';
import { ResumeVersionForm } from './ResumeVersionForm';

interface ResumeVersionListProps {
  initialResumeVersions: ResumeVersion[];
}

export function ResumeVersionList({ initialResumeVersions }: ResumeVersionListProps) {
  const [resumeVersions] = useState<ResumeVersion[]>(initialResumeVersions);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [showForm, setShowForm] = useState(false);

  const allTags = Array.from(new Set(resumeVersions.flatMap((rv) => rv.tags)));

  const filteredResumeVersions = resumeVersions.filter((rv) => {
    const matchesSearch = rv.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? rv.tags.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  function handleRefresh() {
    window.location.reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Resume Versions</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showForm ? 'Cancel' : 'New Resume Version'}
        </button>
      </div>

      {showForm && (
        <ResumeVersionForm
          onCreated={() => {
            setShowForm(false);
            handleRefresh();
          }}
        />
      )}

      <div className="flex gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search resume versions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <select
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">All tags</option>
          {allTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {filteredResumeVersions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No resume versions found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResumeVersions.map((resumeVersion) => (
            <ResumeVersionCard
              key={resumeVersion.id}
              resumeVersion={resumeVersion}
              onRefresh={handleRefresh}
            />
          ))}
        </div>
      )}
    </div>
  );
}
