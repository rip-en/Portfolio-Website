import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  href: string
  children: React.ReactNode
  kind?: 'route' | 'anchor' | 'external'
  className?: string
}

export function ArrowLink({ href, children, kind = 'route', className }: Props) {
  const classes = cn(
    'group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--on)]',
    className
  )
  const Icon = kind === 'external' ? ArrowUpRight : ArrowRight
  const content = (
    <>
      {children}
      <Icon
        size={16}
        aria-hidden
        className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      />
      {kind === 'external' && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  )

  if (kind === 'external') {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }

  if (kind === 'anchor') {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
