'use client';

import { useEffect, useRef, useState } from 'react';
import { BrandIcon, FileIcon, StatusChip } from './ui-bits';
import { SAMPLE_FUNNEL, SAMPLE_HISTORY, STATUS_LABEL } from '../sample-data';

const CYCLE_MS = 2800;
const SETS = 3;

/*
  The triptych hero's collage (taste-skill layout-v4.md, hero "triptych"): three sets of three
  drawn pieces of Job Backpack, crossfading every 2.8 s, with one pause disc on the corner of the
  piece that ends at 96% x 96%. A phone and reduced motion hold set one; nothing moves inside a set.
*/
export function HeroCollage() {
  const [current, setCurrent] = useState(0);
  const [cycling, setCycling] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = window.matchMedia('(max-width: 639px)');
    const update = () => setStill(reduce.matches || phone.matches);
    update();
    reduce.addEventListener('change', update);
    phone.addEventListener('change', update);
    return () => {
      reduce.removeEventListener('change', update);
      phone.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (still || paused) return;
    timer.current = window.setInterval(() => {
      setCycling(true);
      setCurrent((c) => (c + 1) % SETS);
    }, CYCLE_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [still, paused]);

  // a phone and reduced motion always show set one
  const shown = still ? 0 : current;
  const set = (i: number) => ({
    className: `ly-collage__set${shown === i ? ' is-on' : ''}`,
    'aria-hidden': shown === i ? undefined : (true as const),
  });

  return (
    <div
      className={`ly-collage lp-hero__collage${cycling ? ' is-cycling' : ''}`}
      data-ui=""
      role="img"
      aria-label="Job Backpack showing an application in the interview stage with its history and the resume that was sent, a board of applications by stage, and a chart of applications that reached each stage"
      data-enter-media
    >
      {/* set one: an application, its history, the resume that went with it */}
      <div {...set(0)}>
        <div className="ly-piece" style={{ left: '0%', top: '6%', width: '60%' }}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="ui-row__who">Senior Backend Engineer</div>
              <div className="ui-row__sub">Corvane · Remote</div>
            </div>
            <StatusChip status="interview" />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="ui-tag">Go</span>
            <span className="ui-tag">Postgres</span>
            <span className="ui-tag">English C1</span>
          </div>
        </div>
        <div className="ly-piece" style={{ left: '44%', top: '56%', width: '56%' }}>
          <span className="ui-label" style={{ marginTop: 0 }}>
            Status history
          </span>
          <ol className="ui-timeline">
            {SAMPLE_HISTORY.map((h) => (
              <li key={h.status} style={{ gridTemplateColumns: 'minmax(0, 1fr) auto' }}>
                <span>
                  <span className="block font-medium">{STATUS_LABEL[h.status]}</span>
                  <span className="ui-row__sub">{h.note}</span>
                </span>
                <time>{h.date}</time>
              </li>
            ))}
          </ol>
        </div>
        <div
          className="ly-piece"
          data-phone="off"
          style={{ left: '12%', top: '30%', width: '44%' }}
        >
          <span className="ui-label" style={{ marginTop: 0 }}>
            Resume sent
          </span>
          <div className="flex items-center gap-2">
            <FileIcon kind="pdf" />
            <span className="font-medium">backend-v3.pdf</span>
          </div>
        </div>
      </div>

      {/* set two: the board by stage, and what has gone quiet */}
      <div {...set(1)}>
        <div
          className="ly-piece ly-piece--flat"
          style={{ left: '0%', top: '6%', width: '64%', height: '50%' }}
        >
          <div className="grid h-full grid-cols-3 gap-2">
            {(['applied', 'interview', 'offer'] as const).map((s, i) => (
              <div key={s} className="flex flex-col gap-2">
                <StatusChip status={s} />
                {[0, 1, 2].slice(0, 3 - i).map((k) => (
                  <div key={k} className="rounded-md border border-line bg-card p-2">
                    <div className="h-2 w-4/5 rounded bg-surface" />
                    <div className="mt-1.5 h-2 w-1/2 rounded bg-surface" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="ly-piece" style={{ left: '48%', top: '52%', width: '48%', height: '44%' }}>
          <span className="ui-label" style={{ marginTop: 0 }}>
            No reply in 14 days
          </span>
          <div className="grid gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">Data Engineer</span>
              <span className="ui-row__sub">Brasswick</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">ML Engineer</span>
              <span className="ui-row__sub">Saltmere</span>
            </div>
          </div>
        </div>
        <div className="ly-piece" data-phone="off" style={{ left: '8%', top: '64%', width: '34%' }}>
          <div className="flex items-center gap-2">
            <BrandIcon name="linkedin" size={24} />
            <span>
              <span className="block font-medium">Tech recruiter</span>
              <span className="ui-row__sub">Corvane</span>
            </span>
          </div>
        </div>
      </div>

      {/* set three: how far applications got, and a role saved from Chrome */}
      <div {...set(2)}>
        <div className="ly-piece" style={{ left: '0%', top: '8%', width: '58%' }}>
          <span className="ui-label" style={{ marginTop: 0 }}>
            Reached each stage
          </span>
          <div className="grid gap-3">
            {SAMPLE_FUNNEL.map((f) => (
              <div key={f.status} className="grid grid-cols-[72px_1fr_24px] items-center gap-2">
                <span>{STATUS_LABEL[f.status]}</span>
                <span className="ui-bars__track">
                  <span className="ui-bars__fill" style={{ width: `${(f.count / 24) * 100}%` }} />
                </span>
                <b className="text-right font-mono font-medium">{f.count}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="ly-piece" style={{ left: '50%', top: '46%', width: '46%', height: '50%' }}>
          <div className="flex items-center gap-2">
            <BrandIcon name="chrome" size={22} />
            <span className="font-medium">Save to Job Backpack</span>
          </div>
          <div className="mt-3 grid gap-2">
            <div className="ui-field">
              <span>Role</span>
              <span>Platform Engineer</span>
            </div>
            <div className="ui-field">
              <span>Location</span>
              <span>Remote</span>
            </div>
          </div>
        </div>
        <div className="ly-piece" data-phone="off" style={{ left: '6%', top: '62%', width: '36%' }}>
          <span className="ui-label" style={{ marginTop: 0 }}>
            English
          </span>
          <span className="font-medium">B2 or higher required</span>
        </div>
      </div>

      {!still && (
        <button
          type="button"
          className="loop-pause"
          aria-label={paused ? 'Play the product views' : 'Pause the product views'}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}
