import { PixelSprite } from './pixel/PixelSprite'

const facts = [
  { label: 'Based in', value: 'London, UK' },
  { label: 'Focus', value: 'Web · AI · Software' },
  { label: 'Currently', value: 'Building & learning' },
]

export default function About() {
  return (
    <section id="about" className="reveal site-container scroll-mt-20 py-8 md:py-12">
      <div className="md-card p-6 md:p-8">
        <div className="flex items-center gap-3">
          <PixelSprite name="person" size={28} />
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--on)] md:text-4xl">
            A little about me
          </h2>
        </div>
        <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-8">
          <p className="max-w-prose text-[17px] leading-relaxed text-[var(--muted)] md:col-span-7">
            I&apos;m Ebrahim, a developer who enjoys building things from scratch. I&apos;ve worked
            across web applications, AI, games and esports platforms.
          </p>
          <dl className="grid gap-3 sm:grid-cols-3 md:col-span-4 md:col-start-9 md:grid-cols-1">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-[var(--surface-high)] px-4 py-3">
                <dt className="text-sm text-[var(--muted)]">{fact.label}</dt>
                <dd className="mt-1 text-[15px] text-[var(--on)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
