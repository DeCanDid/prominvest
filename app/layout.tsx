import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'PROMINVEST | Industrial Solutions & Defense',
  description: 'PROMINVEST - A diversified industrial conglomerate providing innovative solutions in defense, construction, agriculture, oil & gas, and environmental technologies.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/images/promivest_logo.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/images/promivest_logo.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: 'images/promivest_logo.jpeg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/images/promivest_logo.jpeg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f6f3' },
    { media: '(prefers-color-scheme: dark)', color: '#2d2d2d' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-background text-foreground">
        <Navigation />
        {children}
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
