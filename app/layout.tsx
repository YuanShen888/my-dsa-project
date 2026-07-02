import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://joshuaroboticprojects.com'),
  title: 'Joshua — Robotic Projects | joshuaroboticprojects.com',
  description:
    'Robotics engineer building autonomous systems, robotic arms, rovers, and custom hardware. Explore selected projects and experience.',
  generator: 'v0.app',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: 'https://joshuaroboticprojects.com',
    title: 'Joshua — Robotic Projects',
    description:
      'Robotics engineer building autonomous systems, robotic arms, rovers, and custom hardware.',
    siteName: 'joshuaroboticprojects.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joshua — Robotic Projects',
    description:
      'Robotics engineer building autonomous systems, robotic arms, rovers, and custom hardware.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b1220',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
