import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vj548.github.io'),
  title: 'Vijay D | AI Engineer',
  description: 'Building the Future with AI — Interactive Portfolio',
  openGraph: {
    title: 'Vijay D | AI Engineer',
    description: 'Building the Future with AI — Interactive Portfolio',
    type: 'website',
    locale: 'en_US',
    url: 'https://vj548.github.io/Mportfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vijay D | AI Engineer',
    description: 'Building the Future with AI — Interactive Portfolio',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/Mportfolio/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
