import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { REVEAL_CLASS, startReveal } from '@/features/landing/reveal';

type Entry = { target: Element; isIntersecting: boolean };
let observerCallback: ((entries: Entry[]) => void) | null = null;
const observed = new Set<Element>();

class MockIntersectionObserver {
  constructor(cb: (entries: Entry[]) => void) {
    observerCallback = cb;
  }
  observe(el: Element) {
    observed.add(el);
  }
  unobserve(el: Element) {
    observed.delete(el);
  }
  disconnect() {
    observed.clear();
  }
  takeRecords() {
    return [];
  }
}

function setMedia(reduced: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((q: string) => ({ matches: reduced && q.includes('reduce'), media: q }))
  );
}

/** Three revealable blocks; `onScreen` ones report a box inside the viewport. */
function mount(onScreen: number[] = []) {
  document.body.innerHTML = `
    <section><h2 data-reveal="">A</h2><p data-reveal="">B</p><div data-reveal="">C</div></section>`;
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  els.forEach((el, i) => {
    const top = onScreen.includes(i) ? 100 : 5000;
    el.getBoundingClientRect = () =>
      ({ top, bottom: top + 100, width: 300, height: 100, left: 0, right: 300 }) as DOMRect;
  });
  return els;
}

describe('startReveal', () => {
  const html = document.documentElement;

  beforeEach(() => {
    observerCallback = null;
    observed.clear();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    setMedia(false);
    delete html.dataset.motion;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    html.classList.remove(REVEAL_CLASS);
    document.body.innerHTML = '';
  });

  it('shows what is on screen at mount without hiding it, and observes the rest', () => {
    const [a, b, c] = mount([0]);
    const stop = startReveal();

    expect(html.classList.contains(REVEAL_CLASS)).toBe(true);
    expect(a.classList.contains('is-shown')).toBe(true);
    expect(observed.has(a)).toBe(false);
    expect(observed.has(b) && observed.has(c)).toBe(true);
    stop();
  });

  it('reveals entering blocks once, in page order, 80ms apart', () => {
    const [a, b, c] = mount();
    const stop = startReveal();

    observerCallback?.([
      { target: c, isIntersecting: true },
      { target: a, isIntersecting: true },
      { target: b, isIntersecting: false },
    ]);

    expect(a.classList.contains('is-revealed')).toBe(true);
    expect(a.style.getPropertyValue('--reveal-delay')).toBe('0ms');
    expect(c.style.getPropertyValue('--reveal-delay')).toBe('80ms');
    expect(b.classList.contains('is-revealed')).toBe(false);
    expect(observed.has(a) || observed.has(c)).toBe(false);
    expect(observed.has(b)).toBe(true);
    stop();
  });

  it('removes the hiding class on cleanup', () => {
    mount();
    const stop = startReveal();
    stop();
    expect(html.classList.contains(REVEAL_CLASS)).toBe(false);
    expect(observed.size).toBe(0);
  });

  it('hides nothing under prefers-reduced-motion', () => {
    setMedia(true);
    mount();
    startReveal();
    expect(html.classList.contains(REVEAL_CLASS)).toBe(false);
  });

  it('hides nothing with data-motion="off"', () => {
    html.dataset.motion = 'off';
    mount();
    startReveal();
    expect(html.classList.contains(REVEAL_CLASS)).toBe(false);
  });

  it('hides nothing without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    mount();
    startReveal();
    expect(html.classList.contains(REVEAL_CLASS)).toBe(false);
  });

  it('hides nothing in a headless shot unless data-motion="live"', () => {
    const ua = vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('HeadlessChrome/140');
    mount();
    startReveal()();
    expect(html.classList.contains(REVEAL_CLASS)).toBe(false);

    html.dataset.motion = 'live';
    const stop = startReveal();
    expect(html.classList.contains(REVEAL_CLASS)).toBe(true);
    stop();
    ua.mockRestore();
  });
});
