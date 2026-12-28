'use client'

import {
  Children,
  Fragment,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react'

type Phase = 'boot' | 'typing' | 'done'

type WalkState = {
  remaining: number
  hasCursor: boolean
}

const TypewriterReadyContext = createContext(true)

const TYPE_INTERVAL_MS = 8
const CHARS_PER_TICK = 1
const SVG_COST = 6
const IMAGE_COST = 36

export function useTypewriterReady() {
  return useContext(TypewriterReadyContext)
}

export function TypewriterHold({ children }: { children: ReactNode }) {
  const isReady = useTypewriterReady()

  return (
    <div hidden={!isReady} aria-hidden={!isReady}>
      {children}
    </div>
  )
}

TypewriterHold.displayName = 'TypewriterHold'

function classNameOf(node: ReactElement) {
  const className = node.props.className
  return typeof className === 'string' ? className : ''
}

function hasClass(node: ReactElement, name: string) {
  return classNameOf(node).split(/\s+/).includes(name)
}

function isHoldElement(node: ReactElement) {
  return node.type === TypewriterHold
}

function isAtomElement(node: ReactElement) {
  if (typeof node.type === 'string') {
    return node.type === 'svg' || node.type === 'img' || node.type === 'video' || node.type === 'picture'
  }

  return node.props.children == null
}

function atomCost(node: ReactElement) {
  if (node.type === 'img' || node.type === 'video' || node.type === 'picture') return IMAGE_COST
  if (typeof node.type !== 'string') return IMAGE_COST
  return SVG_COST
}

function isIgnorableWhitespace(text: string) {
  return text.trim() === '' && text.includes('\n')
}

function countNode(node: ReactNode): number {
  if (node == null || typeof node === 'boolean') return 0
  if (typeof node === 'string' || typeof node === 'number') {
    const text = String(node)
    return isIgnorableWhitespace(text) ? 0 : text.length
  }
  if (Array.isArray(node)) {
    return node.reduce((total, child) => total + countNode(child), 0)
  }
  if (!isValidElement(node)) return 0
  if (node.type === Fragment) return countNode(node.props.children)
  if (isHoldElement(node) || hasClass(node, 'sr-only')) return 0
  if (isAtomElement(node)) return atomCost(node)
  return countNode(node.props.children)
}

function cursorNode() {
  return <span className="md-cursor" aria-hidden />
}

function takeCursor(state: WalkState) {
  if (!state.hasCursor || state.remaining > 0) return null
  state.hasCursor = false
  return cursorNode()
}

function renderNode(node: ReactNode, state: WalkState): ReactNode {
  if (node == null || typeof node === 'boolean') return node

  if (typeof node === 'string' || typeof node === 'number') {
    const text = String(node)
    if (isIgnorableWhitespace(text)) return text
    if (state.remaining <= 0) return takeCursor(state)

    if (text.length <= state.remaining) {
      state.remaining -= text.length
      const cursor = takeCursor(state)
      return cursor ? (
        <>
          {text}
          {cursor}
        </>
      ) : (
        text
      )
    }

    const visible = text.slice(0, state.remaining)
    state.remaining = 0
    const cursor = takeCursor(state)
    return (
      <>
        {visible}
        {cursor}
      </>
    )
  }

  if (Array.isArray(node)) {
    return Children.toArray(node).map((child) => renderNode(child, state))
  }

  if (!isValidElement(node)) return node
  if (node.type === Fragment) {
    return <>{Children.map(node.props.children, (child) => renderNode(child, state))}</>
  }
  if (isHoldElement(node) || hasClass(node, 'sr-only')) return node

  if (isAtomElement(node)) {
    if (state.remaining <= 0) return takeCursor(state)
    state.remaining = Math.max(0, state.remaining - atomCost(node))
    const cursor = takeCursor(state)
    return cursor ? (
      <>
        {node}
        {cursor}
      </>
    ) : (
      node
    )
  }

  const childCount = countNode(node.props.children)
  if (childCount > 0 && state.remaining <= 0) return takeCursor(state)
  if (childCount === 0 && node.props.children == null && state.remaining <= 0) {
    return takeCursor(state)
  }

  const renderedChildren = renderNode(node.props.children, state)
  if (node.props.children == null) return node
  return cloneElement(node, undefined, renderedChildren)
}

function renderTypedTree(children: ReactNode, typedCount: number) {
  const state: WalkState = { remaining: typedCount, hasCursor: true }
  const tree = renderNode(children, state)
  const cursor = takeCursor(state)

  if (!cursor) return tree
  return (
    <>
      {tree}
      {cursor}
    </>
  )
}

export function PageTypewriter({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const totalChars = useMemo(() => countNode(children), [children])
  const [phase, setPhase] = useState<Phase>('boot')
  const [typedCount, setTypedCount] = useState(0)
  const typedCountRef = useRef(0)

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || totalChars === 0) {
      typedCountRef.current = totalChars
      setTypedCount(totalChars)
      setPhase('done')
      return
    }

    typedCountRef.current = 0
    setTypedCount(0)
    setPhase('typing')

    const stopListening = () => {
      window.clearInterval(timer)
      window.removeEventListener('pointerdown', handleSkip)
      window.removeEventListener('keydown', handleKeyDown)
    }

    const finishTyping = () => {
      stopListening()
      typedCountRef.current = totalChars
      setTypedCount(totalChars)
      setPhase('done')
    }

    const timer = window.setInterval(() => {
      const nextCount = Math.min(totalChars, typedCountRef.current + CHARS_PER_TICK)
      typedCountRef.current = nextCount
      setTypedCount(nextCount)

      if (nextCount >= totalChars) finishTyping()
    }, TYPE_INTERVAL_MS)

    const handleSkip = () => {
      finishTyping()
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key === 'Shift' || event.key === 'Tab') return
      event.preventDefault()
      finishTyping()
    }

    window.addEventListener('pointerdown', handleSkip)
    window.addEventListener('keydown', handleKeyDown)

    return stopListening
  }, [totalChars])

  const isReady = phase !== 'typing'
  const content = phase === 'typing' ? renderTypedTree(children, typedCount) : children

  return (
    <TypewriterReadyContext.Provider value={isReady}>
      <div className={className} data-typewriter={phase} aria-busy={phase === 'typing'}>
        {content}
      </div>
    </TypewriterReadyContext.Provider>
  )
}
