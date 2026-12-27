import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type Props = {
  src: string
  alt: string
  width: number
  height: number
  sizes: string
  href?: string
  external?: boolean
  priority?: boolean
  fit?: 'intrinsic' | 'cover'
  className?: string
  borderClassName?: string
}

const imageMotion =
  'transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100'

export function ProjectMedia({
  src,
  alt,
  width,
  height,
  sizes,
  href,
  external = false,
  priority = false,
  fit = 'intrinsic',
  className,
  borderClassName,
}: Props) {
  const image =
    fit === 'cover' ? (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={cn('object-cover object-center', imageMotion)}
      />
    ) : (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={cn('h-auto w-full', imageMotion)}
      />
    )

  const frame = cn(
    'pixel-frame group block overflow-hidden bg-[var(--surface-high)]',
    borderClassName,
    fit === 'cover' && 'relative aspect-[16/10]',
    className
  )

  if (!href) return <div className={frame}>{image}</div>

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${alt} (opens in a new tab)`}
        className={frame}
      >
        {image}
      </a>
    )
  }

  return (
    <Link href={href} aria-label={alt} className={frame}>
      {image}
    </Link>
  )
}
