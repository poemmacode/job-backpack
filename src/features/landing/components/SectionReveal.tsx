'use client';

import { useEffect } from 'react';
import { startReveal } from '../reveal';

/** Starts the section reveal (Feature 043) on the landing; draws nothing. */
export function SectionReveal() {
  useEffect(() => startReveal(), []);
  return null;
}
