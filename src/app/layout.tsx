import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Instrument_Sans, DM_Mono } from 'next/font/google';
import './globals.css';

// The dealt pairing (Feature 041): Instrument Sans for headlines and text, DM Mono for figures.
const instrumentSans = Instrument_Sans({
  variable: '--font-instrument',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});

const dmMono = DM_Mono({
  variable: '--font-dm-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  // share images and canonical links resolve against the deployed site (the same variable auth uses)
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: 'Job Backpack: job application tracker for tech professionals',
  description:
    'Track every application, the resume version you sent and the recruiters you spoke with, across five stages from interested to offer.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.png', type: 'image/png', sizes: '48x48' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Job Backpack: job application tracker for tech professionals',
    description:
      'Applications, resume versions and recruiters in one place, across five stages from interested to offer.',
    type: 'website',
    images: ['/icon.png'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f7f9f8',
};

// The hero's words wait for motion.js instead of flashing (taste-skill motion.md, "The hero's entrance").
const ENTER_SCRIPT =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700)";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-type="software"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
      className={`${instrumentSans.variable} ${dmMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* The taste-skill motion layer, unchanged from the kit (hover, press, the hero's entrance).
            Linked as its own file so the kit's checks can find it. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script dangerouslySetInnerHTML={{ __html: ENTER_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
