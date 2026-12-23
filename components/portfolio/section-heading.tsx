import { Reveal } from './reveal'

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-sm text-primary">
        <span className="text-accent">{'<'}</span>
        {eyebrow}
        <span className="text-accent">{' />'}</span>
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {description && <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>}
    </Reveal>
  )
}
