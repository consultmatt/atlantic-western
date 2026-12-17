import type { MetadataRoute } from 'next'
import { transactions } from '@/lib/transactions'

const baseUrl = 'https://atlantic-western.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/about',
    '/contact',
    '/experience',
    '/offerings',
    '/team',
    '/news',
    '/asset-management',
    '/property-management',
    '/leasing',
    '/receiverships',
    '/finance-advisory-services',
    '/commercial-land-brokerage',
    '/equestrian-polo',
    '/equestrian-polo-agricultural-land',
    '/florida-commercial-development-land',
    '/florida-office-industrial',
    '/florida-retail',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))

  const transactionPages = transactions.map((t) => ({
    url: `${baseUrl}/experience/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...transactionPages]
}
