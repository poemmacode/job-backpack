'use client';

import Link from 'next/link';
import { useEffect, useState, type MouseEvent } from 'react';
import BackpackIcon from '@/components/BackpackIcon';
import { buttonClassName } from '@/components/Button';
import { IconClose, IconMenu } from '@/components/icons';
import { useActiveSection } from '../hooks/useActiveSection';
import { LANDING_SECTIONS, type MainAction } from '../main-action';
import { scrollToSection } from '../scroll';

const SECTION_IDS = LANDING_SECTIONS.map((s) => s.id);

interface LandingNavProps {
  action: MainAction;
  signedIn: boolean;
}

/** nav-centre: the logo on the left line, five words in the middle, the main action on the right line. */
export function LandingNav({ action, signedIn }: LandingNavProps) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  // The sheet unmounts on the click that closes it, and a detached link cannot navigate, so its
  // section links scroll once the sheet is gone (Feature 042).
  const goFromSheet = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToSection(id));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="nav lp-nav">
        <div className="wrap">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="lp-logo" href="#top" aria-label="Job Backpack, back to the top">
            <BackpackIcon aria-hidden="true" />
            Job Backpack
          </a>
          <ul className="lp-nav__links">
            {LANDING_SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="lp-nav__actions">
            {!signedIn && (
              <Link className="lp-nav__word" href="/login">
                Sign in
              </Link>
            )}
            <Link className={buttonClassName({ arrow: true })} href={action.href}>
              {action.label}
            </Link>
            <button
              type="button"
              className="nav__toggle lp-nav__toggle"
              aria-expanded={open}
              aria-controls="lp-sheet"
              aria-label={open ? 'Close the menu' : 'Open the menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="lp-sheet" className="lp-sheet" onClick={() => setOpen(false)}>
          {LANDING_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              onClick={(e) => goFromSheet(e, s.id)}
            >
              {s.label}
            </a>
          ))}
          {!signedIn && <Link href="/login">Sign in</Link>}
          <Link className={buttonClassName({ arrow: true })} href={action.href}>
            {action.label}
          </Link>
        </div>
      )}
    </>
  );
}
