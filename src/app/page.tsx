import type { Metadata } from 'next';
import Script from 'next/script';
import {
  LandingNav,
  Hero,
  TrackerSection,
  ResumesSection,
  FollowUpSection,
  AnalyticsSection,
  ExtensionSection,
  QuestionsSection,
  ClosingFooter,
  getMainAction,
  SectionReveal,
} from '@/features/landing';
import { getUser } from '@/features/auth/hooks/useAuth';
import '@/features/landing/landing.css';

// taste-skill page metas (Feature 041): the page type and the site kind the checks read.
export const metadata: Metadata = {
  other: {
    'page-type': 'software',
    'site-kind': 'software',
  },
};

export default async function Home() {
  const user = await getUser();
  const signedIn = Boolean(user);
  const action = getMainAction(signedIn);

  return (
    <>
      <LandingNav action={action} signedIn={signedIn} />
      <main id="top">
        <Hero action={action} />
        <TrackerSection />
        <ResumesSection />
        <FollowUpSection />
        <AnalyticsSection />
        <ExtensionSection />
        <QuestionsSection />
      </main>
      <ClosingFooter action={action} signedIn={signedIn} />
      {/* Feature 043: each section's content enters once as it scrolls into view */}
      <SectionReveal />
      {/* the dealt moment's loader (public/assets/moments): mounts every [data-moment] on the page */}
      <Script type="module" src="/assets/moments/moments.js" strategy="afterInteractive" />
    </>
  );
}
