import { GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="education" title="Education" />
      <Reveal className="mt-12">
        <div className="glass relative flex flex-col gap-6 overflow-hidden rounded-3xl p-8 md:flex-row md:items-center md:p-10">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-accent-foreground">
            <GraduationCap className="size-8" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="text-balance text-2xl font-semibold">Bachelor of Computer Applications (BCA)</h3>
            <p className="text-lg text-primary">SSMS BCA College, Athani</p>
            <p className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" /> Athani, Karnataka
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
