import { Binary, Brain, Cloud, Code2, Atom, GitBranch, Puzzle } from 'lucide-react'
import { exploring } from '@/lib/site-config'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const icons = [Binary, Puzzle, Code2, Atom, Cloud, Brain, GitBranch]

export function Exploring() {
  return (
    <section id="exploring" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="learning journey"
          title="Currently Exploring"
          description="Areas I'm actively studying to grow into a well-rounded software developer."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {exploring.map((item, i) => {
            const Icon = icons[i]
            return (
              <Reveal as="li" key={item.title} delay={(i % 4) * 80} className={i === 0 ? 'lg:col-span-2' : undefined}>
                <div className="glass group flex h-full flex-col gap-4 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-brand-gradient group-hover:text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
