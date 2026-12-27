'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PixelSprite } from './pixel/PixelSprite'

const items = [
  { label: 'Work', hash: '#work' },
  { label: 'About', hash: '#about' },
  { label: 'Photography', hash: '#photography' },
  { label: 'Contact', hash: '#contact' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const hrefFor = (hash: string) => (pathname === '/' ? hash : `/${hash}`)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--outline)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="site-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-[var(--on)]">
          <PixelSprite name="logo" size={28} />
          <span className="font-pixel text-sm tracking-wide">ENAZ</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <a
              key={item.hash}
              href={hrefFor(item.hash)}
              className="rounded-full px-3 py-2 text-sm text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-high)] hover:text-[var(--on)] motion-reduce:transition-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="h-11 rounded-full px-3 text-sm text-[var(--on)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-[var(--outline)] md:hidden">
          <div className="site-container flex flex-col py-2">
            {items.map((item) => (
              <a
                key={item.hash}
                href={hrefFor(item.hash)}
                className="rounded-xl px-2 py-3 text-base text-[var(--on)] hover:bg-[var(--surface-high)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
