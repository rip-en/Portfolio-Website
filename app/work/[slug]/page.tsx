import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageTypewriter } from '@/app/components/PageTypewriter'
import { PixelSprite } from '@/app/components/pixel/PixelSprite'
import { getProject, linkLabel, projects } from '@/lib/site'

type Props = {
  params: { slug: string }
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProject(params.slug)
  if (!project) return { title: 'Work' }
  return {
    title: `${project.name} — Ebrahim Nazmul`,
    description: project.overview,
  }
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug)
  if (!project) notFound()

  const primary = project.links[0]
  const showOverview = project.overview !== project.summary

  return (
    <div className="md-shell">
      <article className="md-window">
        <PageTypewriter className="md-typewriter">
          <header className="md-titlebar">
            <p className="md-titlebar-name">
              <PixelSprite name="folder" size={16} />
              {project.slug}.md
            </p>
            <Link href="/">README.md</Link>
          </header>

          <div className="md-body">
            <p className="md-copy md-back" style={{ marginTop: 0 }}>
              <Link href="/">..</Link>
            </p>

            <h1 className="md-h1 mt-3">
              <span className="md-syntax">#</span>
              {project.name}
            </h1>
            <p className="md-copy">{project.summary}</p>

            {primary ? (
              <a
                href={primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="md-shot"
                aria-label={`${project.name} screenshot (opens in a new tab)`}
              >
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 768px) 100vw, 1080px"
                  priority
                />
              </a>
            ) : (
              <div className="md-shot">
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 768px) 100vw, 1080px"
                  priority
                />
              </div>
            )}

            {showOverview && (
              <>
                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  overview
                </h2>
                <p className="md-copy">{project.overview}</p>
              </>
            )}

            {project.features && project.features.length > 0 && (
              <>
                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  features
                </h2>
                <ul className="md-list">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="md-h2">
              <span className="md-syntax">##</span>
              stack
            </h2>
            <p className="md-copy">{project.technologies.join(', ')}</p>

            {project.links.length > 0 && (
              <>
                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  links
                </h2>
                <ul className="md-list">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {linkLabel(link.kind)}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </PageTypewriter>
      </article>
    </div>
  )
}
