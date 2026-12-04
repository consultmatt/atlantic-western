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

export const offerings = [
  {
    slug: 'equestrian-polo-agricultural-land',
    title: 'Equestrian, Polo & Agricultural Land',
    href: '/equestrian-polo-agricultural-land',
    image: '/images/asset-equestrian.png',
    imageAlt: 'Equestrian estate in Wellington',
    description: 'Equine estates, polo facilities, and agricultural land throughout Wellington and South Florida.',
    intro: 'A selection of equestrian, polo, and agricultural properties Atlantic Western has represented.',
    listings: [
      {
        name: 'Windsome Farms',
        address: 'Wellington, FL',
        description: '80-acre equestrian complex with polo fields, barns, and residences.',
        salePrice: '$17,450,000',
        status: 'Sold',
      },
      {
        name: 'Travieso Polo Farm',
        address: 'Wellington, FL',
        description: 'Polo facility with multiple fields and supporting infrastructure.',
        status: 'Sold',
      },
      {
        name: 'Villa Gubbio',
        address: 'Palm Beach Polo, Wellington, FL',
        description: 'Equestrian estate with residence and polo facilities.',
        status: 'Sold',
      },
    ],
  },
  {
    slug: 'florida-office-industrial',
    title: 'Florida Office & Industrial',
    href: '/florida-office-industrial',
    image: '/images/asset-office.png',
    imageAlt: 'Office building',
    description: 'Class A and value-add office, flex, and industrial assets across South and Central Florida.',
    intro: 'Representative office, flex, and industrial assets marketed for sale and lease.',
    listings: [
      {
        name: 'Pompano Industrial Complex',
        address: '601 NW 12th Ave, Pompano Beach, FL',
        description: 'Three contiguous industrial buildings totaling 76,764 SF.',
        salePrice: '$5,500,000',
        leaseRate: '$5.50 PSF NNN',
        status: 'Off Market',
      },
      {
        name: 'Bank of America Office',
        address: 'West Palm Beach, FL',
        description: 'Class A office building.',
        status: 'Sold',
      },
      {
        name: 'Lennar Corporate Center',
        address: 'Palm Beach County, FL',
        description: 'Corporate office campus.',
        status: 'Sold',
      },
    ],
  },
  {
    slug: 'florida-retail',
    title: 'Florida Retail',
    href: '/florida-retail',
    image: '/images/asset-retail.png',
    imageAlt: 'Retail center',
    description: 'Anchored retail centers, net lease, and value-add retail opportunities throughout Florida.',
    intro: 'Retail and net lease assets Atlantic Western has represented.',
    listings: [
      {
        name: 'Hillsboro Square',
        address: 'Deerfield Beach, FL',
        description: 'Anchored retail center.',
        status: 'Sold',
      },
      {
        name: 'Worth Plaza',
        address: 'Palm Beach County, FL',
        description: 'Neighborhood retail center.',
        status: 'Sold',
      },
    ],
  },
  {
    slug: 'florida-commercial-development-land',
    title: 'Commercial & Development Land',
    href: '/florida-commercial-development-land',
    image: '/images/asset-land.png',
    imageAlt: 'Development land',
    description: 'Development land and commercial sites ready for acquisition or entitlement.',
    intro: 'Development land and commercial sites Atlantic Western has advised on.',
    listings: [
      {
        name: '225 Acres Development Land',
        address: 'Palm Beach County, FL',
        description: 'Development land opportunity.',
        status: 'Sold',
      },
      {
        name: 'Wellington Development Land',
        address: 'Wellington, FL',
        description: 'Development tract in Wellington.',
        status: 'Sold',
      },
    ],
  },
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
