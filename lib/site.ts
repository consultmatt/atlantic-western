export const site = {
  name: 'Atlantic Western',
  legalName: 'The Atlantic Western Companies',
  tagline: 'Large firm expertise. Boutique focus.',
  established: 1983,
  contact: {
    addressLine1: '3500 Fairlane Farms Road, Suite 9',
    addressLine2: 'Wellington, FL 33414',
    email: 'bscherer@atlantic-western.com',
    phone: '(561) 832-3400',
    phoneHref: '+15618323400',
    fax: '(561) 832-3111',
  },
}

export const services = [
  {
    slug: 'equestrian-polo-properties',
    title: 'Equestrian & Polo Properties',
    summary: 'The longest continuous equestrian and polo brokerage in Wellington, specializing in equine estates, polo facilities and agricultural land.',
    href: '/equestrian-polo',
  },
  {
    slug: 'asset-management',
    title: 'Asset Management',
    summary: 'Institutional-grade oversight that protects and grows value across portfolios and individual assets.',
    href: '/asset-management',
  },
  {
    slug: 'property-management',
    title: 'Property Management',
    summary: 'Hands-on management, construction oversight and lease administration.',
    href: '/property-management',
  },
  {
    slug: 'receiverships',
    title: 'Commercial Receiverships',
    summary: 'Court-appointed receivership services trusted by lenders and the judiciary.',
    href: '/receiverships',
  },
  {
    slug: 'leasing',
    title: 'Leasing',
    summary: 'Strategic leasing programs that drive occupancy and net operating income.',
    href: '/leasing',
  },
  {
    slug: 'finance-advisory',
    title: 'Finance & Advisory',
    summary: 'Debt and equity origination, recapitalizations, and valuation advisory.',
    href: '/finance-advisory-services',
  },
  {
    slug: 'investment-land-services',
    title: 'Investment & Land Services',
    summary: 'Entitlement, repositioning, acquisition and disposition of development land.',
    href: '/land-services',
  },
]

export const servicesNav = services.map((s) => ({
  label: s.title,
  href: 'href' in s && s.href ? s.href : `/services#${s.slug}`,
}))

export const offeringsNav = [
  { label: 'Equestrian, Polo & Agricultural Land', href: '/equestrian-polo-agricultural-land' },
  { label: 'Florida Office & Industrial', href: '/florida-office-industrial' },
  { label: 'Florida Retail', href: '/florida-retail' },
  { label: 'Commercial & Development Land', href: '/florida-commercial-development-land' },
]

export const mainNav = [
  { label: 'Services', href: '/services', children: servicesNav },
  { label: 'Experience', href: '/experience' },
  { label: 'Offerings', href: '/offerings', children: offeringsNav },
  { label: 'Team', href: '/team' },
  { label: 'News', href: '/news' },
]

export const team = [
  {
    name: 'Brian Scherer',
    role: 'Principal',
    bio: 'Founder and principal with over 35 years of Florida real estate experience specializing in equestrian, land, and commercial transactions.',
    image: '/images/team-brian-scherer.png',
  },
]

export const news = []
