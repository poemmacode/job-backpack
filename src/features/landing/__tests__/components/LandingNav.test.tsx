import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { LandingNav } from '@/features/landing/components/LandingNav';
import { LANDING_SECTIONS } from '@/features/landing/main-action';

const action = { href: '/signup', label: 'Get started' };

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;
let observerCallback: Callback | null = null;

class MockIntersectionObserver {
  constructor(cb: Callback) {
    observerCallback = cb;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

function renderWithSections() {
  for (const s of LANDING_SECTIONS) {
    const el = document.createElement('section');
    el.id = s.id;
    el.scrollIntoView = vi.fn();
    document.body.appendChild(el);
  }
  return render(<LandingNav action={action} signedIn={false} />);
}

function navLinks() {
  return within(screen.getByRole('list')).getAllByRole('link');
}

describe('LandingNav', () => {
  beforeEach(() => {
    observerCallback = null;
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('links every menu word to its section', () => {
    renderWithSections();
    expect(navLinks().map((a) => a.getAttribute('href'))).toEqual(
      LANDING_SECTIONS.map((s) => `#${s.id}`)
    );
  });

  it('marks the section under the nav as the current location', () => {
    renderWithSections();
    expect(navLinks().some((a) => a.hasAttribute('aria-current'))).toBe(false);

    act(() => {
      observerCallback?.([{ target: document.getElementById('analytics')!, isIntersecting: true }]);
    });
    const current = navLinks().filter((a) => a.getAttribute('aria-current') === 'location');
    expect(current.map((a) => a.textContent)).toEqual(['Analytics']);

    act(() => {
      observerCallback?.([
        { target: document.getElementById('analytics')!, isIntersecting: false },
      ]);
    });
    expect(navLinks().some((a) => a.hasAttribute('aria-current'))).toBe(false);
  });

  it('closes the mobile sheet, then scrolls to the section and updates the hash', () => {
    renderWithSections();
    fireEvent.click(screen.getByRole('button', { name: 'Open the menu' }));

    const sheet = document.getElementById('lp-sheet')!;
    fireEvent.click(within(sheet).getByRole('link', { name: 'Resumes' }));

    expect(document.getElementById('lp-sheet')).toBeNull();
    expect(document.getElementById('resumes')!.scrollIntoView).toHaveBeenCalledWith({
      block: 'start',
    });
    expect(window.location.hash).toBe('#resumes');
  });
});
