/**
 * The landing page's one main action (Feature 041). It reads the same, word for word, in the nav,
 * the hero and the close. A signed-in visitor gets the way back to the dashboard instead.
 */
export interface MainAction {
  label: string;
  href: string;
}

export function getMainAction(signedIn: boolean): MainAction {
  return signedIn
    ? { label: 'Open your dashboard', href: '/dashboard' }
    : { label: 'Create your account', href: '/signup' };
}

/** The five nav words, each with its section's id on the page. */
export const LANDING_SECTIONS = [
  { id: 'tracker', label: 'Tracker' },
  { id: 'resumes', label: 'Resumes' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'extension', label: 'Extension' },
  { id: 'questions', label: 'Questions' },
] as const;
