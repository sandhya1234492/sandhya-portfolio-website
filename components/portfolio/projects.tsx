import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { projects } from '@/lib/site-config'
import { GitHubIcon } from './brand-icons'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="projects"
        title="Things I've built"
        description="Projects where I applied what I learned — from database-backed web apps to machine learning experiments."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal as="article" key={project.title} delay={(i % 2) * 100}>
            <div className="group relative h-full rounded-3xl bg-border p-px transition-all duration-500 hover:bg-brand-gradient hover:shadow-2xl hover:shadow-glow">
              <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-card">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={`Screenshot preview of ${project.title}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-70" />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-primary">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex gap-3 pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/60 px-4 py-2 text-sm font-medium transition-colors hover:border-primary/60"
                    >
                      <GitHubIcon className="size-4" /> GitHub
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-gradient px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
