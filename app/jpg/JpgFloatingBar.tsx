import Link from 'next/link'

export function JpgFloatingBar() {
  return (
    <p className="jpg-back font-mono text-sm">
      <Link href="/" className="text-[var(--muted)] hover:text-[var(--signal)]">
        ../README.md
      </Link>
    </p>
  )
}
