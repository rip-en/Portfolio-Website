import type { CSSProperties } from 'react'

const IG_URL = 'https://www.instagram.com/ebzi.jpg/'

type Props = {
  photoCount: number
  videoCount: number
}

export function PortfolioIntro({ photoCount, videoCount }: Props) {
  const parts: string[] = []
  if (videoCount > 0) {
    parts.push(`${videoCount} ${videoCount === 1 ? 'clip' : 'clips'}`)
  }
  if (photoCount > 0) {
    parts.push(`${photoCount} ${photoCount === 1 ? 'photo' : 'photos'}`)
  }

  return (
    <header className="portfolio-intro mx-auto max-w-6xl px-6 pb-10 pt-6 md:px-10 md:pb-12">
      <h1
        className="portfolio-intro__line md-h1"
        style={{ '--intro-i': 0 } as CSSProperties}
      >
        <span className="md-syntax">#</span>
        Photography &amp; videography
      </h1>
      <p
        className="portfolio-intro__line md-copy"
        style={{ '--intro-i': 1 } as CSSProperties}
      >
        A selection of photos and videos I&apos;ve taken.
      </p>

      {parts.length > 0 && (
        <p
          className="portfolio-intro__line mt-3 text-sm text-[var(--muted)]"
          style={{ '--intro-i': 2 } as CSSProperties}
        >
          {parts.join(' · ')}
        </p>
      )}

      <a
        href={IG_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-intro__line mt-4 inline-block text-sm"
        style={{ '--intro-i': 3 } as CSSProperties}
      >
        @ebzi.jpg
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </header>
  )
}
