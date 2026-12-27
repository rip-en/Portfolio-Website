import { site } from '@/lib/site'
import { PixelSprite } from './pixel/PixelSprite'

const marks = ['Web', 'AI', 'Esports', 'Photography']

export default function Hero() {
  return (
    <section className="hero-in site-container grid gap-10 pt-12 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="lg:col-span-8">
        <div className="mb-6 flex items-center gap-3">
          <PixelSprite name="monitor" size={40} />
          <p className="md-label">Ebrahim Nazmul</p>
        </div>
        <h1 className="max-w-[14ch] text-[2.5rem] font-medium leading-[1.08] tracking-[-0.03em] text-balance text-[var(--on)] sm:text-5xl lg:text-[3.75rem]">
          I build digital products & experiences.
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--muted)] md:text-lg">
          Full-stack developer based in London, working across web applications, AI, esports and more.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#work" className="md-filled">
            View work
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="md-outlined"
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {marks.map((mark) => (
            <li key={mark} className="md-chip">
              {mark}
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
        <div className="md-card flex h-56 w-56 items-center justify-center">
          <PixelSprite name="monitor" size={112} />
        </div>
      </div>
    </section>
  )
}
