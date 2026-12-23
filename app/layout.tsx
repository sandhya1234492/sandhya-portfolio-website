import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Sora, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

export const metadata: Metadata = {
  title: 'Sandhya | Aspiring Full-Stack Developer',
  description:
    'Portfolio of Sandhya, a BCA student at SSMS BCA College, Athani and aspiring Full-Stack Developer. Explore skills, internship experience at Nighan2 Labs and projects built with React, Node.js, Express, MySQL and MongoDB.',
  keywords: ['Sandhya', 'Full-Stack Developer', 'BCA', 'Portfolio', 'React', 'Node.js', 'MERN', 'Athani'],
  generator: 'v0.app',
  openGraph: {
    title: 'Sandhya | Aspiring Full-Stack Developer',
    description: 'BCA student and aspiring Full-Stack Developer building web applications.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0f1f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${jetbrains.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
