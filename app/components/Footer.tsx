import Link from 'next/link'
import { site } from '@/lib/site'
import { PixelSprite } from './pixel/PixelSprite'

const links = [
  { label: 'GitHub', href: site.github, external: true },
  { label: 'LinkedIn', href: site.linkedin, external: true },
  { label: 'Photography', href: site.photography, external: false },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--outline)] bg-[var(--surface)]">
      <div className="site-container flex flex-col gap-6 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <PixelSprite name="logo" size={28} />
          <div>
            <p className="font-pixel text-sm tracking-wide text-[var(--on)]">ENAZ</p>
            <p className="mt-1 text-sm text-[var(--muted)]">© 2026 Ebrahim Nazmul</p>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[var(--muted)] underline-offset-4 hover:text-[var(--on)] hover:underline"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-[var(--muted)] underline-offset-4 hover:text-[var(--on)] hover:underline"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </footer>
  )
}
