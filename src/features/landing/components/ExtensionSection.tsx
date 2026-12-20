import { BrandIcon } from './ui-bits';

/** split-text-left on the surface ground: save a job post from Chrome. */
export function ExtensionSection() {
  return (
    <section className="section lp-sec ground-surface" id="extension" aria-labelledby="extension-h">
      <div className="wrap">
        <div className="lp-grid lp-split">
          <div className="lp-split__text">
            <h2 id="extension-h" data-reveal="">
              Save a job post from Chrome in one click
            </h2>
            <p className="lp-sec__lede" data-reveal="">
              Open a job post, press the Job Backpack button and the role is in your list with its
              title, description, location and link.
            </p>
            <ul className="lp-facts" data-reveal="">
              <li>Works on any job board or careers page</li>
              <li>Chrome only for now</li>
            </ul>
          </div>
          <div className="lp-frame lp-split__frame" data-reveal="">
            <div
              className="lp-frame__stage"
              role="img"
              aria-label="A careers page for a platform engineer role in Chrome, with the Job Backpack extension open over it and the role ready to save"
            >
              {/* the job post the visitor is reading */}
              <div className="ui-panel ui-page" data-ui="">
                <div className="ui-bar">
                  <span>Tavrin careers</span>
                  <small>Engineering</small>
                </div>
                <div className="ui-page__body">
                  <h4>Platform Engineer</h4>
                  <p className="ui-detail__meta">Tavrin · Remote · Full time</p>
                  <p>
                    You will run the build and deploy pipeline for 40 services and own our
                    Kubernetes clusters across two regions.
                  </p>
                  <p>
                    We are looking for someone with four or more years of on-call experience, strong
                    Terraform and Go, and the patience to write runbooks other people can follow at
                    3 a.m.
                  </p>
                  <p>
                    The team is six engineers across Lisbon and Madrid. The role is remote within
                    two hours of CET.
                  </p>
                  <span className="ui-btn ui-page__apply">Apply for this role</span>
                </div>
              </div>
              {/* the extension's popup, as extension/popup draws it: title, description, Save job */}
              <div className="ui-panel ui-popup" data-ui="">
                <div className="ui-bar">
                  <span className="flex items-center gap-2">
                    <BrandIcon name="chrome" size={20} />
                    Job Backpack
                  </span>
                </div>
                <div className="grid gap-3 p-4">
                  <span className="font-medium">Platform Engineer</span>
                  <p className="ui-popup__desc">
                    You will run the build and deploy pipeline for 40 services and own our
                    Kubernetes clusters across two regions.
                  </p>
                  <span className="ui-btn">Save job</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
