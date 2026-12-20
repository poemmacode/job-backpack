import Link from 'next/link';
import BackpackIcon from '@/components/BackpackIcon';
import { buttonClassName } from '@/components/Button';
import { LANDING_SECTIONS, type MainAction } from '../main-action';

/** footer.closing: row 1 the close (close-type), row 2 the dark footer (footer-dark). */
export function ClosingFooter({ action, signedIn }: { action: MainAction; signedIn: boolean }) {
  return (
    <footer
      className="closing footer--dark lp-closing ground-inverse"
      id="contact"
      aria-labelledby="closing-h"
    >
      <div className="wrap">
        <div>
          <h2 id="closing-h" data-reveal="">
            Move your job search out of the spreadsheet
          </h2>
          <p className="lp-closing__note" data-reveal="">
            Roles, resume versions, recruiters and notes in one account.
          </p>
          <Link
            className={buttonClassName({ arrow: true, className: 'btn--xl' })}
            href={action.href}
            data-reveal=""
          >
            {action.label}
          </Link>
        </div>
        <div className="lp-grid lp-footer">
          <div className="lp-footer__brand">
            <a className="lp-footer__name text-inv-ink no-underline" href="#top">
              <BackpackIcon aria-hidden="true" />
              Job Backpack
            </a>
          </div>
          <div className="lp-footer__col">
            <h3>Product</h3>
            <ul>
              {LANDING_SECTIONS.slice(0, 4).map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lp-footer__col">
            <h3>Account</h3>
            <ul>
              {signedIn ? (
                <li>
                  <Link href="/dashboard">Dashboard</Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link href="/login">Sign in</Link>
                  </li>
                  <li>
                    <Link href="/forgot-password">Reset password</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
          <div className="lp-footer__col">
            <h3>Help</h3>
            <ul>
              <li>
                <a href="#questions">Questions</a>
              </li>
            </ul>
          </div>
          <p className="lp-footer__legal">
            <span>© {new Date().getFullYear()} Job Backpack</span>
            <span>Product names and logos are trademarks of their owners.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
