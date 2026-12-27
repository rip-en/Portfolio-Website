import { contactLinks } from '@/lib/site'
import { PixelSprite } from './pixel/PixelSprite'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-8 pb-16 md:py-12 md:pb-24">
      <div className="site-container">
        <div className="md-card p-6 md:p-10">
          <div className="flex items-center gap-3">
            <PixelSprite name="mail" size={28} />
            <h2 className="max-w-xl text-3xl font-medium tracking-[-0.02em] text-balance text-[var(--on)] md:text-5xl">
              Let&apos;s build something.
            </h2>
          </div>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)]">
            Have an idea, opportunity or just want to say hello?
          </p>
          <ul className="mt-8 overflow-hidden rounded-2xl border border-[var(--outline)]">
            {contactLinks.map((link) => (
              <li key={link.label} className="border-b border-[var(--outline)] last:border-b-0">
                {link.href ? (
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-baseline justify-between gap-6 bg-[var(--surface-high)] px-4 py-4 transition-colors hover:bg-[var(--surface-highest)]"
                  >
                    <span className="text-sm font-medium text-[var(--on)]">{link.label}</span>
                    <span className="text-right text-sm text-[var(--muted)] underline-offset-4 group-hover:text-[var(--on)] group-hover:underline">
                      {link.value}
                      {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                    </span>
                  </a>
                ) : (
                  <div className="flex items-baseline justify-between gap-6 bg-[var(--surface-high)] px-4 py-4">
                    <span className="text-sm font-medium text-[var(--on)]">{link.label}</span>
                    <span className="text-right text-sm text-[var(--muted)]">{link.value}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
