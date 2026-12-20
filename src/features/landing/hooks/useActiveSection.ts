'use client';

import { useEffect, useState } from 'react';

/**
 * The id of the section under the nav (Feature 042): the first of `ids`, in page order, that crosses
 * a band from just below the fixed nav down to 40% of the viewport. `null` when none does (the hero,
 * or a section the menu does not list).
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = key.split(',');
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;

    const nav =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav')) || 0;
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(sectionIds.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: `-${nav + 1}px 0px -60% 0px`, threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
