/**
 * Landing in-page navigation (Feature 042).
 *
 * Smooth scrolling and the offset under the fixed nav come from CSS (`html:has(.lp-nav)` in
 * landing.css), so `scrollIntoView` without a `behavior` follows it: smooth on the landing, instant
 * under `prefers-reduced-motion` (globals.css forces `scroll-behavior: auto` there).
 */
export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ block: 'start' });
  if (window.location.hash !== `#${id}`) {
    window.history.pushState(null, '', `#${id}`);
  }
}
