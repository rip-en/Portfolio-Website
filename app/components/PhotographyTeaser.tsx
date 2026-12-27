import Image from 'next/image'
import Link from 'next/link'
import { getHomePreviewPhotos } from '@/lib/portfolio-photos'
import { ArrowLink } from './ArrowLink'
import { PixelSprite } from './pixel/PixelSprite'

const focus = ['object-[center_70%]', 'object-[center_75%]', 'object-center']

export default function PhotographyTeaser() {
  const preview = getHomePreviewPhotos()

  return (
    <section id="photography" className="scroll-mt-20 py-8 md:py-12">
      <div className="site-container">
        <div className="flex items-center gap-3">
          <PixelSprite name="camera" size={28} />
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--on)] md:text-4xl">
            Outside the code
          </h2>
        </div>
        <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)]">
          When I&apos;m not building software, I&apos;m usually behind a camera.
        </p>
      </div>

      {preview.length > 0 && (
        <div className="site-container mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-10">
          {preview.map((photo, index) => (
            <Link
              key={photo.src}
              href="/jpg"
              className="pixel-frame group relative block aspect-[16/10] overflow-hidden sm:aspect-[3/4]"
            >
              <Image
                src={photo.src}
                alt="Selected photograph"
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                quality={75}
                placeholder={photo.blurDataURL ? 'blur' : 'empty'}
                blurDataURL={photo.blurDataURL}
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${focus[index] ?? 'object-center'}`}
              />
            </Link>
          ))}
        </div>
      )}

      <div className="site-container mt-8">
        <ArrowLink href="/jpg">View photography</ArrowLink>
      </div>
    </section>
  )
}
