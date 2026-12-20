import { FileIcon } from './ui-bits';
import { SAMPLE_RESUMES } from '../sample-data';

/** split-text-left: which resume version went to which company. */
export function ResumesSection() {
  return (
    <section className="section lp-sec" id="resumes" aria-labelledby="resumes-h">
      <div className="wrap">
        <div className="lp-grid lp-split">
          <div className="lp-split__text">
            <h2 id="resumes-h" data-reveal="">
              Resume versions linked to each application
            </h2>
            <p className="lp-sec__lede" data-reveal="">
              Upload each version once, tag it, and link it to the applications you send it with.
              When a recruiter calls back weeks later, the file is one click away.
            </p>
            <ul className="lp-facts" data-reveal="">
              <li>PDF, DOC or DOCX, up to 10 MB each</li>
              <li>One default version for new applications</li>
            </ul>
          </div>
          <div className="lp-frame lp-split__frame" data-reveal="">
            <div className="lp-frame__stage">
              <div
                className="ui-panel"
                data-ui=""
                style={{ maxWidth: 'none', borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                role="img"
                aria-label="Four resume versions in Job Backpack, each with its tags and the companies it was sent to"
              >
                <div className="ui-bar">
                  <span>Resume versions</span>
                  <small>4 files</small>
                </div>
                {SAMPLE_RESUMES.map((r) => (
                  <div key={r.name} className="ui-row" style={{ alignItems: 'flex-start' }}>
                    <span className="flex min-w-0 gap-3">
                      <FileIcon kind={r.icon} />
                      <span className="min-w-0">
                        <span className="ui-row__who">
                          {r.name}
                          {r.isDefault && <span className="ui-tag ml-2">Default</span>}
                        </span>
                        <span className="ui-row__sub">Sent to {r.sentTo}</span>
                        <span className="mt-1.5 flex gap-1.5">
                          {r.tags.map((t) => (
                            <span key={t} className="ui-tag">
                              {t}
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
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
