import { ArrowRight, Sparkles } from 'lucide-react'
import { skillGroups } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const learningNow = ['Advanced JavaScript', 'React Development', 'Data Structures & Algorithms', 'Cloud Computing', 'Artificial Intelligence']

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="skills"
          title="Technical toolkit"
          description="The languages, frameworks and tools I use to design, build and ship web applications."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal
              key={group.title}
              delay={gi * 80}
              className={cn(group.title === 'Tools' && 'md:col-span-2 lg:col-span-1')}
            >
              <div className="glass flex h-full flex-col gap-5 rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{group.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{String(group.skills.length).padStart(2, '0')} items</span>
                </div>
                <ul className="grid grid-cols-2 gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group flex items-center gap-3 rounded-xl border border-border bg-secondary/50 px-3 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-glow"
                    >
                      <img
                        src={skill.icon || '/placeholder.svg'}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        className={cn('size-6 transition-transform duration-300 group-hover:scale-110', skill.invert && 'invert')}
                      />
                      <span className="text-sm">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-col gap-5 rounded-3xl border border-dashed border-accent/40 bg-accent/5 p-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-sm text-accent">
                <Sparkles className="size-4" aria-hidden="true" /> Currently learning
              </p>
              <ul className="flex flex-wrap gap-2">
                {learningNow.map((item) => (
                  <li key={item} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <a href="#exploring" className="inline-flex shrink-0 items-center gap-2 text-sm text-primary hover:underline">
              See my learning journey <ArrowRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
