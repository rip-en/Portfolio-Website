import Link from 'next/link'

export function JpgFloatingBar() {
  return (
    <p className="px-6 pt-5 font-mono text-sm md:px-10">
      <Link href="/" className="text-[var(--muted)] hover:text-[var(--signal)]">
        ../README.md
      </Link>
    </p>
  )
}
