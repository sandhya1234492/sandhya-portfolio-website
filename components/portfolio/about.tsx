import { Briefcase, GraduationCap, MapPin, Target } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const facts = [
  { icon: MapPin, label: 'Based in', value: 'Athani, Karnataka' },
  { icon: GraduationCap, label: 'Studying', value: 'BCA, SSMS BCA College' },
  { icon: Briefcase, label: 'Internship', value: 'Nighan2 Labs Pvt Ltd' },
  { icon: Target, label: 'Focus', value: 'Full-Stack Web Development' },
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="about" title="A developer in the making, learning by building." />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="glass flex flex-col gap-5 rounded-3xl p-8 leading-relaxed text-muted-foreground md:p-10">
          <p className="text-lg text-foreground">
            I&apos;m Sandhya, from Athani, currently pursuing BCA at SSMS BCA College, Athani.
          </p>
          <p>
            I am passionate about <span className="text-foreground">Full-Stack Web Development</span> and continuously
            improving my programming, problem-solving and technical skills.
          </p>
          <p>
            I have gained practical development experience through my internship at{' '}
            <span className="text-foreground">Nighan2 Labs Pvt Ltd</span>.
          </p>
          <p>
            My goal is to build a successful career in the IT industry and contribute to real-world software projects.
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {facts.map((fact, i) => (
            <Reveal as="li" key={fact.label} delay={i * 80}>
              <div className="glass group flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-primary/40">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-brand-gradient group-hover:text-accent-foreground">
                  <fact.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{fact.label}</p>
                  <p className="font-medium">{fact.value}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
