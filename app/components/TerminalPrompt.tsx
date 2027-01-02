'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { cv } from '@/lib/cv'
import { contactLinks, featuredProjects, otherProjects, site, skillGroups } from '@/lib/site'
import type { SpotifySummary, SpotifyTrack } from '@/lib/spotify'
import type { SteamSummary } from '@/lib/steam'
import { useTypewriterReady } from './PageTypewriter'

type Tone = 'syntax' | 'heading' | 'text' | 'meta' | 'link'

type Segment = {
  text: string
  tone: Tone
  href?: string
  external?: boolean
  download?: string
}

type Line = {
  kind: 'heading' | 'item' | 'text' | 'blank'
  segments: Segment[]
}

type Status = 'idle' | 'loading' | 'typing' | 'ready' | 'error'
type LiveCommand = 'steam' | 'spotify'

const commands = [
  { name: 'help', hint: 'list commands' },
  { name: 'clear', hint: 'wipe this output' },
  { name: 'ls', hint: 'list README sections' },
  { name: 'pwd', hint: 'where you are' },
  { name: 'date', hint: 'local time' },
  { name: 'whoami', hint: 'who this is' },
  { name: 'work', hint: 'projects' },
  { name: 'skills', hint: 'stack' },
  { name: 'contact', hint: 'how to reach me' },
  { name: 'cv', hint: 'download résumé PDF' },
  { name: 'jpg', hint: 'photography' },
  { name: 'steam', hint: 'recently played' },
  { name: 'spotify', hint: 'now playing' },
  { name: 'neofetch', hint: 'system card' },
  { name: 'echo', hint: 'repeat after me' },
  { name: 'ping', hint: 'pong' },
  { name: 'coffee', hint: 'brew something' },
  { name: 'vim', hint: 'open the editor' },
  { name: 'sudo', hint: 'try it' },
  { name: 'rm', hint: 'delete things' },
  { name: 'hack', hint: 'do not' },
  { name: 'exit', hint: 'leave' },
] as const

function formatPlaytime(minutes: number) {
  const hours = minutes / 60
  if (hours < 10) return `${hours.toFixed(1)}h`
  return `${Math.round(hours)}h`
}

function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function profileHostPath(url: string) {
  return url.replace('https://', '')
}

function heading(text: string): Line {
  return {
    kind: 'heading',
    segments: [
      { text: '##', tone: 'syntax' },
      { text: ` ${text}`, tone: 'heading' },
    ],
  }
}

function item(segments: Segment[]): Line {
  return { kind: 'item', segments }
}

function textLine(text: string, tone: Tone = 'text'): Line {
  return { kind: 'text', segments: [{ text, tone }] }
}

function lineLength(line: Line) {
  return line.segments.reduce((total, segment) => total + segment.text.length, 0)
}

function outputLength(lines: Line[]) {
  if (lines.length === 0) return 0
  return lines.reduce((total, line) => total + lineLength(line), 0) + lines.length - 1
}

function clipSegments(segments: Segment[], count: number) {
  const visible: Segment[] = []
  let remaining = count

  for (const segment of segments) {
    if (remaining <= 0) break
    const text = segment.text.slice(0, remaining)
    visible.push({ ...segment, text })
    remaining -= segment.text.length
  }

  return visible
}

function parseCommand(raw: string) {
  const trimmed = raw.trim()
  const space = trimmed.search(/\s/)
  if (space === -1) {
    return { command: trimmed.toLowerCase(), args: '' }
  }
  return {
    command: trimmed.slice(0, space).toLowerCase(),
    args: trimmed.slice(space).trim(),
  }
}

function buildSteamLines(summary: SteamSummary): Line[] {
  const lines: Line[] = [
    heading('steam'),
    item([
      { text: summary.name, tone: 'text' },
      { text: ` — ${summary.status}`, tone: 'meta' },
    ]),
    item([
      {
        text: profileHostPath(summary.profileUrl),
        tone: 'link',
        href: summary.profileUrl,
        external: true,
      },
    ]),
    { kind: 'blank', segments: [] },
    heading('recently played'),
  ]

  if (summary.games.length === 0) {
    lines.push(textLine('No games in the last two weeks.', 'meta'))
  } else {
    for (const game of summary.games) {
      lines.push(
        item([
          { text: game.name, tone: 'text' },
          {
            text: ` — ${formatPlaytime(game.playtime2Weeks)} / 2 weeks · ${formatPlaytime(game.playtimeForever)} total`,
            tone: 'meta',
          },
        ])
      )
    }
  }

  return lines
}

function trackItem(track: SpotifyTrack): Line {
  const segments: Segment[] = track.url
    ? [
        { text: track.name, tone: 'link', href: track.url, external: true },
        { text: ` — ${track.artists}`, tone: 'meta' },
      ]
    : [
        { text: track.name, tone: 'text' },
        { text: ` — ${track.artists}`, tone: 'meta' },
      ]

  return item(segments)
}

function buildCvLines(): Line[] {
  return [
    heading('cv'),
    textLine('fetching résumé...', 'meta'),
    textLine(`writing ${cv.fileName}`, 'meta'),
    item([
      {
        text: cv.fileName,
        tone: 'link',
        href: cv.href,
        download: cv.fileName,
      },
    ]),
    textLine('download started.', 'meta'),
  ]
}

function triggerCvDownload() {
  const link = document.createElement('a')
  link.href = cv.href
  link.download = cv.fileName
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

function buildSpotifyLines(summary: SpotifySummary): Line[] {
  const lines: Line[] = [
    heading('spotify'),
    item([{ text: summary.name, tone: 'text' }]),
    item([
      {
        text: profileHostPath(summary.profileUrl),
        tone: 'link',
        href: summary.profileUrl,
        external: true,
      },
    ]),
    { kind: 'blank', segments: [] },
  ]

  if (summary.nowPlaying) {
    const track = summary.nowPlaying
    lines.push(
      heading(track.isPlaying ? 'now playing' : 'paused'),
      trackItem(track),
      textLine(
        `${track.album ? `${track.album} · ` : ''}${formatDuration(track.progressMs)} / ${formatDuration(track.durationMs)}`,
        'meta'
      )
    )
  } else {
    lines.push(heading('now playing'), textLine('nothing playing.', 'meta'))
  }

  lines.push({ kind: 'blank', segments: [] }, heading('recently played'))

  if (summary.recent.length === 0) {
    lines.push(textLine('No recent tracks.', 'meta'))
  } else {
    for (const track of summary.recent) {
      lines.push(trackItem(track))
    }
  }

  return lines
}

function buildCommandLines(raw: string): Line[] | LiveCommand | 'clear' {
  const { command, args } = parseCommand(raw)

  if (command === 'clear') return 'clear'
  if (command === 'steam') return 'steam'
  if (command === 'spotify' || command === 'np') return 'spotify'

  if (command === 'help' || command === 'man') {
    return [
      heading('help'),
      ...commands.map((entry) =>
        item([
          { text: entry.name, tone: 'text' },
          { text: ` — ${entry.hint}`, tone: 'meta' },
        ])
      ),
    ]
  }

  if (command === 'ls') {
    return [
      heading('ls'),
      item([{ text: 'about', tone: 'text' }]),
      item([{ text: 'photography', tone: 'text' }]),
      item([{ text: 'contact', tone: 'text' }]),
      item([{ text: 'work', tone: 'text' }]),
      item([{ text: 'other', tone: 'text' }]),
      item([{ text: 'skills', tone: 'text' }]),
      item([{ text: 'jpg', tone: 'link', href: '/jpg' }]),
    ]
  }

  if (command === 'pwd') {
    return [heading('pwd'), textLine('/enaz.dev')]
  }

  if (command === 'date') {
    return [
      heading('date'),
      textLine(
        new Date().toLocaleString('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      ),
    ]
  }

  if (command === 'whoami') {
    return [
      heading('whoami'),
      textLine(site.name),
      textLine('Full-stack developer based in London.', 'meta'),
    ]
  }

  if (command === 'work') {
    return [
      heading('work'),
      ...featuredProjects.map((project) =>
        item([
          { text: project.name, tone: 'link', href: `/work/${project.slug}` },
          { text: ` — ${project.summary}`, tone: 'meta' },
        ])
      ),
      ...otherProjects.map((project) =>
        item([
          { text: project.name, tone: 'link', href: `/work/${project.slug}` },
          { text: ` — ${project.summary}`, tone: 'meta' },
        ])
      ),
    ]
  }

  if (command === 'skills') {
    return [
      heading('skills'),
      ...skillGroups.map((group) =>
        item([
          { text: group.title, tone: 'text' },
          { text: ` — ${group.items.join(', ')}`, tone: 'meta' },
        ])
      ),
    ]
  }

  if (command === 'contact') {
    return [
      heading('contact'),
      ...contactLinks.map((link) =>
        item([
          { text: `${link.label} `, tone: 'text' },
          link.href
            ? { text: link.value, tone: 'link', href: link.href, external: link.external }
            : { text: link.value, tone: 'meta' },
        ])
      ),
    ]
  }

  if (command === 'cv' || command === 'resume') {
    return buildCvLines()
  }

  if (command === 'jpg') {
    return [
      heading('jpg'),
      textLine("When I'm not building software, I'm usually behind a camera.", 'meta'),
      item([{ text: 'jpg', tone: 'link', href: '/jpg' }]),
    ]
  }

  if (command === 'neofetch') {
    return [
      heading('neofetch'),
      textLine('ebrahim@enaz'),
      textLine('------------', 'meta'),
      item([{ text: 'OS', tone: 'text' }, { text: ' README.md', tone: 'meta' }]),
      item([{ text: 'Host', tone: 'text' }, { text: ' enaz.dev', tone: 'meta' }]),
      item([{ text: 'User', tone: 'text' }, { text: ` ${site.name}`, tone: 'meta' }]),
      item([{ text: 'Location', tone: 'text' }, { text: ' London, UK', tone: 'meta' }]),
      item([{ text: 'Focus', tone: 'text' }, { text: ' Web · AI · Software', tone: 'meta' }]),
      item([{ text: 'Shell', tone: 'text' }, { text: ' $', tone: 'meta' }]),
    ]
  }

  if (command === 'echo') {
    return [textLine(args || '', args ? 'text' : 'meta')]
  }

  if (command === 'ping') {
    return [textLine(args ? `pong ${args}` : 'pong')]
  }

  if (command === 'coffee') {
    return [heading('coffee'), textLine('brewing...', 'meta'), textLine('out of beans. try steam.')]
  }

  if (command === 'vim' || command === 'vi' || command === 'nano') {
    return [
      heading(command),
      textLine('already inside README.md.', 'meta'),
      textLine('type clear to leave.', 'meta'),
    ]
  }

  if (command === 'sudo' || command.startsWith('sudo ')) {
    return [textLine('nice try. permission denied.', 'meta')]
  }

  if (command === 'rm') {
    return [textLine('this README is read-only.', 'meta')]
  }

  if (command === 'hack') {
    return [heading('hack'), textLine('access denied.', 'meta'), textLine('just type steam.')]
  }

  if (command === 'exit' || command === 'quit' || command === ':q') {
    return [textLine('there is no exit. this is a README.', 'meta')]
  }

  return [textLine(`command not found: ${command}`, 'meta')]
}

function SegmentView({ segment, complete }: { segment: Segment; complete: boolean }) {
  if (segment.tone === 'syntax') {
    return <span className="md-syntax">{segment.text}</span>
  }
  if (segment.tone === 'meta') {
    return <span className="md-meta">{segment.text}</span>
  }
  if (segment.tone === 'link' && segment.href && complete) {
    if (segment.href.startsWith('/')) {
      if (segment.download) {
        return (
          <a href={segment.href} download={segment.download}>
            {segment.text}
          </a>
        )
      }
      return <Link href={segment.href}>{segment.text}</Link>
    }
    return (
      <a
        href={segment.href}
        {...(segment.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {segment.text}
        {segment.external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  }
  if (segment.tone === 'link') {
    return <span className="text-[var(--signal)]">{segment.text}</span>
  }
  return <span>{segment.text}</span>
}

function TypedOutput({
  lines,
  typedCount,
  showCursor,
}: {
  lines: Line[]
  typedCount: number
  showCursor: boolean
}) {
  let remaining = typedCount
  const nodes: React.ReactNode[] = []
  let pendingItems: ReactNode[] = []

  const flushItems = (key: string) => {
    if (pendingItems.length === 0) return
    nodes.push(
      <ul key={key} className="md-list">
        {pendingItems}
      </ul>
    )
    pendingItems = []
  }

  lines.forEach((line, index) => {
    if (remaining <= 0) return
    const length = lineLength(line)
    const visibleCount = Math.min(remaining, length)
    remaining -= length
    if (remaining > 0) remaining -= 1
    const complete = visibleCount >= length
    const segments = clipSegments(line.segments, visibleCount)
    const isLastVisible = remaining <= 0

    if (line.kind === 'item') {
      pendingItems.push(
        <li key={index}>
          <span>
            {segments.map((segment, segmentIndex) => (
              <SegmentView key={segmentIndex} segment={segment} complete={complete} />
            ))}
            {showCursor && isLastVisible && <span className="md-cursor" aria-hidden />}
          </span>
        </li>
      )
      return
    }

    flushItems(`list-${index}`)

    if (line.kind === 'blank') {
      nodes.push(<div key={index} className="h-3" />)
      return
    }

    if (line.kind === 'heading') {
      nodes.push(
        <h2 key={index} className="md-h2" style={index === 0 ? { marginTop: 0 } : undefined}>
          {segments.map((segment, segmentIndex) => (
            <SegmentView key={segmentIndex} segment={segment} complete={complete} />
          ))}
          {showCursor && isLastVisible && <span className="md-cursor" aria-hidden />}
        </h2>
      )
      return
    }

    nodes.push(
      <p key={index} className="md-copy">
        {segments.map((segment, segmentIndex) => (
          <SegmentView key={segmentIndex} segment={segment} complete={complete} />
        ))}
        {showCursor && isLastVisible && <span className="md-cursor" aria-hidden />}
      </p>
    )
  })

  flushItems('list-end')

  return <div className="md-typeout">{nodes}</div>
}

export function TerminalPrompt() {
  const inputRef = useRef<HTMLInputElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)
  const [command, setCommand] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [lines, setLines] = useState<Line[]>([])
  const [typedCount, setTypedCount] = useState(0)
  const [liveCommand, setLiveCommand] = useState<LiveCommand | null>(null)
  const pendingCvDownload = useRef(false)

  const totalChars = useMemo(() => outputLength(lines), [lines])
  const isTypewriterReady = useTypewriterReady()

  useEffect(() => {
    if (!isTypewriterReady) return

    if (window.matchMedia('(pointer: fine)').matches) {
      inputRef.current?.focus({ preventScroll: true })
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return
      }
      if (event.key === 'Backspace') {
        event.preventDefault()
        inputRef.current?.focus({ preventScroll: true })
        setCommand((value) => value.slice(0, -1))
        return
      }
      if (event.key === 'Enter') {
        event.preventDefault()
        inputRef.current?.form?.requestSubmit()
        return
      }
      if (event.key.length === 1) {
        event.preventDefault()
        inputRef.current?.focus({ preventScroll: true })
        setCommand((value) => value + event.key)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isTypewriterReady])

  useEffect(() => {
    if (status !== 'typing') return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedCount(totalChars)
      setStatus('ready')
      if (pendingCvDownload.current) {
        pendingCvDownload.current = false
        triggerCvDownload()
      }
      return
    }

    if (typedCount >= totalChars) {
      setStatus('ready')
      if (pendingCvDownload.current) {
        pendingCvDownload.current = false
        triggerCvDownload()
      }
      return
    }

    const timer = window.setTimeout(() => {
      setTypedCount((count) => count + 1)
    }, 16)

    return () => window.clearTimeout(timer)
  }, [status, typedCount, totalChars])

  useEffect(() => {
    if (status === 'idle') return
    outputRef.current?.scrollIntoView({ block: 'nearest' })
  }, [typedCount, status])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextCommand = command.trim()
    if (!nextCommand) return

    const { command: cmd } = parseCommand(nextCommand)
    const built = buildCommandLines(nextCommand)
    setTypedCount(0)
    setCommand('')
    pendingCvDownload.current = built !== 'clear' && (cmd === 'cv' || cmd === 'resume')

    if (built === 'clear') {
      setLines([])
      setStatus('idle')
      return
    }

    if (built !== 'steam' && built !== 'spotify') {
      setLines(built)
      setStatus('typing')
      return
    }

    setLiveCommand(built)
    setStatus('loading')
    setLines([])

    try {
      const response = await fetch(`/api/${built}`)
      if (!response.ok) throw new Error(`${built} unavailable`)

      if (built === 'steam') {
        const data = (await response.json()) as SteamSummary
        setLines(buildSteamLines(data))
      } else {
        const data = (await response.json()) as SpotifySummary
        setLines(buildSpotifyLines(data))
      }

      setStatus('typing')
    } catch {
      setLines([textLine(`${built} unavailable`, 'meta')])
      setStatus('typing')
    }
  }

  const showPrompt = status !== 'loading' && status !== 'typing'
  const showOutput = lines.length > 0 && (status === 'typing' || status === 'ready')

  if (!isTypewriterReady) return null

  return (
    <div className="mt-auto pt-6" ref={outputRef}>
      {status === 'loading' && (
        <p className="md-copy md-meta">loading {liveCommand ?? 'steam'}...</p>
      )}

      {showOutput && (
        <TypedOutput lines={lines} typedCount={status === 'ready' ? totalChars : typedCount} showCursor={status === 'typing'} />
      )}

      {showPrompt && (
        <form className="md-prompt" onSubmit={handleSubmit}>
          <label htmlFor="terminal-command" className="text-[var(--signal)]">
            $
          </label>
          <input
            ref={inputRef}
            id="terminal-command"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            inputMode="text"
            aria-label="Terminal command"
          />
        </form>
      )}
    </div>
  )
}
