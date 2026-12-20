import { BrandIcon, FileIcon, StatusChip } from './ui-bits';

const QUESTIONS = [
  {
    q: 'Which stages can an application have?',
    a: 'Five: Interested, Applied, Interview, Offer and Rejected, on the board and in the list.',
  },
  {
    q: 'Which files can I attach to an application?',
    a: 'Resumes as PDF, DOC or DOCX, attachments also as JPG or PNG, up to 10 MB each.',
  },
  {
    q: 'Can I note the English level a job asks for?',
    a: 'Yes. Each job records whether English is required and at what level.',
  },
  {
    q: 'Who can see my resumes and application files?',
    a: 'Only you. Only your account can read or delete your files.',
  },
];

/** faq: every answer open, the page's split. */
export function QuestionsSection() {
  return (
    <section className="section lp-sec lp-sec--grow" id="questions" aria-labelledby="questions-h">
      <div className="wrap">
        <div className="lp-grid lp-split">
          <div className="lp-split__text">
            <h2 id="questions-h" data-reveal="">
              Questions
            </h2>
            <p className="lp-sec__lede" data-reveal="">
              What people ask before they move their list over.
            </p>
            <div
              className="ui-panel lp-faq__panel"
              data-reveal=""
              data-ui=""
              role="img"
              aria-label="The five application stages, the resume files an application takes and the browser the extension runs on"
            >
              <div className="ui-bar">
                <span>Stages</span>
              </div>
              <div className="flex flex-wrap gap-2 p-4">
                <StatusChip status="interested" />
                <StatusChip status="applied" />
                <StatusChip status="interview" />
                <StatusChip status="offer" />
                <StatusChip status="rejected" />
              </div>
              <div className="ui-bar" style={{ borderTop: '1px solid var(--line)' }}>
                <span>Files</span>
                <small>up to 10 MB</small>
              </div>
              <div className="flex gap-3 p-4">
                <span className="ui-file">
                  <FileIcon kind="pdf" />
                  <span className="ui-file__name">PDF</span>
                </span>
                <span className="ui-file">
                  <FileIcon kind="docx" />
                  <span className="ui-file__name">DOC, DOCX</span>
                </span>
              </div>
              <div className="ui-bar" style={{ borderTop: '1px solid var(--line)' }}>
                <span>Extension</span>
              </div>
              <div className="flex items-center gap-3 p-4">
                <BrandIcon name="chrome" size={28} />
                <span className="font-medium">Chrome</span>
              </div>
            </div>
          </div>
          <ul className="lp-faq" style={{ gridColumn: '7 / span 6' }}>
            {QUESTIONS.map((item) => (
              <li key={item.q} data-reveal="">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
