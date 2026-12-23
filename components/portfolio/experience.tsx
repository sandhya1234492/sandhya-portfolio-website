import { Briefcase, CheckCircle2 } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const highlights = [
  'Gained practical experience in full-stack development.',
  'Worked with frontend and backend technologies.',
  'Practiced API integration and database operations.',
  'Improved problem-solving and teamwork skills.',
  'Learned real-world software development workflows.',
]

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="experience" title="Internship experience" />

      <ol className="relative mt-12 border-l border-border pl-8 md:ml-4 md:pl-12">
        <Reveal as="li" className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[3.05rem] top-1 flex size-10 items-center justify-center rounded-full bg-brand-gradient text-accent-foreground ring-8 ring-background md:-left-[4.3rem]"
          >
            <Briefcase className="size-4" />
          </span>

          <div className="glass rounded-3xl p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-xl font-semibold">Full-Stack Web Development Intern</h3>
                <p className="mt-1 text-primary">Nighan2 Labs Pvt Ltd</p>
              </div>
              <span className="w-fit rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                May 2025 – April 2026
              </span>
            </div>

            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </ol>
    </section>
  )
}
