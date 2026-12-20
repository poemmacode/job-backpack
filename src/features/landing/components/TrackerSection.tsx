import { StatusChip, FileIcon } from './ui-bits';
import { SAMPLE_APPLICATIONS, SAMPLE_HISTORY, STATUS_LABEL } from '../sample-data';

/** app-frame: the application list beside the open application, in one app window. */
export function TrackerSection() {
  const open = SAMPLE_APPLICATIONS[0];
  return (
    <section className="section lp-sec" id="tracker" aria-labelledby="tracker-h">
      <div className="wrap">
        <div className="lp-grid lp-head">
          <h2 id="tracker-h" data-reveal="">
            Every application and its history in one list
          </h2>
          <p className="lp-sec__lede" data-reveal="">
            Pick a role on the left. Job Backpack shows its stage, the date of each change, the
            resume you sent and your notes from every interview.
          </p>
        </div>
        <div className="lp-fill" data-reveal="">
          <div
            className="ui ui-app"
            role="img"
            aria-label="The Job Backpack application list next to an open application for a senior backend engineer role in the interview stage, with its status history, the resume that was sent and interview notes"
          >
            <div className="ui-app__pane ui-app__pane--list">
              <div data-ui="">
                <div className="ui-bar">
                  <span>Applications</span>
                  <small>11 roles</small>
                </div>
                {SAMPLE_APPLICATIONS.map((a, i) => (
                  <div key={a.company} className={`ui-row${i === 0 ? ' is-open' : ''}`}>
                    <span className="min-w-0">
                      <span className="ui-row__who">{a.role}</span>
                      <span className="ui-row__sub">
                        {a.company} · {a.place} · {a.date}
                      </span>
                    </span>
                    <StatusChip status={a.status} />
                  </div>
                ))}
              </div>
            </div>
            <div className="ui-app__pane">
              <div className="ui-detail" data-ui="">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4>{open.role}</h4>
                    <div className="ui-detail__meta">
                      {open.company} · {open.place} · English C1
                    </div>
                  </div>
                  <StatusChip status={open.status} />
                </div>
                <span className="ui-label">Status history</span>
                <ol className="ui-timeline">
                  {SAMPLE_HISTORY.map((h) => (
                    <li key={h.status}>
                      <span className="font-medium">{STATUS_LABEL[h.status]}</span>
                      <span className="muted">{h.note}</span>
                      <time>{h.date}</time>
                    </li>
                  ))}
                </ol>
                <span className="ui-label">Resume version</span>
                <div className="ui-file">
                  <FileIcon kind="pdf" />
                  <span className="min-w-0">
                    <span className="ui-file__name block">backend-v3.pdf</span>
                    <span className="ui-row__sub">Go, Postgres · 182 KB</span>
                  </span>
                </div>
                <span className="ui-label">Interview notes</span>
                <div className="grid gap-2">
                  <div className="ui-note">
                    Asked about the queue migration and on-call. Next round with the platform lead.
                  </div>
                  <div className="ui-note">Bring numbers on the Postgres upgrade downtime.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
