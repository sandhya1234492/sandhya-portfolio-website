'use client'

import type { MouseEvent, ReactNode } from 'react'
import { siteConfig } from '@/lib/site-config'

type ResumeDownloadLinkProps = {
  className?: string
  children: ReactNode
}

export function ResumeDownloadLink({ className, children }: ResumeDownloadLinkProps) {
  // Fetching the file and saving it as a blob avoids navigating to the file URL,
  // which protected preview environments intercept with an authorization page.
  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    try {
      const response = await fetch(siteConfig.resume, { credentials: 'same-origin' })
      if (!response.ok) throw new Error(`Resume request failed: ${response.status}`)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = siteConfig.resumeFileName
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
    } catch {
      window.location.href = siteConfig.resume
    }
  }

  return (
    <a
      href={siteConfig.resume}
      download={siteConfig.resumeFileName}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  )
}
