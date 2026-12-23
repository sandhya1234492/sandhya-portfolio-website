import Image from 'next/image'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { floatingTech, siteConfig } from '@/lib/site-config'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { ResumeDownloadLink } from './resume-download-link'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-6">
          <p className="animate-in fade-in slide-in-from-bottom-4 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 font-mono text-xs text-muted-foreground duration-700">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Open to internships & entry-level roles
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-6 flex flex-col gap-3 duration-700 [animation-delay:120ms] [animation-fill-mode:both]">
            <p className="text-xl text-muted-foreground md:text-2xl">
              Hello, I&apos;m <span className="font-semibold text-foreground">Sandhya</span>.
            </p>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Aspiring <span className="text-gradient">Full-Stack</span> Developer.
            </h1>
          </div>

          <p className="animate-in fade-in slide-in-from-bottom-6 max-w-xl text-pretty leading-relaxed text-muted-foreground duration-700 [animation-delay:240ms] [animation-fill-mode:both] md:text-lg">
            I&apos;m a passionate BCA student and aspiring software developer who enjoys building web applications,
            exploring new technologies and solving problems through code.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-6 flex flex-wrap items-center gap-3 duration-700 [animation-delay:360ms] [animation-fill-mode:both]">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 font-medium text-accent-foreground shadow-lg shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <ResumeDownloadLink className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-6 py-3 font-medium transition-colors hover:border-primary/60 hover:bg-secondary">
              <Download className="size-4" />
              Download Resume
            </ResumeDownloadLink>
          </div>

          <div className="animate-in fade-in flex items-center gap-5 pt-2 text-muted-foreground duration-700 [animation-delay:480ms] [animation-fill-mode:both]">
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin className="size-4 text-primary" /> Athani, Karnataka
            </span>
            <span aria-hidden="true" className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sandhya on LinkedIn (opens in a new tab)"
                className="flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/60 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:text-primary hover:shadow-lg hover:shadow-glow"
              >
                <LinkedInIcon className="size-5" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sandhya on GitHub (opens in a new tab)"
                className="flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/60 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:text-foreground hover:shadow-lg hover:shadow-glow"
              >
                <GitHubIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <ProfileFrame />
      </div>
    </section>
  )
}

function ProfileFrame() {
  return (
    <div className="animate-in fade-in zoom-in-95 relative mx-auto aspect-square w-full max-w-sm duration-1000 [animation-delay:200ms] [animation-fill-mode:both]">
      <div aria-hidden="true" className="absolute inset-6 rounded-full bg-brand-gradient opacity-40 blur-3xl" />
      <div className="absolute inset-8 rounded-[2.5rem] p-[3px]">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[2.5rem]">
          <div className="animate-spin-slow absolute inset-[-40%] [background:conic-gradient(from_0deg,var(--primary),var(--accent),transparent_55%,var(--primary))]" />
        </div>
        <div className="relative size-full overflow-hidden rounded-[calc(2.5rem-3px)] bg-card">
          {siteConfig.profilePhoto ? (
            <Image
              src={siteConfig.profilePhoto}
              alt="Portrait of Sandhya Ullagaddi in a dark blazer"
              fill
              priority
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover object-[50%_20%]"
            />
          ) : (
            <div
              role="img"
              aria-label="Sandhya"
              className="flex size-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_30%_20%,var(--secondary),var(--card))]"
            >
              <span className="text-gradient text-8xl font-bold">S</span>
              <span className="font-mono text-xs text-muted-foreground">sandhya.dev</span>
            </div>
          )}
        </div>
      </div>

      {floatingTech.map((tech) => (
        <div
          key={tech.name}
          className={`glass animate-float absolute flex size-14 items-center justify-center rounded-2xl shadow-xl ${tech.className}`}
          style={{ animationDelay: tech.delay }}
        >
          <img src={tech.icon || '/placeholder.svg'} alt={tech.name} width={28} height={28} loading="lazy" className="size-7" />
        </div>
      ))}

      <div className="glass absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 font-mono text-xs">
        <span className="text-primary">{'>'}</span> building with MERN
        <span className="inline-block h-3.5 w-1.5 animate-pulse bg-primary" />
      </div>
    </div>
  )
}
