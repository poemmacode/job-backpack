/**
 * Landing section reveal (Feature 043).
 *
 * Every `[data-reveal]` element enters once, when it scrolls into view: it rises 16px and fades in,
 * and elements that enter together follow each other 80ms apart. landing.css draws the states; this
 * file only decides when. Feature 043 lifts, on the landing only, the Feature 041 motion rule
 * "nothing moves because the page scrolled" (public/assets/motion/motion.css stays unchanged).
 *
 * The hidden state exists only while `html.lp-reveal` is set, and that class is added only here, so
 * with no script, reduced motion, `data-motion="off"` or a headless shot nothing is ever hidden.
 */

export const REVEAL_CLASS = 'lp-reveal';
export const REVEAL_STEP_MS = 80;
export const REVEAL_MAX_DELAY_MS = 480;

function shouldSkip(win: Window): boolean {
  const html = win.document.documentElement;
  if (typeof IntersectionObserver === 'undefined') return true;
  if (win.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
  if (html.dataset.motion === 'off') return true;
  // as motion.js does: a headless screenshot sees the finished page unless data-motion="live"
  if (/HeadlessChrome/.test(win.navigator.userAgent) && html.dataset.motion !== 'live') return true;
  return false;
}

function inView(el: Element, win: Window): boolean {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < win.innerHeight && (r.width > 0 || r.height > 0);
}

/** Starts the reveal for `root`; returns the cleanup (disconnects and shows everything again). */
export function startReveal(root: Document = document): () => void {
  const win = root.defaultView;
  if (!win || shouldSkip(win)) return () => {};

  const html = root.documentElement;
  const pending = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
    (el) => !el.classList.contains('is-revealed') && !el.classList.contains('is-shown')
  );

  // what is on screen already is shown as it is, before anything gets hidden: no flash on load
  const later: HTMLElement[] = [];
  for (const el of pending) {
    if (inView(el, win)) el.classList.add('is-shown');
    else later.push(el);
  }
  html.classList.add(REVEAL_CLASS);

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      entering.forEach((el, i) => {
        const delay = Math.min(i * REVEAL_STEP_MS, REVEAL_MAX_DELAY_MS);
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('is-revealed');
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 }
  );
  later.forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    html.classList.remove(REVEAL_CLASS);
  };
}
