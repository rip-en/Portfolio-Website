import Link from 'next/link'
import { PageTypewriter, TypewriterHold } from './components/PageTypewriter'
import { PixelSprite } from './components/pixel/PixelSprite'
import { TerminalPrompt } from './components/TerminalPrompt'
import {
  contactLinks,
  featuredProjects,
  otherProjects,
  site,
  skillGroups,
} from '@/lib/site'

export default function Home() {
  return (
    <div className="md-shell">
      <article className="md-window">
        <PageTypewriter className="md-typewriter">
          <header className="md-titlebar">
            <p className="md-titlebar-name">
              <PixelSprite name="monitor" size={18} />
              README.md
            </p>
            <p>enaz.dev</p>
          </header>

          <div className="md-body">
            <div className="md-grid">
              <div>
                <h1 className="md-h1">
                  <span className="md-syntax">#</span>
                  {site.name}
                </h1>
                <p className="md-copy">
                  Full-stack developer based in London, working across web applications, AI, esports
                  and more.
                </p>

                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  about
                </h2>
                <p className="md-copy">
                  I&apos;m Ebrahim, a developer who enjoys building things from scratch. I&apos;ve
                  worked across web applications, AI, games and esports platforms.
                </p>
                <ul className="md-list">
                  <li>
                    <span>
                      Based in <span className="md-meta">London, UK</span>
                    </span>
                  </li>
                  <li>
                    <span>
                      Focus <span className="md-meta">Web · AI · Software</span>
                    </span>
                  </li>
                  <li>
                    <span>
                      Currently <span className="md-meta">Building & learning</span>
                    </span>
                  </li>
                </ul>

                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  photography
                </h2>
                <p className="md-copy">
                  When I&apos;m not building software, I&apos;m usually behind a camera.{' '}
                  <Link href="/jpg">jpg</Link>
                </p>

                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  contact
                </h2>
                <ul className="md-list">
                  {contactLinks.map((link) => (
                    <li key={link.label}>
                      <span>
                        {link.label}{' '}
                        {link.href ? (
                          <a
                            href={link.href}
                            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          >
                            {link.value}
                            {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                          </a>
                        ) : (
                          <span className="md-meta">{link.value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="md-h2 md-h2-work">
                  <span className="md-syntax">##</span>
                  work
                </h2>
                <ul className="md-list">
                  {featuredProjects.map((project) => (
                    <li key={project.slug}>
                      <span>
                        <Link href={`/work/${project.slug}`}>{project.name}</Link>
                        <span className="md-meta"> — {project.summary}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  other
                </h2>
                <ul className="md-list">
                  {otherProjects.map((project) => (
                    <li key={project.slug}>
                      <span>
                        <Link href={`/work/${project.slug}`}>{project.name}</Link>
                        {project.year && <span className="md-meta"> {project.year}</span>}
                        <span className="md-meta"> — {project.summary}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <h2 className="md-h2">
                  <span className="md-syntax">##</span>
                  skills
                </h2>
                <ul className="md-list">
                  {skillGroups.map((group) => (
                    <li key={group.title}>
                      <span>
                        {group.title}
                        <span className="md-meta"> — {group.items.join(', ')}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <TypewriterHold>
              <TerminalPrompt />
            </TypewriterHold>
          </div>
        </PageTypewriter>
      </article>
    </div>
  )
}
