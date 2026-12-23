import { Mail } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { Reveal } from './reveal'

const channels = [
  {
    label: 'LinkedIn',
    handle: 'Let’s connect professionally',
    href: siteConfig.linkedin,
    cta: 'Connect on LinkedIn',
    Icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'GitHub',
    handle: 'Browse my code & projects',
    href: siteConfig.github,
    cta: 'View GitHub',
    Icon: GitHubIcon,
    external: true,
  },
  {
    label: 'Email',
    handle: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    cta: 'Send Me an Email',
    Icon: Mail,
    external: false,
  },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient p-px">
          <div className="flex flex-col gap-10 rounded-[calc(2rem-1px)] bg-card px-6 py-12 md:px-12 md:py-16">
            <div className="flex max-w-2xl flex-col gap-4">
              <p className="font-mono text-sm text-primary">
                <span className="text-accent">{'<'}</span>contact<span className="text-accent">{' />'}</span>
              </p>
              <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                Let&apos;s build something <span className="text-gradient">together</span>.
              </h2>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                I&apos;m open to internship and entry-level opportunities, collaborations and conversations about web
                development. Reach out through any of the channels below.
              </p>
            </div>

            <ul className="grid gap-4 md:grid-cols-3">
              {channels.map(({ label, handle, href, cta, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex h-full flex-col gap-6 rounded-2xl border border-border bg-secondary/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl hover:shadow-glow"
                  >
                    <span className="flex size-12 items-center justify-center rounded-xl bg-background text-foreground transition-colors group-hover:bg-brand-gradient group-hover:text-accent-foreground">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold">{label}</p>
                      <p className="mt-1 break-all text-sm text-muted-foreground">{handle}</p>
                    </div>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
                      {cta}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        {'→'}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
