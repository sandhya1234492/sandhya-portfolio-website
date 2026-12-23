import { siteConfig } from '@/lib/site-config'
import { GitHubIcon, LinkedInIcon } from './brand-icons'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        <p className="text-sm text-muted-foreground">
          Designed &amp; Built with Passion by <span className="text-foreground">Sandhya</span>.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-primary"
          >
            <LinkedInIcon className="size-5" />
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-foreground"
          >
            <GitHubIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
