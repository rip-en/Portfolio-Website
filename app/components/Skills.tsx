import { skillGroups } from '@/lib/site'
import { PixelSprite } from './pixel/PixelSprite'

export default function Skills() {
  return (
    <section id="skills" className="reveal site-container scroll-mt-20 py-8 md:py-12">
      <div className="flex items-center gap-3">
        <PixelSprite name="chip" size={28} />
        <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--on)] md:text-4xl">Skills</h2>
      </div>
      <ul className="mt-8 grid gap-4 md:mt-10">
        {skillGroups.map((group) => (
          <li key={group.title} className="md-card grid gap-3 p-5 md:grid-cols-12 md:items-start md:gap-8">
            <h3 className="text-lg font-medium text-[var(--on)] md:col-span-4">{group.title}</h3>
            <ul className="flex flex-wrap gap-2 md:col-span-8">
              {group.items.map((item) => (
                <li key={item} className="md-chip">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
