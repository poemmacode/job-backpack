import Link from 'next/link';
import { buttonClassName } from '@/components/Button';
import { HeroCollage } from './HeroCollage';
import type { MainAction } from '../main-action';

/** The triptych hero: the headline on span-3, the collage on span-6, one large button on span-3. */
export function Hero({ action }: { action: MainAction }) {
  return (
    <section className="hero hero--triptych lp-hero" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text lp-grid lp-hero__grid">
          <div className="lp-hero__text">
            <h1 id="hero-h">Job tracker for tech professionals</h1>
            <p className="hero__lead lp-hero__lead">
              Every role you apply to, the resume you sent and the recruiter you spoke with, in 5
              stages from interested to offer.
            </p>
          </div>
          <HeroCollage />
          <div className="lp-hero__cta">
            <Link className={buttonClassName({ arrow: true })} href={action.href}>
              {action.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
