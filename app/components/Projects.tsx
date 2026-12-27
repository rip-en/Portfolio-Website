import Link from 'next/link'
import { featuredProjects, linkLabel, otherProjects } from '@/lib/site'
import { ArrowLink } from './ArrowLink'
import { PixelSprite } from './pixel/PixelSprite'
import { ProjectMedia } from './ProjectMedia'

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-20 pt-16 md:pt-24">
      <div className="site-container pb-8 md:pb-10">
        <div className="flex items-center gap-3">
          <PixelSprite name="folder" size={28} />
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--on)] md:text-4xl">
            Selected work
          </h2>
        </div>
      </div>

      <div className="site-container grid gap-6">
        {featuredProjects.map((project, index) => (
          <article key={project.slug} className="md-card overflow-hidden">
            <div className="grid items-center gap-8 p-5 md:p-7 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <p className="md-label">{project.number}</p>
                <h3 className="mt-2 text-3xl font-medium tracking-[-0.02em] text-[var(--on)] md:text-4xl">
                  {project.name}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)]">
                  {project.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="md-chip">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <ArrowLink href={`/work/${project.slug}`}>View project</ArrowLink>
                </div>
              </div>
              <div className="lg:col-span-7">
                <ProjectMedia
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 1024px) 100vw, 680px"
                  href={`/work/${project.slug}`}
                  priority={index === 0}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="site-container py-16 md:py-20">
        <h2 className="text-2xl font-medium tracking-[-0.02em] text-[var(--on)] md:text-3xl">
          Other work
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {otherProjects.map((project) => {
            const external = project.links[0]
            return (
              <article key={project.slug} className="md-card overflow-hidden p-4">
                <ProjectMedia
                  src={project.image}
                  alt={`${project.name} preview`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  href={`/work/${project.slug}`}
                  fit="cover"
                />
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-[var(--on)]">
                    <Link href={`/work/${project.slug}`} className="hover:text-[var(--primary)]">
                      {project.name}
                    </Link>
                  </h3>
                  {project.year && (
                    <time className="shrink-0 text-sm text-[var(--muted)]">{project.year}</time>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="md-chip">
                      {tech}
                    </li>
                  ))}
                </ul>
                {external && (
                  <div className="mt-4">
                    <ArrowLink href={external.href} kind="external">
                      {linkLabel(external.kind, true)}
                    </ArrowLink>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
