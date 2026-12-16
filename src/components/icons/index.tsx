import type { SVGProps } from 'react';

/*
  Interface glyphs (Feature 041): one line set, Lucide (ISC licence, @iconify-json/lucide 1.2.100,
  fetched with the taste-skill's icons.mjs). Inline so they take the text colour; no dependency.
  Brand and file icons (Chrome, LinkedIn, PDF, Word) are files in public/assets/icons.
*/

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Glyph({ size = 20, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const IconDashboard = (p: IconProps) => (
  <Glyph {...p}>
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </Glyph>
);

export const IconBriefcase = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect width="20" height="14" x="2" y="6" rx="2" />
  </Glyph>
);

export const IconClipboardList = (p: IconProps) => (
  <Glyph {...p}>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m4 7h4m-4 5h4m-8-5h.01M8 16h.01" />
  </Glyph>
);

export const IconKanban = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M5 3v14m7-14v8m7-8v18" />
  </Glyph>
);

export const IconTarget = (p: IconProps) => (
  <Glyph {...p}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </Glyph>
);

export const IconFileText = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8" />
  </Glyph>
);

export const IconUsers = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87" />
    <circle cx="9" cy="7" r="4" />
  </Glyph>
);

export const IconActivity = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
  </Glyph>
);

export const IconChart = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M3 3v16a2 2 0 0 0 2 2h16m-3-4V9m-5 8V5M8 17v-3" />
  </Glyph>
);

export const IconUser = (p: IconProps) => (
  <Glyph {...p}>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </Glyph>
);

export const IconPuzzle = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M15.39 4.39a1 1 0 0 0 1.68-.474a2.5 2.5 0 1 1 3.014 3.015a1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474a2.5 2.5 0 1 0-3.014 3.015a1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474a2.5 2.5 0 1 1-3.014-3.015a1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474a2.5 2.5 0 1 0 3.014-3.015a1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
  </Glyph>
);

export const IconChevronsLeft = (p: IconProps) => (
  <Glyph {...p}>
    <path d="m11 17-5-5 5-5m7 10-5-5 5-5" />
  </Glyph>
);

export const IconChevronsRight = (p: IconProps) => (
  <Glyph {...p}>
    <path d="m6 17 5-5-5-5m7 10 5-5-5-5" />
  </Glyph>
);

export const IconMenu = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M4 5h16M4 12h16M4 19h16" />
  </Glyph>
);

export const IconClose = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Glyph>
);

export const IconPlus = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M5 12h14m-7-7v14" />
  </Glyph>
);

export const IconLogOut = (p: IconProps) => (
  <Glyph {...p}>
    <path d="m16 17 5-5-5-5m5 5H9m0 9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
  </Glyph>
);
