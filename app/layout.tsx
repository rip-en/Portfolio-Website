import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Silkscreen } from 'next/font/google'
import './globals.css'

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
})

const silkscreen = Silkscreen({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
  variable: '--font-silkscreen',
})

export const metadata: Metadata = {
  title: 'Ebrahim Nazmul',
  description:
    'Full-stack developer based in London, working across web applications, AI, esports and more.',
  keywords: 'Ebrahim Nazmul, Developer, Web Development, AI, Esports, Photography',
  authors: [{ name: 'Ebrahim Nazmul' }],
}

export const viewport: Viewport = {
  themeColor: '#0b0c0a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${ibmPlexMono.variable} ${silkscreen.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('typewriter-js')",
          }}
        />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--signal)] focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--bg)]"
        >
          Skip to content
        </a>
        <main id="content">{children}</main>
      </body>
    </html>
  )
}
