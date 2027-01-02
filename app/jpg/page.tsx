import type { Metadata } from 'next'
import { PageTypewriter, TypewriterHold } from '@/app/components/PageTypewriter'
import { getPortfolioPhotos } from '@/lib/portfolio-photos'
import { getPortfolioVideos } from '@/lib/portfolio-videos'
import { Gallery } from './Gallery'
import { JpgFloatingBar } from './JpgFloatingBar'
import { PortfolioIntro } from './PortfolioIntro'

export const metadata: Metadata = {
  title: 'Photo & Video | Ebrahim Nazmul',
  description:
    'Photography and videography portfolio — stills and motion work. @ebzi.jpg on Instagram.',
}

export default function PhotographyPage() {
  const photos = getPortfolioPhotos()
  const videos = getPortfolioVideos()
  const isEmpty = photos.length === 0 && videos.length === 0
  const galleryVisitSeed = Math.floor(Math.random() * 2147483647)

  return (
    <div className="jpg-shell relative min-h-screen bg-[var(--bg)] font-mono text-[var(--on)] [overflow-anchor:none]">
      <PageTypewriter>
        <JpgFloatingBar />

        {!isEmpty && (
          <PortfolioIntro photoCount={photos.length} videoCount={videos.length} />
        )}

        <TypewriterHold>
          <Gallery
            photos={photos}
            videos={videos}
            visitSeed={galleryVisitSeed}
          />
        </TypewriterHold>

        {isEmpty && (
          <p className="absolute inset-0 mx-auto flex max-w-md items-center justify-center px-8 text-center text-sm text-[var(--muted)]">
            Add photos or{' '}
            <code className="mx-1 text-[var(--on)]">.mp4</code> clips to{' '}
            <code className="mx-1 text-[var(--on)]">public/images/jpg</code>
            , then run{' '}
            <code className="mx-1 text-[var(--on)]">npm run photos:manifest</code>
            .
          </p>
        )}
      </PageTypewriter>
    </div>
  )
}
