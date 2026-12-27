import { cn } from '@/lib/utils'

const palette = {
  '.': null,
  k: '#0c0d10',
  d: '#2a2e38',
  g: '#8b919c',
  w: '#e8eaed',
  a: '#34d399',
  b: '#10b981',
  o: '#f0b429',
} as const

type Ink = keyof typeof palette

const sprites = {
  logo: [
    '................',
    '..aaaaaaaaaaaa..',
    '..a..........a..',
    '..a.wwwwwwww.a..',
    '..a.ww.......a..',
    '..a.ww.......a..',
    '..a.wwwwww...a..',
    '..a.ww.......a..',
    '..a.ww.......a..',
    '..a.wwwwwwww.a..',
    '..a..........a..',
    '..aaaaaaaaaaaa..',
    '................',
    '................',
    '................',
    '................',
  ],
  monitor: [
    '................',
    '.wwwwwwwwwwwwww.',
    '.w............w.',
    '.w.aa.........w.',
    '.w.aa.bb......w.',
    '.w............w.',
    '.w.aaaaaa.....w.',
    '.w............w.',
    '.w.bbb.aa.....w.',
    '.w............w.',
    '.wwwwwwwwwwwwww.',
    '......wwww......',
    '....wwwwwwww....',
    '................',
    '................',
    '................',
  ],
  person: [
    '................',
    '......aaaa......',
    '.....aaaaaa.....',
    '.....awwwwa.....',
    '.....aaaaaa.....',
    '......aaaa......',
    '....aaaaaaaa....',
    '...aa.aaaa.aa...',
    '...a..aaaa..a...',
    '......a..a......',
    '......a..a......',
    '.....aa..aa.....',
    '................',
    '................',
    '................',
    '................',
  ],
  camera: [
    '................',
    '......wwww......',
    '..wwwwwwwwwwww..',
    '..w..........w..',
    '..w...aaaa...w..',
    '..w..a....a..w..',
    '..w..a.ww.a..w..',
    '..w..a....a..w..',
    '..w...aaaa...w..',
    '..w..........w..',
    '..wwwwwwwwwwww..',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  chip: [
    '................',
    '....a.a.a.a.....',
    '...wwwwwwwwww...',
    '.a.w........w.a.',
    '...w.aaaaaa.w...',
    '.a.w.a....a.w.a.',
    '...w.a.ww.a.w...',
    '.a.w.a....a.w.a.',
    '...w.aaaaaa.w...',
    '.a.w........w.a.',
    '...wwwwwwwwww...',
    '....a.a.a.a.....',
    '................',
    '................',
    '................',
    '................',
  ],
  mail: [
    '................',
    '..wwwwwwwwwwww..',
    '..wa........aw..',
    '..w.a......a.w..',
    '..w..a....a..w..',
    '..w...a..a...w..',
    '..w....aa....w..',
    '..w..........w..',
    '..w..........w..',
    '..wwwwwwwwwwww..',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  folder: [
    '................',
    '..aaaa..........',
    '.a....aaaaaaaa..',
    '.a............a.',
    '.a.wwwwwwwwww.a.',
    '.a.w........w.a.',
    '.a.w........w.a.',
    '.a.w........w.a.',
    '.a.wwwwwwwwww.a.',
    '.a............a.',
    '..aaaaaaaaaaaa..',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
} as const satisfies Record<string, readonly string[]>

export type SpriteName = keyof typeof sprites

type Props = {
  name: SpriteName
  size?: number
  className?: string
  title?: string
}

export function PixelSprite({ name, size = 32, className, title }: Props) {
  const rows = sprites[name]
  const height = rows.length
  const width = rows[0].length

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={cn('pixel-sprite shrink-0', className)}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      {rows.flatMap((row, y) =>
        row.split('').map((cell, x) => {
          const fill = palette[cell as Ink]
          if (!fill) return null
          return <rect key={`${name}-${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />
        })
      )}
    </svg>
  )
}
