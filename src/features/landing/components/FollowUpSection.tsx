import { BrandIcon } from './ui-bits';

/** Three cards of equal weight, each with its own small piece of the product. */
export function FollowUpSection() {
  return (
    <section className="section lp-sec lp-sec--cards" id="follow-up" aria-labelledby="follow-up-h">
      <div className="wrap">
        <div className="lp-grid lp-head">
          <h2 id="follow-up-h" data-reveal="">
            Follow-ups on every application. <span className="muted">Nothing waits unseen.</span>
          </h2>
          <p className="lp-sec__lede" data-reveal="">
            The dashboard lists what needs a nudge, who you talked to and what was said.
          </p>
        </div>
        <div className="lp-grid lp-cards">
          <article className="lp-card" data-reveal="">
            <h3>Flags applications after 14 days</h3>
            <p>Roles still at Interested or Applied two weeks on show up first.</p>
            <div className="lp-frame">
              <div className="lp-frame__stage lp-frame__stage--centre">
                <div
                  className="ui-panel"
                  data-ui=""
                  role="img"
                  aria-label="Five applications with no reply in 14 days or more"
                >
                  <div className="ui-bar">
                    <span>No reply in 14 days</span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">Data Engineer</span>
                    <span className="ui-row__sub">16 days</span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">ML Engineer</span>
                    <span className="ui-row__sub">19 days</span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">Data Scientist</span>
                    <span className="ui-row__sub">23 days</span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">Product Manager</span>
                    <span className="ui-row__sub">26 days</span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">Site Reliability Engineer</span>
                    <span className="ui-row__sub">31 days</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="lp-card" data-reveal="">
            <h3>Recruiters linked to each application</h3>
            <p>Email, LinkedIn profile and company, linked to every application.</p>
            <div className="lp-frame">
              <div className="lp-frame__stage lp-frame__stage--centre">
                <div
                  className="ui-panel"
                  data-ui=""
                  role="img"
                  aria-label="A recruiter card with a LinkedIn profile, linked to two applications, with a note"
                >
                  <div className="ui-bar">
                    <span className="flex items-center gap-2">
                      <BrandIcon name="linkedin" size={20} />
                      Tech recruiter, Corvane
                    </span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">Senior Backend Engineer</span>
                    <span className="ui-row__sub">Recruiter</span>
                  </div>
                  <div className="ui-row">
                    <span className="ui-row__who">Platform Engineer</span>
                    <span className="ui-row__sub">Referral</span>
                  </div>
                  <div className="grid gap-2 p-4">
                    <span className="ui-label" style={{ margin: 0 }}>
                      Note
                    </span>
                    <div className="ui-note">
                      Prefers a call on Tuesdays. Mentioned a second platform role in January.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="lp-card" data-reveal="">
            <h3>Interview notes on each application</h3>
            <p>Interview, follow-up and feedback notes stay on the application.</p>
            <div className="lp-frame">
              <div className="lp-frame__stage lp-frame__stage--centre">
                <div
                  className="ui-panel"
                  data-ui=""
                  role="img"
                  aria-label="An interview note, a follow-up note and a feedback note on one application"
                >
                  <div className="ui-bar">
                    <span>Notes</span>
                    <small>Senior Backend Engineer</small>
                  </div>
                  <div className="grid gap-2 p-4">
                    <span className="ui-tag w-fit">Interview</span>
                    <div className="ui-note">Two system design questions, both on queues.</div>
                    <span className="ui-tag mt-1 w-fit">Follow-up</span>
                    <div className="ui-note">Send the take-home by Friday.</div>
                    <span className="ui-tag mt-1 w-fit">Feedback</span>
                    <div className="ui-note">
                      Strong on systems. Asked for more depth on testing.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
