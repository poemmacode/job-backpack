import { SAMPLE_FUNNEL, STATUS_LABEL } from '../sample-data';

/*
  Analytics, on the surface ground: the dealt moment "line-carries-colour" (taste-skill
  moments.md) runs here. A line climbs through the section as it rises into view and each block
  appears whole once the line has passed it. public/assets/moments mounts it from data-moment.
*/
export function AnalyticsSection() {
  const top = SAMPLE_FUNNEL[0].count;
  /* applications sent per week over the last eight weeks (sample data) */
  const WEEKLY = [2, 3, 1, 4, 3, 5, 2, 4];
  return (
    <section
      className="section lp-sec ground-surface"
      id="analytics"
      aria-labelledby="analytics-h"
      data-moment="line-carries-colour"
      data-moment-opts='{"from": "base"}'
    >
      <div className="wrap">
        <div className="lp-grid lp-head">
          <h2 id="analytics-h">See which stage your applications stall at</h2>
          <p className="lp-sec__lede">
            Analytics counts how many roles reached each stage, the days spent in each one, the
            applications you send per week and the skills that show up most in the roles you apply
            to.
          </p>
        </div>
        <div className="lp-fill">
          <div
            className="ui ui-app ui-app--fit"
            role="img"
            aria-label="The Job Backpack analytics view: a conversion funnel from applied to interview to offer, the average days per stage, applications per week, the most frequent skills and the companies applied to most"
          >
            <div className="ui-app__pane">
              <div data-ui="">
                <div className="ui-bar">
                  <span>Conversion funnel</span>
                  <small>3 months</small>
                </div>
                <div className="ui-bars">
                  {SAMPLE_FUNNEL.map((f) => (
                    <div key={f.status} className="ui-bars__row">
                      <span>{STATUS_LABEL[f.status]}</span>
                      <span className="ui-bars__track">
                        <span
                          className="ui-bars__fill"
                          style={{ width: `${(f.count / top) * 100}%` }}
                        />
                      </span>
                      <b>{f.count}</b>
                    </div>
                  ))}
                </div>
                <dl className="ui-stats">
                  <div>
                    <dt>Interview rate</dt>
                    <dd>29%</dd>
                  </div>
                  <div>
                    <dt>Applications</dt>
                    <dd>24</dd>
                  </div>
                  <div>
                    <dt>No reply in 14 days</dt>
                    <dd>3</dd>
                  </div>
                </dl>
                <div className="ui-bar" style={{ borderTop: '1px solid var(--line)' }}>
                  <span>Applications over time</span>
                  <small>by week</small>
                </div>
                <svg className="block w-full px-5 pt-5" viewBox="0 0 320 112" aria-hidden="true">
                  {WEEKLY.map((n, i) => (
                    <rect
                      key={i}
                      x={i * 40 + 6}
                      y={112 - (n / 5) * 104}
                      width={28}
                      height={(n / 5) * 104}
                      rx={4}
                      fill="var(--action)"
                      fillOpacity={0.35 + (n / 5) * 0.65}
                    />
                  ))}
                </svg>
              </div>
            </div>
            <div className="ui-app__pane">
              <div data-ui="">
                <div className="ui-bar">
                  <span>Average days per stage</span>
                </div>
                <div className="ui-bars">
                  {[
                    { label: 'Interested', days: 4 },
                    { label: 'Applied', days: 11 },
                    { label: 'Interview', days: 16 },
                  ].map((s) => (
                    <div key={s.label} className="ui-bars__row">
                      <span>{s.label}</span>
                      <span className="ui-bars__track">
                        <span
                          className="ui-bars__fill"
                          style={{ width: `${(s.days / 16) * 100}%`, opacity: 0.55 }}
                        />
                      </span>
                      <b>{s.days}d</b>
                    </div>
                  ))}
                </div>
                <div className="ui-bar" style={{ borderTop: '1px solid var(--line)' }}>
                  <span>Top skills</span>
                </div>
                <div className="flex flex-wrap gap-2 p-5">
                  {['Python', 'Go', 'Kubernetes', 'Postgres', 'AWS'].map((s) => (
                    <span key={s} className="ui-tag">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="ui-bar" style={{ borderTop: '1px solid var(--line)' }}>
                  <span>Top companies</span>
                </div>
                {[
                  { name: 'Corvane', n: 3 },
                  { name: 'Brasswick', n: 2 },
                  { name: 'Tavrin', n: 2 },
                ].map((c) => (
                  <div key={c.name} className="ui-row">
                    <span className="ui-row__who">{c.name}</span>
                    <span className="ui-row__sub">{c.n} applications</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
