import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { LangProvider }   from '@/context/LangContext'
import { ThemeProvider }  from '@/context/ThemeContext'
import { THEME_INIT_SCRIPT } from '@/lib/theme'
import Analytics           from '@/components/Analytics'

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)',  color: '#0e0f12' },
    { media: '(prefers-color-scheme: light)', color: '#f4f4f1' },
  ],
}

const geist     = Geist({ variable: '--font-geist', subsets: ['latin'], display: 'swap' })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap' })

const SITE_URL = 'https://www.hashpro.tech'

export const metadata: Metadata = {
  /* ── Basics ── */
  title: {
    default:  'CHD Dev — Développeur MERN Fullstack · Dakar',
    template: '%s · CHD Dev',
  },
  description:
    'Cheikh Hassana Diop, développeur MERN Fullstack basé à Dakar. Je conçois et livre des applications web React, Node.js, MongoDB — du prototype à la production.',
  keywords: [
    'développeur MERN', 'fullstack developer', 'React', 'Node.js', 'MongoDB',
    'freelance Dakar', 'développeur web Sénégal', 'Cheikh Hassana Diop', 'CHD Dev',
  ],
  authors: [{ name: 'Cheikh Hassana Diop', url: SITE_URL }],
  creator: 'Cheikh Hassana Diop',

  /* ── Canonical & alternates (hreflang FR/EN) ── */
  alternates: {
    canonical: SITE_URL,
    languages: {
      'fr': SITE_URL,
      'en': SITE_URL,
    },
  },

  /* ── Open Graph ── */
  openGraph: {
    type:        'website',
    url:          SITE_URL,
    siteName:    'CHD Dev',
    title:       'CHD Dev — Développeur MERN Fullstack · Dakar',
    description:
      'Cheikh Hassana Diop, développeur MERN Fullstack. Applications web React, Node.js, MongoDB — du prototype à la production.',
    images: [
      {
        url:    `${SITE_URL}/og-image.png`,
        width:   1200,
        height:  630,
        alt:    'CHD Dev — Développeur MERN Fullstack',
      },
    ],
    locale: 'fr_FR',
  },

  /* ── Twitter / X Card ── */
  twitter: {
    card:        'summary_large_image',
    title:       'CHD Dev — Développeur MERN Fullstack · Dakar',
    description:
      'Cheikh Hassana Diop, développeur MERN Fullstack. Applications web React, Node.js, MongoDB.',
    images:      [`${SITE_URL}/og-image.png`],
  },

  /* ── Robots ── */
  robots: {
    index:           true,
    follow:          true,
    googleBot: {
      index:          true,
      follow:         true,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },

  /* ── Favicon ── */
  icons: {
    icon:       '/icon.svg',
    shortcut:   '/icon.svg',
    apple:      '/icon.svg',
  },

  /* ── Verification Search Console (remplace par ton code) ── */
  verification: { google: '74h99nLI30lqqCg4ViTdB5hrstV7MvoxM3-FFSgPCBE' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} ${geistMono.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Applique le mode clair/sombre avant l'affichage (pas de flash) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>
        <Analytics />
        <ThemeProvider>
          <LangProvider>
            {children}
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
