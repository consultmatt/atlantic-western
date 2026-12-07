import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const baseUrl = 'https://atlantic-western.com'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Atlantic Western | Real Estate Investment Banking & Advisory',
    template: '%s | Atlantic Western',
  },
  description:
    'Since 1983, Atlantic Western has delivered boutique real estate investment banking, advisory and brokerage services across Florida — with unmatched expertise in Wellington equestrian, polo, and land development.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'Atlantic Western',
    title: 'Atlantic Western | Real Estate Investment Banking & Advisory',
    description:
      'Since 1983, Atlantic Western has delivered boutique real estate investment banking, advisory and brokerage services across Florida — with unmatched expertise in Wellington equestrian, polo, and land development.',
    images: [
      {
        url: '/images/aw-logo-navy.png',
        width: 1200,
        height: 630,
        alt: 'Atlantic Western',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlantic Western | Real Estate Investment Banking & Advisory',
    description:
      'Since 1983, Atlantic Western has delivered boutique real estate investment banking, advisory and brokerage services across Florida.',
    images: ['/images/aw-logo-navy.png'],
  },
  generator: 'v0.app',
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
  colorScheme: 'light',
  themeColor: '#20304d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="antialiased font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2JFZH558F5"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2JFZH558F5');
          `}
        </Script>
      </body>
    </html>
  )
}
