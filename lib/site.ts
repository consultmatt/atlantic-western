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
    summary:
      'The longest continuous equestrian and polo brokerage in Wellington, specializing in equine estates, polo facilities and agricultural land.',
    href: '/equestrian-polo',
  },
  {
    slug: 'asset-management',
    title: 'Asset Management',
    summary:
      'Institutional-grade oversight that protects and grows value across portfolios and individual assets — from business planning and budgeting to disposition strategy.',
    href: '/asset-management',
  },
  {
    slug: 'property-management',
    title: 'Property Management',
    summary:
      'Hands-on management, construction oversight and lease administration that stabilizes and repositions sub-performing commercial real estate.',
    href: '/property-management',
  },
  {
    slug: 'receiverships',
    title: 'Commercial Receiverships',
    summary:
      'Court-appointed receivership services trusted by lenders and the judiciary to recover, stabilize and remediate distressed assets during litigation.',
    href: '/receiverships',
  },
  {
    slug: 'leasing',
    title: 'Leasing',
    summary:
      'Strategic leasing programs that drive occupancy and net operating income across office, retail and industrial assets.',
    href: '/leasing',
  },
  {
    slug: 'finance-advisory',
    title: 'Finance & Advisory',
    summary:
      'Debt and equity origination, recapitalizations, loan workouts and valuation advisory backed by decades of investment banking experience.',
    href: '/finance-advisory-services',
  },
  {
    slug: 'commercial-land-brokerage',
    title: 'Commercial and Land Brokerage Services',
    summary:
      'Entitlement, repositioning, acquisition and disposition of development land — a signature discipline with more than $800M in assignments to date.',
    href: '/commercial-land-brokerage',
  },
]

export const servicesNav = services.map((s) => ({
  label: s.title,
  href: 'href' in s && s.href ? s.href : `/services#${s.slug}`,
}))

export const offeringsNav = [
  {
    label: 'Equestrian, Polo & Agricultural Land',
    href: '/equestrian-polo-agricultural-land',
  },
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

export type NewsSection = {
  heading?: string
  paragraphs: string[]
}

export type NewsTable = {
  caption?: string
  columns: string[]
  rows: string[][]
}

export type NewsItem = {
  slug: string
  title: string
  category: 'Land Report' | 'Press Release' | 'Media' | 'Firm News'
  date: string
  excerpt: string
  body: string[]
  featured?: boolean
  sourceUrl?: string
  sourceName?: string
  pdfUrl?: string
  subtitle?: string
  sections?: NewsSection[]
  table?: NewsTable
}

export const news: NewsItem[] = [
  {
    slug: 'land-report-march-2026',
    title: 'The Land Report: Wellington Equestrian Market Slows',
    category: 'Media',
    date: 'March 16, 2026',
    featured: true,
    sourceName: 'The Land Report',
    sourceUrl: 'https://landreport.com/wellington-equestrian-estates-record-prices',
    excerpt:
      'The Land Report features Atlantic Western president Brad Scherer on the cooling Wellington equestrian market, where steady record pricing paired with lower transaction volume is opening a window for selective, well-represented buyers.',
    body: [
      'The Land Report profiled the Wellington equestrian market in a feature drawing on Atlantic Western\u2019s most recent Wellington Land Report and extensive comments from firm president Brad Scherer. After surging during the pandemic, the market has slowed in transaction volume while pricing has held at record levels \u2014 a combination the article frames as a potential buying opportunity.',
      'Roughly 28 Wellington equestrian land transactions closed in the 12 months through September 2025, about 30 percent fewer than the prior period and the lowest count since 2018\u201319. Even so, price per acre held near $844,000, up slightly year over year and well above the roughly $692,000 per acre seen three years earlier.',
      'Scherer told The Land Report that much of the earlier appreciation and volume came as the market benefited from COVID-era migration, which \u201cfrontloaded years of absorption into a very short period of time\u201d and pulled forward buyers who might otherwise have purchased later. Pricing remains strong with fewer deals occurring, he noted, giving careful, well-represented buyers better negotiating leverage than they have had in years, with asking prices already easing slightly.',
      'The feature also highlighted the Ocala/Marion County market anchored by the World Equestrian Center, where Scherer said land values have outperformed nearly every market he studies. The open question, he added, is whether those historically high values can hold as transaction volume slows. Read the full feature at landreport.com, and subscribe to our newsletter to receive future editions of the Wellington Land Report.',
    ],
  },
  {
    slug: 'wellington-land-report-2026',
    title: 'The Wellington Land Report – 2026',
    category: 'Land Report',
    date: '2026',
    pdfUrl: '/reports/2026-wellington-land-report.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation · Brad Scherer, President · 2026',
    excerpt:
      '2026 Equestrian Land Summary: "Is Our Market Recession Resistant?" Now in our 46th year, Atlantic Western continues to be one of South Florida\'s leading brokers in significant agricultural, equestrian and development land transactions.',
    body: [
      'Now in our 46th year, Atlantic Western continues to be one of South Florida\'s leading brokers in significant agricultural, equestrian and development land transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish The Wellington Land Report. In this edition, we highlight real estate transactions and trends that have occurred in the last 12 months ending September 2026 in both Wellington as well as other important equestrian areas and markets.',
    ],
  },

  {
    slug: 'wellington-land-report-november-2025',
    title: 'The Wellington Land Report \u2013 2025',
    category: 'Land Report',
    date: '2025',
    pdfUrl: '/reports/2025-Wellington-Land-Report.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 November 2025 \u00b7 Volume XIX',
    excerpt:
      '2025 Equestrian Land Summary: \u201cReversion to the Mean\u2026A Buyer\u2019s Market?\u201d Our latest report finds the lowest annual sales volume since 2018\u201319 paired with the highest average pricing in Wellington\u2019s history, and a 41% jump in listing inventory that points toward improving buyer leverage.',
    body: [
      'Celebrating its 45th year, Atlantic Western remains one of South Florida\u2019s leading brokers in significant agricultural, equestrian and development land transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish The Wellington Land Report. In this edition, we highlight Wellington area real estate transactions and trends that have occurred in the last 12 months ending September 2025.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2021\u20132025',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2021\u20132022', '$641,000,000', '$692,000', '931 acres'],
        ['2022\u20132023', '$314,000,000', '$703,000', '314 acres'],
        ['2023\u20132024', '$220,310,000', '$842,000', '240 acres'],
        ['2024\u20132025', '$135,750,000', '$844,000', '167 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our last year\u2019s 2024 Land Report titled \u201cPrice Your Assets Right\u201d expressed concerns over declines in transactional sales volume vs. higher pricing and we forecasted increased listing supply could lead to a continued slowdown in sales volumes.',
          'Based on current data, these predictions appear accurate, illustrated by the lowest number of annual sales since 2018-19 yet at continued high pricing. In the past 12 months only 28 major Wellington equestrian land transactions were recorded comprising only 167 acres, and $135,750,000 in total sales reflecting an astounding average improved property price of $844,000 p/ac. This equates to another 30% reduction in total acres sold since last year, yet at the highest average pricing ever recorded in Wellington\u2019s history.',
          'Meanwhile, in the past 12 months, listing inventory has increased another 41%, now totaling 60+ listings/700+ acres, suggesting as much as a 3-4 year supply based on recent sales volume; many of which listings remain unsold since last year. And for the first time in many years while average sales pricing has not declined, average asking prices declined by 6%.',
          'We believe these softening metrics point to an inflection point where buyers may soon have improved negotiating leverage, and where motivated sellers and their agents will need to be focused on offering greater values to attract selective buyers.',
        ],
      },
      {
        heading: 'Macro-Trends & Market Forecast',
        paragraphs: [
          'In our view, the entire US real estate market and particularly S. Florida is currently experiencing a \u201csoft\u201d recession; particularly when compared to the 2020-21 anomalies created by Covid migration which front-loaded and compressed years of normalized absorption with an unprecedented pricing spike.',
          'A hangover effect and pricing pressure in those markets that experienced the most demand, combined with an interest rate shock in borrowing costs (as well as insurance premiums & operating costs) have expectedly reduced sales volume across most real estate markets and asset classes.',
          'And as The S. Florida Business Journal reports, nowhere is this imbalance currently greater than in S. Florida where as of 3Q 2025 the tri-county Miami-Palm Beach markets have almost 200% more sellers than buyers; where most economists define a buyer\u2019s market when this difference is only 10%.',
          'It remains to be seen if these metrics will translate into lower sales prices vs. values. As the economist Philip Grant quotes: \u201cIt is often easier to know the cost of something than its value\u201d: hence our report\u2019s current title \u201cReversion to the Mean\u2026. A Buyer\u2019s Market?\u201d',
          'As discussed in our last report, ongoing development pressure to entitle lands near or in Wellington\u2019s unique equestrian and \u201crural\u201d lifestyle areas remain concerns.',
          'In addition to the recently approved Wellington North and South Developments, Pulte\u2019s planned development at 120th & Lake Worth Rd., and pending modified applications for the 80 acre Isla Carroll property, additional new applications may soon be also seeking denser residential entitlements inside Wellington\u2019s Equestrian Preserve Area including in portions of Section 27 along 120th Ave S. and on the Big Blue Tree Farm on Flying Cow Rd.; which if approved could meaningfully alter the historically \u201cprotected\u201d equestrian zoning and land uses and in our view significantly impact synergistic equestrian value premiums.',
          'Separately, the southern expansion of the WEF horse show complex (now under construction) and re-location of critical show operations south of the current complex may have material impacts on traffic patterns and could well affect equestrian properties whose values have historically been linked to proximate and convenient access points.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South & Mallet Hill',
        paragraphs: [
          'Sales within Wellington\u2019s most exclusive equestrian communities remain slow. During the current survey period only 1 major transaction occurred at $3.8mm p/ac representing a substantial increase in pricing from the previous year\u2019s averages.',
          'At present 5 properties are listed for sale in these sections at average listed pricing of $3,000,000 p/ac; reflecting a 35% increase from last year.',
        ],
      },
      {
        heading: 'Southfields / Sections 21 & 22',
        paragraphs: [
          'This area contains a high concentration of trophy polo & equestrian developments including the USPA\u2019s National Polo Center (NPC), Grand Champions Polo Club, Global Dressage, Crab Orchard, Lassergut, Deeridge Farm and Isla Carroll.',
          'During the current survey period, this section reported only 2 improved sales; the most notable of which was Atlantic Western\u2019s successful sale of the 42 acre Palm Beach Equine Sports Complex, Wellington\u2019s largest equestrian sale executed in 2025.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Wellington\u2019s premier equestrian smaller lot alternative offers homes and stables within close proximity to the existing showgrounds.',
          'In the past 12 months, 8 Saddle Trail improved sales were recorded at an average of $1.455mm p/ac, reflecting a 7% decrease in sales prices from last year.',
          'Currently, 11 improved properties are listed for sale in this section at an average list price of $2,305,000 p/ac; a similar average asking price point from our last report.',
          'It is too soon to forecast what impact WEF\u2019s southern relocation/expansion will have on Saddle Trail values (if any), but we are advising buyers and sellers in Saddle Trail to carefully underwrite and handicap this outcome.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'In the past 12 months, this gated equestrian and residential community continued to record healthy sales at average improved vs. raw land pricing of $975k and $610k p/ac respectively, reflecting static pricing on improved properties but a large increase in raw land values from last year.',
          'Currently 7 major properties are listed for sale in this section at average asking prices of $1,363,000 p/ac, reflecting a fairly rich bid/ask spread of 140%.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past 12 months, only 2 improved sales occurred in this area at $1mm p/ac and $200k p/ac respectively; a significant decrease in pricing from last year.',
          'Currently, 3 improved tracts remain listed for sale at an average asking price of $1,400,000; a 20% decrease in average listing price over last year and still at an expensive bid/ask spread of 140%.',
        ],
      },
      {
        heading: 'Section 27',
        paragraphs: [
          'Section 27 is located between 40th & 50th St. and between 120th Ave and 130th Ave. S., with trophy equestrian and polo estates including Skara Glen, Equelus, Iconica, Pepacton/Las Monjitas, Santa Clara, and Patagones Polo complexes.',
          'In the past 12 months, only 1 improved property sold in this area at $528k p/ac. Currently, improved asking prices remain elevated averaging $950k p/ac including the notable 48 acre Pony Express Polo Complex listed for $1mm p/ac; one of the only turn-key polo offerings currently on the market.',
          'As previously mentioned, possible developer interest for higher density development in this section could have a material impact on future values and equestrian land uses, if approved. We recommend equestrian preserve land owners organize effective political resistance to such re-entitlement attempts whenever possible. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Located between 40th & 50th St. and between 130th Ave and 140th Ave. S. and bisected by prestigious South Shore Blvd., during the past 12 months only one sale was executed in the entire Section; a non-listed private treaty sale within the South 40 Polo complex which traded at $406k p/ac; slightly below historical averages.',
          'Currently there are several very strategic offerings for sale in Section 28 including: (i) 6 adjoining parcels totaling 79 acres at an average ask of $529k p/ac which we believe are poised for potential upside as a result of WEF\u2019s southern expansion of the horseshow complex; and (ii) the prestigious 100 acre Iron Spring Farm which is being privately offered for $150,000,000; the highest price ever asked for a private Wellington equestrian farm. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Section 33',
        paragraphs: [
          'Section 33 is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south and is considered the most private non-gated location in Wellington\u2019s Equestrian Preserve due to the absence of \u201ccut-through commuter traffic\u201d.',
          'In the past 12 months, only 2 sales were executed in this Section at an average of $498,000 p/ac, one of which was completed by Atlantic Western.',
          'Currently there are 7 listings for sale in this Section approximating 79 acres total for an average ask of $950k p/ac, for improved property reflecting a very rich 190% bid-ask spread \u2013 the highest bid-ask ratio we have ever recorded.',
        ],
      },
      {
        heading: 'Section 34',
        paragraphs: [
          'Wellington Preserve is one of Wellington\u2019s most exclusive large equestrian and tightly controlled equestrian communities including Valiente Polo, Santa Rita Polo, Pilot Polo, and SD Farms Polo.',
          'In the past 12 months, no sales were executed in this section and active listing inventory was reduced. Call Atlantic Western for off-market availabilities.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'For the past few years, Rustic Ranches, located off Flying Cow Rd. in western Wellington has outperformed all other Wellington sub-markets in percentage appreciation offering a Wellington address at comparable Loxahatchee pricing.',
          'However, in the past 12 months, only 3 sales occurred trading at an average price of $365k p/ac for improved property with no trades executed for unimproved land. Meanwhile there are now over 13 listings for sale at an average of $420,000 p/ac for improved property reflecting a 4 year supply.',
          'Consistent with our theme of reversion to the mean, we are advising serious sellers to price their assets accordingly in order to execute a sale in the current environment.',
          'Also, while not yet formally announced or applied for, the last remaining vacant large tract on Flying Cow (formerly Big Blue Tree Farm) and adjoining lands may soon be seeking development entitlements for urban residential density; which if ultimately approved could have a profound impact on this section of Wellington from a traffic and equestrian lifestyle perspective.',
        ],
      },
      {
        heading: 'Loxahatchee',
        paragraphs: [
          'During this report\u2019s survey period, Loxahatchee\u2019s land market recorded very healthy absorption with over 26 major sales constituting 181 acres at a blended average of $202,000 p/ac ($260,000 p/ac improved vs. $130,000 p/ac unimproved) reflecting a 22% increase in pricing since our last report.',
          'While Loxahatchee is certainly a different market and price point than neighboring Wellington, this sub-market has actually out-performed Wellington for the first time in both sales volume as well as percentage price appreciation due to the relative values offered.',
          'At present there are only 100 acres (of major listings >5 acres) listed for sale (which equates to a 50% reduction in supply from last year) at average asking prices of $374,000 p/ac for improved vs. $214,000 p/ac unimproved which deserves notation given that Loxahatchee\u2019s bid-ask spread on raw land is now greater than improved properties; illustrating a smaller number of large undeveloped parcels remaining available, vs. in many cases, older improved properties that require considerable retrofit costs.',
          'In the past month, Atlantic Western successfully sold one of the higher priced farms in Loxahatchee. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Martin County',
        paragraphs: [
          'In addition to selling a number of large Martin County ranch parcels, for the past 12 years Atlantic Western has also exclusively represented the owners of the Port Mayaca Polo Club, a 200+ acre full-service polo club located less than an hour\u2019s drive from Wellington; offering 20 acre farm parcels that surround this unique polo club.',
          'As of the writing of this report, we sold Port Mayaca\u2019s last remaining farm parcel available and the club is currently over-booked and fully committed for the 2026 season.',
          'Call Atlantic Western for details or go to the Port Mayaca website: www.portmayacapolofarms.com.',
        ],
      },
      {
        heading: 'Hendry County',
        paragraphs: [
          'A sub-market that we have never previously highlighted is Hendry County; and most notably southwesternmost Hendry County, (south and west of Clewiston, south of Immokalee and less than an hour drive west from Wellington and only 1+ hour east of Naples).',
          'Much of this rural and remote area offers an incredible combination of diverse game and unique hunting habitat, improved cattle and developed agricultural farms, some with beautiful oak and cypress hammock landscapes quite unlike other rural South Florida areas.',
          'A considerable portion of this area is tightly controlled by large-legacy land holders with little listing supply available, and demand and supply metrics that appear very similar to our early observations and projections for southern Martin County over 15 years ago.',
          'We forecast this area could experience significant upside in the intermediate term and presents very interesting opportunities for patient land investors that seek rural recreational and/or agricultural land investments.',
          'We have recently worked on several large ranch assignments that recently traded for less than $10,000 p/ac; an acreage price point that is growing ever rarer throughout Florida. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Marion County / Ocala',
        paragraphs: [
          'As Atlantic Western last reported in our 2024 Land Report, in the past 5-7 years the Ocala equestrian land market has experienced robust appreciation and absorption unlike virtually any other similar equestrian agricultural land sub-market in the entire US; in no small part due to the significant investment and operational successes of the World Equestrian Center (WEC) Showgrounds, attracting many Wellington and other equestrian buyers to relative value and less urbanization.',
          'Additionally the explosive growth of both the Villages and other residential communities in southern Marion and Sumter Counties and new industrial distribution development along the Interstate 75 corridor have significantly impacted the supply of what was previously available, and reasonably priced farm lands.',
          'In the past 12 months, Marion County reported over 70 major agricultural land transactions (each exceeding 50 acres) were executed totaling over 28,000 acres and $363,520,000 in sales; of which volume roughly 40% were improved properties and 60% unimproved.',
          'Improved property sales averaged $17,000 p/ac with some exceeding over $150,000 p/ac reflecting a very wide range of improvements, while raw land sales averaged $10,000 p/ac with some exceeding $80,000 p/ac depending on location and proximity to WEC and size; demonstrating the wide and somewhat misleading disparity in average pricing between prime equestrian tracts vs. very large and more remote agricultural tract sales.',
          'These metrics point to a modest decline in volume and price point from previous years particularly for the largest of tracts.',
          'At present there are over 50 listings (>50 acres each) totaling over 11,000 acres at average pricing of $30,000 p/ac with some improved properties priced well above $150,000-$200,000 p/ac.',
          'Marion County, unlike Wellington\u2019s very concentrated equestrian land area, covers a large rural footprint, creating very diverse locational value differentials. As such, using basic land sale averages can be misleading in calculating price vs. values.',
          'While we forecast favorably improving market conditions for select opportunities, we encourage buyers to conduct careful due diligence given the wide differentials in asking vs. sales prices. Call Atlantic Western for interesting off-market farm land opportunities and assistance in buy-side representation.',
        ],
      },
    ],
  },
  {
    slug: 'wellington-land-report-november-2024',
    title: 'The Wellington Land Report \u2013 2024',
    category: 'Land Report',
    date: '2024',
    pdfUrl: '/reports/2024-Wellington-Land-Report-final.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 November 2024 \u00b7 Volume XVIII',
    excerpt:
      '2024 Equestrian Land Summary: \u201cPrice Your Assets Right.\u201d With only 32 major transactions but the highest per-acre pricing ever recorded in Wellington\u2019s history, our report finds supply now searching for demand and advises motivated sellers to price and position their offerings accordingly.',
    body: [
      'With our 44th year in business, Atlantic Western continues as one of South Florida\u2019s leading brokers in significant agricultural, equestrian and development land transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish The Wellington Land Report. In this edition, we highlight Wellington area transactions and trends that have occurred in the last 12 months ending September 2024.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2021\u20132024',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2021\u20132022', '$641,000,000', '$692,000', '926 acres'],
        ['2022\u20132023', '$220,684,000', '$703,000', '314 acres'],
        ['2023\u20132024', '$202,310,000', '$842,000', '240 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our 2023 Land Report pondered whether historic declines in transactional volume suggested a scarcity of demand vs. that of supply, and predicted a continuation of fewer transactions with increased listings.',
          'Based on current data, our forecasts appear accurate illustrating flat transactional volume exposed to ever higher pricing. In the past 12 months only 32 major Wellington equestrian land transactions were recorded comprising 240 acres, and $202,310,000 in sales; reflecting an astounding average p/ac sales price of $841,583, the vast majority of which were improved properties as opposed to vacant land.',
          'This equates to a 29% decline in acres sold since last year, but at an impressive 19% increase in p/ac pricing; the highest average pricing ever recorded in Wellington\u2019s history.',
          'In the past 12 months listing inventory has increased 70% with average asking prices now exceeding $1,000,000 p/ac reflecting a 120% bid/ask spread over the highest ever average sales prices.',
          'Moreover, some of these newest listings are properties seeking even higher prices from what they were recently purchased or in the past 12\u201324 months; an unusual statistic for our market where price trends have historically been influenced more by long term users as opposed to investors seeking quick re-sales.',
          'It remains to be seen if these highest-ever asking prices will be realized by near term sales as supply now appears to be searching for demand; a complete reversal from the incredible demand and volume experienced only 3 years ago.',
          'Of course, when trying to make accurate predictions in these matters, it\u2019s perhaps appropriate to reflect on a recent re-quote by Philip Grant: \u201cGod created economists so that weathermen wouldn\u2019t be the only ones wrong.\u201d',
          'Nevertheless, because of the skimpy transactional volume, we are advising motivated sellers to correctly price and position their offerings to attract what appears to be fewer buyers seeking only the best value opportunities and/or highest quality assets; hence our current report\u2019s title \u201cPrice Your Assets Right.\u201d',
        ],
      },
      {
        heading: 'Macro-Trends & Market Forecast',
        paragraphs: [
          'The S. Florida Business Journal reports that during 2022\u20132023 Florida realized over $40 billion of wealth in-flow to the state, equivalent to almost $5 million per hour. And of the 3000 counties in the entire US, Palm Beach County was ranked first in achieving the most income in-flow in percentage terms during this period.',
          'These incredible statistics have been clearly illustrated by fabulous price increases throughout Palm Beach county, including Wellington.',
          'And as Atlantic Western reported in our 2023 Land Report, these unusual demand \u201cshocks\u201d and correlated price increases predictably reduced transactional volume; which in our view has created somewhat of a short term \u201changover\u201d effect where higher asking prices, higher interest rates, and higher insurance rates are certainly influencing current purchase decisions.',
          'However, we believe these and other short term micro-headwinds including recent uncertainties over the WEF horseshow\u2019s ownership and management (which was just announced to be purchased back by previous WEF affiliates) are temporary, and we remain as bullish as ever on the long-term strength of the S. Florida and particularly Wellington\u2019s real estate market.',
          'From high altitude macro-view, the United States economy remains the most robust in the world, and we believe that continued demand for Florida\u2019s constrained real estate supply, uniquely sustains Florida as one of the best real estate markets in the world.',
        ],
      },
      {
        heading: 'Proposed New Developments',
        paragraphs: [
          'The \u201curbanization\u201d and development trends that continue to impact Wellington\u2019s unique equestrian and \u201crural\u201d lifestyle area are concerns we often repeat. Approved but yet to be completed projects include the recently approved Wellington North and South Developments; Pulte\u2019s newest planned residential development at 120th & Lake Worth Rd.; pending applications for development approvals on 120th Ave. S. for the 80 acre Isla Carroll property; and the Village\u2019s most recent annexation of 124 acres of agricultural lands north of Southern Blvd. just west of Loxahatchee, designed to allow for up to 8 dwelling units per acre.',
          'These projects will all further reduce core equestrian and agricultural land uses; an outcome which we predict could have ironic dual impacts \u2013 further reducing the overall supply of equestrian lands (which may lead to higher prices), while simultaneously impacting those remaining rural/equestrian neighborhoods with significant traffic implications including Pierson Rd., Lake Worth Rd. and Gracida Way.',
          'Wellington\u2019s historically well-balanced nexus between vehicle/roadway access vs. rural equestrian lifestyle with trail access to the equestrian venues will likely all be further challenged by these and other \u201curban\u201d developments. It remains to be seen if these new developments and the increased traffic generated will impact land values; particularly those that offer easy access to the horse show venues.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South & Mallet Hill',
        paragraphs: [
          'Sales within Wellington\u2019s most exclusive equestrian communities remain slow. During the current survey period 4 major transactions occurred at an average of $2.2mm p/ac representing a substantial increase in pricing from the previous year\u2019s averages.',
          'At present only 4 properties are listed for sale in these sections at average listed pricing of $2,300,000 p/ac.',
        ],
      },
      {
        heading: 'Southfields / Sections 21 & 22',
        paragraphs: [
          'This area contains a high concentration of trophy polo & equestrian developments including the USPA\u2019s National Polo Center (NPC), Grand Champions Polo Club, Global Dressage, Crab Orchard, Lassergut, Deeridge Farm and Isla Carroll.',
          'During the current survey period, this section reported only 1 improved sale at $1.2mm p/ac. As further highlighted below, Atlantic Western is offering a most interesting investment opportunity in this section; namely the Palm Beach Equine Sports Complex. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail is Wellington\u2019s premier equestrian smaller lot alternative, offering homes and stables within close proximity to the showgrounds.',
          'In the past 12 months, only 4 Saddle Trail improved sales were recorded at an average of $1.57mm p/ac; none of which were properties south of Greenbriar Blvd.',
          'Currently, 9 improved properties are listed and available for sale in this section (a 100% increase in for sale inventory in the past year) at an average list price of $2,405,000 p/ac; reflecting a similar average asking price point from our last report.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'In the past 12 months, this gated equestrian and residential community recorded only 5 sales at average improved vs. raw land pricing of $945k and $278k p/ac respectively, reflecting a 5% price decline from last year; a second straight annual price decline.',
          'Currently, 12 major properties are listed for sale in this section at average asking prices of $1,244,000 p/ac, reflecting a fairly rich bid/ask spread of 130% given the reduced sales volume.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past 12 months, only 1 improved sale occurred in this area at $1.4mm p/ac.',
          'Currently, 3 improved tracts remain listed for sale at an average p/ac asking price of $1,777,000; a 20% increase in listing price over last year and a bid ask spread of 127%.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Located between 40th & 50th St. and between 130th Ave and 140th Ave. S. and bisected by prestigious South Shore Blvd., during the past 12 months, over $27mm in substantial property sales were executed including where Atlantic Western sold another South 40 Polo farm for $3,400,000. Call Atlantic Western for availabilities.',
        ],
      },
      {
        heading: 'Section 34',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this is one of Wellington\u2019s most exclusive large equestrian and tightly controlled polo communities including Valiente Polo, Santa Rita Polo, Pilot Polo, and SD Farms Polo.',
          'In the past 12 months, only 2 tract sales were executed in this section averaging $928k p/ac vs. $488k p/ac for improved and unimproved lands respectively; strong price increases from last year\u2019s sales.',
          'At present 54 acres of various unimproved tracts are listed for sale in this sub-division at an average ask of $448k p/ac, best reflecting the significant delta between improved and raw land pricing due to increased construction costs. Call Atlantic Western for availabilities.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'For the past few years, Rustic Ranches, located off Flying Cow Rd. in western Wellington, enjoyed robust absorption by offering a Wellington address at comparable Loxahatchee pricing.',
          'In the past 12 months, 7 sales occurred trading at an average price of $371k p/ac for improved property and $243k p/ac for unimproved land.',
          'During 3Q 2024, the Village of Wellington unilaterally closed Flying Cow Road to all vehicular traffic for 3 months, temporarily curtailing convenient access to southern Wellington and the horse show venues. As of October 15, 2024 this road was re-opened but with truck weight restrictions. We advise buyers to carefully underwrite the risk of future road closures and/or limitations in their price and purchase analyses.',
        ],
      },
      {
        heading: 'Select Offering: Palm Beach Equine Sports Complex',
        paragraphs: [
          'Consistent with our focus on the most select opportunities Atlantic Western currently represents the offering of the Palm Beach Equine Sports Complex, located at the SWC of Pierson Rd. and Southfields Dr. in the center of Wellington.',
          'This 42 acre property is improved with equestrian infrastructure that generates significant annual returns with close proximity to the recently approved Wellington North project, NPC/IPC, Deeridge Farms, and the pending development of Isla Carrol. As such, the Palm Beach Equine Sports Complex is situated in what will be the most expensive and tightly controlled real estate corridor in Wellington.',
          'With a strategically advantageous Commercial Rec FLU and current cash flow, it represents a unique \u201ccovered land play\u201d opportunity with above market dividend yield and meaningful re-development upside potential. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Other Notable Land Markets: AG Reserve & South Palm Beach County Rural Tier',
        paragraphs: [
          'Located along the 441 corridor from Lantana Rd. south to Clint Moore Rd., the AG Reserve and Rural Tier contains the largest amount of farm land remaining in central Palm Beach County; much of which is protected by either very low zoning and/or conservation easements that only allow for equestrian and bonafide agricultural uses.',
          'As we reported last year, and despite PB County denying a few new major development applications, continued development pressure and project progress continues along this important corridor including the current residential re-development of the former South Florida Trotting Center and adjoining 90 acres including what was previously the Cypress Polo Club.',
          'Most recently, a significant purchase of over 200 acres has been executed and development is underway creating a major new polo club on 441, converting what was previously row crop land to create a major polo equestrian facility; underscoring Wellington\u2019s continued high demand vs. constrained and inadequate supply of large and available land tracts. Agricultural land values, even when encumbered by restrictive conservation easements are now routinely trading well in excess of $100,000 p/ac, with few remaining for sale.',
        ],
      },
      {
        heading: 'Loxahatchee',
        paragraphs: [
          'During this report\u2019s survey period, Loxahatchee\u2019s land market recorded healthy absorption with over 225 acres sold at a blended average of $166,400 p/ac ($200,000 p/ac improved vs. $130,000 p/ac unimproved). Most notably, several new major polo and equestrian developments are currently underway that we anticipate will attract even more buyers to the area.',
          'At present there are over 250 acres listed for sale at an average asking price of $264,000 p/ac ($321,000 p/ac for improved vs. $216,000 p/ac unimproved) suggesting a very optimistic bid/ask spread of 159%. As we previously forecasted, this sub-market\u2019s historical value proposition (when compared to Wellington pricing), continues to narrow with current higher asking prices as well as increased governmental regulations, permitting and development oversight.',
        ],
      },
      {
        heading: 'Marion County / Ocala',
        paragraphs: [
          'As Atlantic Western last reported in our 2021 Land Report, Ocala area\u2019s rich history of being one of the United States\u2019 most important equestrian land markets continues to prosper from the significant investment and operational successes of the World Equestrian Center Showgrounds, attracting many Wellington and other area equestrian buyers to relative value and less urbanization, generating strong land sale activity.',
          'In the past 12 months over 120 major agricultural land transactions (each exceeding 25 acres) have been executed on over 12,500 acres, with total sales of $314 million, at blended average land pricing of over $25,000 p/ac with some sales exceeding $150,000 p/ac depending on extensive improvements and/or proximity to the WEC horseshow grounds. These metrics demonstrate similar patterns to Wellington, with reduced transaction velocity, but at higher prices.',
          'Decreasing and limited remaining inventory on larger tracts (exceeding 50 acres or more) have materially increased average asking prices to well over $60,000 p/ac, for lands; some with limited to few improvements. In percentage terms to historic averages these metrics continue to be unprecedented.',
        ],
      },
      {
        heading: 'Martin County',
        paragraphs: [
          'In addition to selling a number of Martin County ranch parcels, for the past 10 years Atlantic Western has also exclusively represented the owners of the Port Mayaca Polo Club, a 200+ acre full-service polo club located less than an hour\u2019s drive from Wellington; offering ranch parcels that surround this unique polo club.',
          'Currently we have one ranch parcel listed at Port Mayaca Polo Club; Lot 10, consisting of 20 acres immediately adjacent to the club, track and stick and ball fields. Priced at only $650,000 this is the best polo value on the market. Call Atlantic Western for details or go to the Port Mayaca website: www.portmayacapolofarms.com.',
        ],
      },
    ],
  },
  {
    slug: 'resi-roundup-fort-partners-theory-hp',
    title: 'Resi Roundup: Fort Partners, Theory and Hewlett Packard Bosses Buy, Sell Homes',
    category: 'Media',
    date: '2024',
    excerpt:
      'Coverage of a series of luxury residential deals spanning Surfside to Wellington, with prices ranging from $6.9M to $13M, featuring an Atlantic Western transaction.',
    body: [
      'A residential roundup in the trade press highlighted a series of notable South Florida luxury home deals, with transactions spanning from Surfside to Wellington and prices ranging from $6.9 million to $13 million.',
      'The coverage included a Wellington transaction handled by Atlantic Western, underscoring the firm\u2019s continued role in the region\u2019s highest-value equestrian and residential sales.',
    ],
  },
  {
    slug: 'wellington-land-report-2023',
    title: 'The Wellington Land Report \u2013 2023',
    category: 'Land Report',
    date: '2023',
    pdfUrl: '/reports/2023-Wellington-Land-Report.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 November 2023 \u00b7 Volume XVII',
    excerpt:
      '2023 Equestrian Land Summary: \u201cScarcity: Demand vs. Supply?\u201d With only 31 major transactions but the highest average per-acre pricing ever recorded, our report finds an extremely selective market paying premiums for best-of-class assets amid the fewest available listings on record.',
    body: [
      'Celebrating our 43rd year in business, Atlantic Western remains one of South Florida\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish The Wellington Land Report. In this edition, we highlight large land transactions and trends that have occurred in the last 12 months ending September 2023.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2019\u20132023',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2019\u20132020', '$213,117,000', '$383,000', '556 acres'],
        ['2020\u20132021', '$306,835,000', '$441,000', '695 acres'],
        ['2021\u20132022', '$641,000,000', '$692,000', '926 acres'],
        ['2022\u20132023', '$220,684,000', '$703,000', '314 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our last 2022 report was headlined \u201cIs this Time Different?\u201d wherein we predicted a slowdown in sales volume and questioned if historic price appreciation could be sustained.',
          'In the past year only 31 major Wellington equestrian land transactions were recorded, comprising 314 acres and totaling $220,684,000 in sales; reflecting a 66% decrease in sales and acreage volumes, yet at a 2% increase in overall average p/ac pricing, now at $703,000 p/ac \u2014 the highest ever.',
          'Pricing on improved properties increased 23% to an astounding $954,000 p/ac while prices on the few unimproved land sales fell 31% to $313,000 p/ac.',
          'Our take away from these metrics reflects the market being extremely selective and demonstrating fewer buyers paying premiums for only best-of-class assets, while discounting raw land that is exposed to increased regulatory, permitting and development cost burdens.',
          'Last year\u2019s trends continue with current listing inventory. At the writing of this report, there are now fewer than 30 major Wellington Equestrian properties listed for sale, translating into the fewest number of available properties, with fewer transactions occurring, at the highest asking prices ever, hence this report\u2019s title: \u201cScarcity: Demand vs. Supply?\u201d',
        ],
      },
      {
        heading: 'Macro-Trends & Market Forecast',
        paragraphs: [
          'In last year\u2019s report, we accurately predicted that the combination of higher interest rates, financial market instability and a decline in inventory would result in a material slowdown of transactions which the current numbers prove out.',
          'In the past year, nationwide real estate sales volume across most asset categories has declined as much as 75% due to low inventory, high prices, and higher interest rates.',
          'And while these headwinds are impacting all markets and asset classes in varying degrees, Florida\u2019s real estate market continues to out-perform virtually all others, particularly for the most supply-constrained and barrier to entry markets such as Wellington\u2019s unique Equestrian market.',
          'It remains to be seen what lasting impact a potentially steepening yield curve and higher interest rates \u2014 for longer \u2014 may have on our market, if at all. Economists often like to cite \u201cceteris paribus\u201d in their forecasts (\u201call other variables remaining the same\u201d) which of course is seldom the case.',
          'While we predict the current environment to continue in the near term with fewer transactions and little adjustment to pricing, those leveraged properties most exposed to variable interest rates could certainly increase the supply of listings and perhaps impact pricing on select opportunities.',
        ],
      },
      {
        heading: 'Proposed New Developments',
        paragraphs: [
          'Last year, WEP founder Mark Bellissimo and his partners announced their entitlement applications for impressive commercial and intense residential redevelopment of Wellington\u2019s Global Dressage and the adjoining White Birch polo field properties, as well as the \u201cFirehouse Polo\u201d grounds on S. Shore Blvd., in concert with the possible expansion of the horse show grounds.',
          'For the past year, final plans for these projects evolved and responded to community opposition to the proposed removal of some of these tracts from the protected Equestrian Overlay Zoning District (EOZD) and what would be the corresponding impact of increased development density and intensity.',
          'On November 16, 2023 Wellington Village Council granted the preliminary approval of such projects. It remains to be seen what near term impact these approvals may have on the horse show and dressage operations, as well as future applications to extract other lands from the EOZD.',
          'Irrespectively, these developments\u2019 eventual urbanization, if and when completed, certainly diminishes those portions of Wellington\u2019s limited equestrian lands, and we predict will likely result in higher land prices.',
          'The Village of Wellington government is also considering the possible annexation of 38 parcels comprising over 250 acres of county land north of Southern Blvd. and immediately west of Loxahatchee; which if ultimately approved by referendum vote planned in March 2024 would be the first time Wellington has successfully annexed north of Southern Blvd. Atlantic Western anticipates this annexation would considerably expand residential and commercial entitlement potential to what is currently low density agriculturally orientated uses, and present new development and investment opportunities.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South & Mallet Hill',
        paragraphs: [
          'Sales within Wellington\u2019s most exclusive equestrian communities have slowed. During the current survey period only 1 major transaction occurred at $1,500,000 p/ac representing substantial pricing decline from previous averages.',
          'At present only 5 properties are listed for sale in these sections at average listed pricing of $3,869,000 p/ac; reflecting a 43% increase to last year\u2019s average pricing.',
        ],
      },
      {
        heading: 'Southfields / Sections 21 & 22',
        paragraphs: [
          'Wellington\u2019s original equestrian enclave contains the highest concentration of trophy polo & equestrian developments including the USPA\u2019s National Polo Center (NPC), Grand Champions Polo Club, Global Dressage, PB Equine Sports Complex, Crab Orchard, Lassergut, and Deeridge Farm.',
          'During the current survey period, this section reported only 4 improved sales averaging $1,752,000 p/ac; record pricing for this sub-market.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail is Wellington\u2019s premier equestrian smaller lot alternative, offering homes and stables within close proximity to the showgrounds.',
          'In the past 12 months, only 4 Saddle Trail improved sales were recorded at an average of $1.5mm p/ac; reflecting an annual decline of 75% in sales volume and 6% price decline, respectively.',
          'Currently, only 5 improved properties are listed and available for sale in this section at an average list price of $2,468,000 p/ac; reflecting a 23% increase in asking price since our last report and a 165% bid-ask spread.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'Palm Beach Point has always demonstrated healthy metrics in our previous surveys. In the past 12 months, this gated equestrian and residential community recorded 7 sales. While this volume is a 61% decline from last year, these sales averaged over $1,000,000 p/ac; reflecting another consecutive 20% annual price increase since our last report.',
          'Currently 10 major properties are listed for sale in this section at average asking prices of $1,222,000 p/ac, reflecting a fairly tight 120% bid-ask spread.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past 12 months, only 4 sales occurred in this area averaging $620,000 p/ac, 1 of which was executed by Atlantic Western.',
          'Currently, only two improved tracts remain listed for sale at an average asking price of $1,496,000 p/ac; a very wide, and perhaps unrealistic, bid-ask spread of 240%.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Located between 40th & 50th St. and between 130th Ave and 140th Ave. S. and bisected by prestigious South Shore Blvd., during the past 12 months, over $26,700,000 in substantial property sales were executed including Atlantic Western\u2019s re-sale of the 40 acre Windsome Estates.',
          'Section 28 is also the location of the very successful South Forty Polo Club, the only fractional-equity polo club in the United States, where Atlantic Western just sold another farm for $3,700,000. Call Atlantic Western for availabilities.',
        ],
      },
      {
        heading: 'Section 34',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this area has transformed into one of Wellington\u2019s most exclusive large equestrian and tightly controlled polo communities including Valiente Polo, Santa Rita Polo, Pilot Polo, and SD Farms Polo.',
          'In the past 12 months, 3 land tract sales were executed in this section at an average of $360,000 p/ac.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'Rustic Ranches, located off Flying Cow Rd. in western Wellington, has continued to enjoy robust absorption by offering a Wellington address at comparable Loxahatchee pricing.',
          'In the past 12 months, 10 sales occurred, the highest sub-market sales volume in our current survey, trading at an average price of $421,000 p/ac for improved property and $169,000 p/ac for unimproved land; reflecting a 100% increase in improved sale prices vs. no relative change in raw land pricing.',
          'This underscores the market\u2019s willingness to pay premiums for developed properties vs. endure the costs, time and materially constrictive regulatory burdens being increasingly imposed by governmental authorities on new land development projects.',
        ],
      },
      {
        heading: 'Select Offering: Villa Gubbio',
        paragraphs: [
          'Consistent with the market being more selective and focused on best of class assets, Atlantic Western is pleased to exclusively offer the Villa Gubbio residential estate in the Bridle Path Section of Palm Beach Polo, comprising one of the largest properties in the sub-division and one of only 3 homes in Bridle Path to abut the Big Blue Cypress Forest preserve area; offering the utmost in privacy and natural beauty.',
          'Originally constructed in 2000 by the renown luxury builder Laszlo Wagner, the 2 story Tuscan designed residence encompasses approximately 10,500sf with unique imported finishes and features. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Loxahatchee',
        paragraphs: [
          'Loxahatchee\u2019s land market continues to record robust price appreciation due to its proximity to Wellington, improved services and what was historically a less restrictive regulatory environment.',
          'Improved property sales now routinely average well over $350,000 p/ac including one of the most recent sales transacted by Atlantic Western at over $400,000 p/ac. As we previously forecasted, this sub-market\u2019s historical value proposition, when compared to Wellington pricing, continues to narrow with current pricing.',
        ],
      },
      {
        heading: 'AG Reserve & Palm Beach County Rural Tier',
        paragraphs: [
          'Located along the 441 corridor from Lantana Rd. south to Clint Moore Rd., the AG Reserve and Rural Tier contains the largest amount of farm land remaining in central Palm Beach County; much of which is protected by either very low zoning and/or conservation easements that only allow for equestrian and bonafide agricultural uses.',
          'For the past several years, GL Homes, the largest residential developer in PB County, has been seeking a complicated land exchange and approvals to re-entitle and develop certain AG Reserve lands encumbered by conservation easements. Investors\u2019 anticipation of GL\u2019s success in these endeavors, and generalized speculation that the AG Reserve would eventually open up to conventional development, has pushed un-entitled/conservation eased AG Reserve land values to well in excess of $150,000 p/ac.',
          'In November 2023, Palm Beach County voted against the GL proposal; an unexpected reversal from previous hearings. While trying to predict the AG Reserve\u2019s long term political future is impossible, in the near term we forecast this particular entitlement denial may help cool near term speculative price appreciation and could provide opportunities for more equestrian/bonafide AG investment.',
          'Meanwhile, Pulte Homes has just achieved preliminary entitlement approvals to develop over 90 acres along 441 within Palm Beach County\u2019s Rural Tier and Heritage Farms area. Combined with other developers\u2019 plans to develop the adjacent former Trotting Center property, and a corresponding County resolution to limit other higher density/intensity uses within this particular area, it remains to be seen what such conflicting approvals and uses will have on the pricing of remaining/surrounding AG parcels.',
        ],
      },
      {
        heading: 'Martin County',
        paragraphs: [
          'In last year\u2019s report we highlighted Martin County\u2019s dramatic price appreciation in both agricultural as well as non-agricultural and/or development speculation trades; particularly centered on a number of exclusive golf course developments located along the prestigious Bridge Rd. & Kanner Highway corridors.',
          'This past year Atlantic Western exclusively represented the seller of one of the most iconic legacy tracts on Kanner; namely the 250+ acre Payson Stud Farm which we sold to private interests for $5,100,000.',
          'In May 2023 FPL purchased the 8,000 acre King Ranch Tesoro Holdings also on Kanner Highway for $93,400,000, equating to just under $12,000 p/ac. This major sale, when combined with the Dupuis Preserve conservation area, and Atlantic Western\u2019s 2008 sale of the major 2,200 acre Lakepoint project permanently eliminates any significant land inventory from ever being available along Kanner Highway from Indiantown west all the way to Lake Okeechobee.',
          'These sales, combined with planned developments extending from Palm City to Indiantown, together with Martin County\u2019s strict environmental, land use and zoning regulations, will continue to constrict Martin County land availabilities, and favorably impacting land pricing.',
          'In addition to selling a number of Martin County ranch parcels, for the past 10 years Atlantic Western has also exclusively represented the owners of the Port Mayaca Polo Club, a 200+ acre full-service polo club located less than an hour\u2019s drive from Wellington; offering ranch parcels that surround this unique polo club.',
          'Earlier this year Atlantic Western completed the sale of the Postage Stamp Polo Farm at Port Mayaca, and we have just listed, new to the market, the 40 acre H & S Farm at Port Mayaca Polo Club; improved with a tournament grade polo field, paddocks, barn pad ready for vertical construction, and irrigation infrastructure and equipment. Priced at only $2,250,000 this is the best polo field value on the market. Call Atlantic Western for details or go to the Port Mayaca website: www.portmayacapolofarms.com.',
        ],
      },
    ],
  },
  {
    slug: 'land-report-magazine-interviews-brad-scherer-2023',
    title: 'Land Report Magazine Interviews Brad Scherer About the 2023 Wellington Market',
    category: 'Media',
    date: '2023',
    excerpt:
      'Land Report Magazine sat down with founder Brad Scherer to discuss the state of the 2023 Wellington real estate market.',
    body: [
      'Land Report Magazine interviewed Atlantic Western founder and president Brad Scherer for its coverage of the 2023 Wellington real estate market.',
      'Drawing on nearly four decades as Wellington\u2019s leading land broker, Scherer shared his perspective on the forces driving demand for equestrian and polo properties and where he sees the market heading.',
    ],
  },
  {
    slug: '2022-results-exceeding-180-million',
    title: 'Atlantic Western Announces 2022 Results Exceeding $180,000,000 in Sales',
    category: 'Press Release',
    date: '2022',
    excerpt:
      'The firm closed more than $180 million in sales during 2022, one of the strongest years in its history.',
    body: [
      'Atlantic Western announced that it closed in excess of $180,000,000 in sales during 2022, ranking among the strongest years in the firm\u2019s history.',
      'The results reflected robust activity across Wellington\u2019s equestrian and polo market as well as commercial and development land assignments throughout South Florida.',
    ],
  },
  {
    slug: 'wellington-land-report-2022',
    title: 'The Wellington Land Report \u2013 2022',
    category: 'Land Report',
    date: '2022',
    pdfUrl: '/reports/2022-Wellington-Land-Report-reduced.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 November 2022 \u00b7 Volume XVI',
    excerpt:
      '2022 Equestrian Land Summary: \u201cIs This Time Different?\u201d Wellington posted its strongest year ever recorded \u2014 93 major transactions totaling $641,000,000 \u2014 even as inventory hit historic lows and financial markets turned, prompting our forecast of slowing transaction volume ahead.',
    body: [
      'In our 42nd year in business, Atlantic Western remains one of South Florida\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish The Wellington Land Report. In this edition, we highlight larger land transactions and trends that have occurred in the last 12 months ending September 2022.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2017\u20132022',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2017\u20132019', '$352,180,000', '$488,000', '722 acres'],
        ['2019\u20132020', '$213,117,860', '$383,000', '556 acres'],
        ['2020\u20132021', '$306,835,400', '$441,000', '695 acres'],
        ['2021\u20132022', '$641,000,000', '$692,000', '926 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our 2021 report was headlined \u201cAt the Top\u2026. Again\u201d wherein we illustrated the market\u2019s impressive growth and tightening supply conditions; and accurately predicted these trends would strengthen even further.',
          'In the past year, 93 major Wellington equestrian land transactions were recorded, comprising approximately 926 acres, totaling $641,000,000 in sales. These metrics reflect a 100% increase in total dollar sales, a 33% increase in acreage sold, and a 56% increase in average p/ac pricing, now at $692,000 p/ac overall \u2014 equating to $776,000 p/ac for improved and $455,000 p/ac for unimproved land \u2014 since our last report.',
          'This is Wellington\u2019s strongest annual performance ever recorded. Moreover, there are now fewer than 35 major Wellington Equestrian properties listed for sale, an astounding 50% decline in inventory from a year ago, yet at a 130% increase in average pricing; translating into the fewest number of available properties, at the highest asking prices, since we began publishing market data 30+ years ago.',
          'While these impressive statistics are certain record breakers, financial markets have most recently experienced a significant correction with dramatically higher inflation and interest rates, together with many experts forecasting a near term recession; so a most poignant question now for our land market is: \u201cIs this time different?\u201d',
        ],
      },
      {
        heading: 'Macro-Trends & Market Forecast',
        paragraphs: [
          'Wellington\u2019s Land market has well-earned its reputation as the most valuable equestrian land market in the world; evidenced by relatively consistent price trends, large ownership base and healthy turnover absorption. For over 50 years, this market has impressively withstood various economic cycles, conflicting and encroaching urban development, and increasingly restrictive and burdensome government regulations.',
          'And while current financial market conditions create some uncertainties, Wellington\u2019s Equestrian Land market and available supply has never been tighter, nor in tighter hands. That being said, we do predict that the current combination of much higher interest rates, financial market instability and fewer sellers will likely result in a slowdown of transactions, perhaps more so than dramatic price fluctuation, over the next year. As such, we continue to advise buyers and sellers to both seek and offer the best values, respectively.',
          'From a historical perspective, Wellington\u2019s Land market has been materially impacted by a few \u201cmega events\u201d involving either the development and/or sale of major equestrian venues which thereafter greatly influenced market metrics. A few of these historical events notably included: the original development and subsequent transformation of Palm Beach Polo; the development of the horse show grounds, its expansion by WEP into the \u201cworld\u2019s winter equestrian capital\u201d and its sale last year to its newest capital partners; the development and operation of the International Polo Club (IPC); and WEP\u2019s development and operation of the Global Dressage venue.',
          'And just this year another one of these seismic and \u201cmega events\u201d transpired which deserves particular emphasis. In June 2022, The United States Polo Association (USPA) completed its $110,000,000 acquisition of the IPC Polo Club and grounds; now rebranded as the USPA National Polo Center. Atlantic Western was honored to advise the USPA in this historical transaction, creating permanency to high goal polo\u2019s future in Wellington; which we forecast will favorably impact equestrian and polo land values for the indefinite future.',
          'Meanwhile, WEP founder Mark Bellissimo and his partners recently announced their entitlement applications for impressive commercial and intense residential re-development of Global Dressage and the adjoining White Birch fields, together with the relocation of Global Dressage as an expansion of the horse show grounds. If approved and completed, we predict such will be yet another one of these \u201cseismic\u201d events which could fuel materially higher land prices in the near term.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South, Mallet Hill & Southfields',
        paragraphs: [
          'These exclusive equestrian communities remain the premier equestrian areas in Wellington due to their proximity to the showgrounds. During the current survey period, 9 major transactions occurred, at a blended average sale price of $2,730,000 p/ac for improved properties, representing an impressive 28% increase in pricing.',
          'At present only 8 properties are listed for sale in these sections at average listed pricing of $2,700,000 p/ac; reflecting unusual \u201cpar\u201d pricing and underscoring the elasticity of this important sub-market.',
        ],
      },
      {
        heading: 'Southfields',
        paragraphs: [
          'Wellington\u2019s original equestrian enclave boasts the highest concentration of trophy polo & equestrian developments including the new USPA\u2019s National Polo Center (NPC), Grand Champions Polo Club, Global Dressage, PB Equine Sports Complex, Crab Orchard, Lassergut, and Deeridge Farm.',
          'During the current survey period, this section reported the highest gross sales, including the $52,000,000 sale of the Isla Carroll Farm, $21,000,000 sale of the White Birch Polo Fields and the headline sale to the USPA of NPC for $110,000,000; the average of which sales equated to $678,000 p/ac.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail remains Wellington\u2019s premier equestrian smaller lot alternative, offering homes and stables within close proximity to the showgrounds.',
          'In the past 12 months, Saddle Trail recorded 16 major sales averaging $1,600,000 p/ac for improved properties. This represents an impressive 30% increase in p/ac sale price in the past 12 months.',
          'Currently, only 5 improved properties are listed and available for sale in this section at an average list price of $2,000,000 p/ac; reflecting a 34% increase in asking price and 60% reduction in listings since our last report.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'Palm Beach Point has consistently demonstrated healthy metrics in all of our surveys. In the past 12 months, this gated equestrian and residential community recorded 18 sales, averaging $840,000 p/ac reflecting a 20% increase in average sales price since our last report.',
          'Currently only 6 major properties are listed for sale in this section, a material reduction since 2020\u201321, at an increased average asking price of $1,500,000 p/ac, reflecting a 178% bid ask spread.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past 12 months, an impressive volume of 14 major sales occurred in this area averaging $600,000 p/ac, 2 of which were executed by Atlantic Western. This average sales price reflects a 115% increase over the past 12 months.',
          'Currently, only a few tracts remain listed for sale at average asking prices of $1,100,000 p/ac for improved and $385,000 p/ac for unimproved, respectively.',
        ],
      },
      {
        heading: 'Section 27',
        paragraphs: [
          'Section 27 is located between 40th & 50th St. and between 120th Ave and 130th Ave. S., with trophy equestrian and polo estates including Equelus, Iconica, Las Monjitas, Santa Clara and Patagones Polo complexes.',
          'Historically, this section records fewer sales in a typical season, however, in the past 12 months, 8 sales were recorded including the notable $15,200,000 sale of Pony Express Polo, and $4,900,000 sale of Bostwick Polo; with average improved p/ac sale prices increasing to $518,000 p/ac, greatly influenced by one major improved equestrian sale at $1,100,000 p/ac. Currently, only 3 properties totaling 20 acres are actively listed for sale in this Section.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Located between 40th & 50th St. and between 130th Ave and 140th Ave. S. and bisected by prestigious South Shore Blvd., during the past 12 months, over $24,000,000 in substantial property sales were executed including Atlantic Western\u2019s sale of the 40 acre Windsome Estates.',
          'Section 28 is also the location of the very successful South Forty Polo Club, the only fractional-equity polo club in the United States. Call Atlantic Western for more details.',
        ],
      },
      {
        heading: 'Section 33',
        paragraphs: [
          'Section 33 is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south and is considered one of the more private non-gated locations in Wellington\u2019s Equestrian Preserve.',
          'In the past 12 months, 4 major sales were executed in this Section at an average of $916,000 p/ac.',
        ],
      },
      {
        heading: 'Section 34',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this section has transformed into one of Wellington\u2019s most exclusive large equestrian and polo communities including Valiente Polo, Santa Rita Polo, Pilot Polo, and SD Farms Polo.',
          'In the past 12 months, 4 land tract sales were executed in this Section at an average of $340,000 p/ac. Currently, there are 3 land tract listings available at an average ask of $463,000 p/ac reflecting a 136% bid ask spread.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'Rustic Ranches located off Flying Cow Rd. in western Wellington, has enjoyed robust absorption by offering a Wellington address at compelling pricing.',
          'In the past 12 months, 11 sales occurred trading at an average price of $207,000 p/ac for improved property and $167,000 p/ac for unimproved land; reflecting the recent appreciation of raw land vs. properties with older improvements.',
          'At present, the inventory listed for sale in this neighborhood has fewer than 5 properties offered for sale, at an average asking price of $410,000 p/ac, reflecting a 198% bid ask spread \u2014 the highest in our current survey. As we predicted in previous reports, the market has fully recognized the values previously offered at Rustic Ranches at lower price points.',
        ],
      },
      {
        heading: 'Loxahatchee',
        paragraphs: [
          'Since our previous report, Loxahatchee\u2019s land market has continued to record robust price appreciation due to its proximity to Wellington, improved services and what was historically a less restrictive regulatory environment. Improved property sales now routinely average over $300,000 per acre with some current listings now exceeding $600,000 per acre.',
          'As we previously forecasted, this sub-market\u2019s historical value proposition, when compared to Wellington pricing, has narrowed considerably with current pricing. Together with newly expanded municipal codes and enforcement, we predict current prices may slow absorption in the near term. Atlantic Western advises buyers to do their homework and conduct thorough pre-purchase due diligence.',
        ],
      },
      {
        heading: 'Martin County',
        paragraphs: [
          'Martin County is best known for its environmental/conservation orientated politics and corresponding land use policies. Over 40% of Martin County is permanent conservation area, controlled by various State, County and municipal agencies; equating to one of the highest percentages of conservation areas within any county in the entire United States.',
          'These unusually restrictive environmental, land use and zoning regulations have historically created material barriers to entry, and a restricted supply of available land. But the county has most recently adopted new zoning rules that allow for large acreage tracts to achieve clustered residential development in concert with conservation dedications. We forecast these changes will have a profound impact on Martin County land prices and availabilities.',
          'In just the past year, 25 large acreage transactions totaling approximately 10,000 acres have sold at an average price of over $41,000 p/ac equating to a 240% increase in average land pricing in less than 2 years. While these sales price averages are heavily influenced by a number of non-agricultural and/or development speculation trades, the value increase experienced in the past 12 months is nevertheless profound.',
          'Martin County acreage sold in transactions over 50 acres illustrates this acceleration: 1,250 acres at $12,589 p/ac in 2018\u201319; 8,642 acres at $13,150 p/ac in 2019\u201320; 2,512 acres at $12,201 p/ac in 2020\u201321; and 9,676 acres at $41,806 p/ac in 2021\u201322.',
        ],
      },
      {
        heading: 'Port Mayaca Polo Club / Postage Stamp Polo Farm',
        paragraphs: [
          'In addition to selling a number of large ranch parcels in Martin County, for the past several years Atlantic Western has exclusively represented the owners of the Port Mayaca Polo Club; a 200+ acre full-service polo club located less than an hour\u2019s drive from Wellington; offering ranch parcels that surround this unique polo club.',
          'Atlantic Western is currently offering the prestigious Postage Stamp Polo Farm at Port Mayaca Polo Club. This turn-key, newly constructed 40 acre polo facility offers the unique combination of a private-tournament grade polo field, together with the highest quality equestrian improvements including a 28 stall barn, separate 3 bedroom groom\u2019s residence, Honomobo club-house/lounge overlooking the polo field, extensive paddocks, as well as club membership within the immediately adjacent Port Mayaca Polo Club; where no other properties are currently available for sale.',
          'Favorably priced at below current replacement cost, the Property offers exceptional newly built improvements with a private polo field; attributes not otherwise currently available in the S. Florida market, at a small fraction of Wellington price points. To see more about this opportunity visit both the Atlantic Western website and the Port Mayaca Polo real estate project website (www.portmayacapolofarms.com), or call Atlantic Western.',
        ],
      },
    ],
  },
  {
    slug: 'capital-analytics-spotlight-brad-scherer',
    title: 'Capital Analytics Spotlight On: Bradley Scherer, Founder & President',
    category: 'Media',
    date: '2021',
    excerpt:
      'Capital Analytics featured founder and president Bradley Scherer in a spotlight interview on Atlantic Western Realty.',
    body: [
      'Capital Analytics featured Atlantic Western founder and president Bradley Scherer in a spotlight interview examining the firm\u2019s history and market position.',
      'The piece highlighted Atlantic Western\u2019s standing as one of Florida\u2019s most respected specialists in equestrian, agricultural and development land.',
    ],
  },
  {
    slug: 'land-invest-palm-beach-magazine-interview',
    title: 'Land Invest Palm Beach Magazine Interview',
    category: 'Media',
    date: '2021',
    excerpt:
      'Atlantic Western was profiled in Land Invest Palm Beach Magazine\u2019s feature on the region\u2019s land market.',
    body: [
      'Atlantic Western was profiled in Land Invest Palm Beach Magazine as part of its coverage of the Palm Beach County land market.',
      'The feature explored the firm\u2019s advisory approach and its long track record representing major landowners and developers across the region.',
    ],
  },
  {
    slug: 'over-80-million-in-land-sales',
    title: 'Atlantic Western Announces Over $80 Million in Land Sales',
    category: 'Press Release',
    date: '2021',
    excerpt:
      'The firm reported more than $80 million in land sales, reflecting sustained demand across its Florida practice.',
    body: [
      'Atlantic Western announced that it had completed over $80,000,000 in land sales, reflecting continued strong demand across its equestrian, agricultural and development land practice.',
      'The transactions spanned Wellington\u2019s equestrian communities and commercial and development land throughout South and Central Florida.',
    ],
  },
  {
    slug: 'wellington-land-report-2020',
    title: 'The Wellington Land Report \u2013 2020',
    category: 'Land Report',
    date: '2020',
    pdfUrl: '/reports/2020-Wellington-Land-Report.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 September 2020 \u00b7 Volume XIV',
    excerpt:
      '2020 Equestrian Land Summary: \u201cThe COVID Comeback?\u201d For the first time in over a decade, Wellington sales fell below $300,000,000 and 600 acres \u2014 yet with construction costs surging and single-family demand exploding, our report weighs whether the pandemic marks a market inflection point.',
    body: [
      'Approaching our 40th year in business, Atlantic Western remains one of South Florida\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in identifying market trends, opportunities and values, since 1997 we have periodically published The Wellington Land Report. In this edition, we highlight transactions and trends that have occurred since May 2019.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2013\u20132020',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2013\u201315', '$412,545,000', '$515,000', '800 acres'],
        ['2015\u201317', '$479,667,000', '$465,000', '1,033 acres'],
        ['2017\u201319', '$352,180,000', '$488,000', '722 acres'],
        ['2019\u201320', '$213,117,860', '$383,000', '556 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our 2019 report was headlined \u201cPast the Top?\u201d illustrating a decline in total gross sales volume at flattening prices. In the past 18 months, as we predicted, this trend has accelerated.',
          'The major question highlighted by the tag line of this report is: what impact will the Covid-pandemic have on Wellington and South Florida\u2019s land & equestrian markets in the immediate to intermediate term future?',
          'Since May 2019, 58 major Wellington equestrian and land transactions have been recorded comprising 556 acres, representing $213,117,860 in total sales. These metrics reflect a 39% decline in total dollar sales, a 23% decrease in acreage sold, and a 21% decline in p/ac sales averaging $383,000 p/ac since our last report.',
          'For the first time in over 10 years, actual sales volume declined below $300,000,000 and total acreage traded fell below 600 acres.',
          'Despite these notable contractions, Atlantic Western was either the advisor, selling or listing broker in over 30% of the total acreage sold during this period; demonstrating our firm\u2019s continued focus and dominant market share in large acreage transactions.',
          'As of September 1, 2020, approximately 117 Wellington Equestrian properties representing over 1,300 acres are currently listed for sale, exceeding $800 million in inventory at an average asking price of $610,000 p/ac. While these data points illustrate contractions in total listing inventory (-15%), and modest declines in average asking prices (-9%), we still have a 3.4 year listing supply at a 160% bid-ask spread.',
          'As further described, we believe the market may be reaching an inflection point that will be materially influenced in the near term by investor reaction to the Covid pandemic.',
        ],
      },
      {
        heading: 'Macro-Trends & Market Forecast',
        paragraphs: [
          'Beginning in late Q1 2020, South Florida\u2019s real estate market, like most in the US, was unprecedentedly shocked with \u201clockdowns\u201d associated with state and local governments\u2019 reaction to Covid pandemic fears. However, beginning in late 2Q significant pent up consumer demand emerged particularly in the single family housing market.',
          'During the past 6 months, South Florida\u2019s single family housing market, similar to many other US suburbs, has exploded across all price points, reflecting robust in-migration/relocations from dense urban population centers; further accelerated by a shrinking supply of listings and new housing deliveries. At the same time, demand for new construction services and supply chain disruptions have materially increased construction and material costs; making existing improved properties all the more valuable.',
          'While not all real estate markets are thriving in this environment, most notably struggling retail, office, and hospitality sectors, we forecast that the unusual combination of accelerating construction cost-inflation, historically low interest rates, robust sales and absorption of single family homes with a shrinking inventory of listings, will materially strengthen South Florida land values near term; particularly in single family development/lot tracts.',
          'Conversely, the Wellington and surrounding equestrian land markets tend to be influenced less by housing demand and more by participation in major equestrian event venues, i.e. horseshow, polo and dressage competitions. It remains to be seen if macro-market conditions will translate into further absorption on equestrian and agricultural non-development land tracts \u2014 but we predict they will, particularly for the best priced opportunities.',
          'Because of significant construction cost inflation, and ever increasing regulatory permitting and entitlement costs, we see the best opportunities being those properties with existing improvements that can be more affordably remodeled, than starting with new construction on raw land unless it is aggressively priced to sell. As further discussed, Atlantic Western has several of these opportunities currently listed.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South & Mallet Hill',
        paragraphs: [
          'These exclusive equestrian communities remain the premier equestrian areas in Wellington due to their proximity to the showgrounds.',
          'However, during the current survey period, only 3 major transactions occurred at a blended average sale price of $3,000,000 p/ac for improved properties, representing a significant increase in pricing, but in far fewer transactions.',
          'At present 14 properties are listed for sale in this section at average listed pricing of $2,250,000 p/ac; similar metrics since our last report.',
        ],
      },
      {
        heading: 'Southfields',
        paragraphs: [
          'Wellington\u2019s original equestrian enclave boasts the highest concentration of trophy polo & equestrian developments including The International Polo Club (IPC), Grand Champions Polo Club, White Birch Polo, the Global Dressage Facility, Palm Beach Equine Sports Complex, Crab Orchard, Lassergut, and Deeridge Farm.',
          'During the current survey period, only 1 major equestrian property sale occurred in this section at $300,000 p/ac. At present, 4 properties totaling 60 acres are listed and available for sale in this section at average listed pricing of $971,000 p/ac, equating to a 320% bid-ask spread; the highest in our survey.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail remains Wellington\u2019s premier equestrian smaller lot alternative, offering homes and stables within close proximity to the showgrounds.',
          'In the past 18 months, Saddle Trail recorded 9 major sales averaging $840,000 p/ac for improved properties. This represents a 28% decline in p/ac sale price, but a 30% increase in actual sales transactions since our last report demonstrating this area\u2019s price elasticity.',
          'Currently 11 improved properties are listed and available for sale in this section at an average list price of $2,068,000 p/ac; reflecting a 15% increase in asking price since our last report and a 246% bid ask spread based on recent absorption.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'In our last report Palm Beach Point demonstrated the healthiest metrics in our survey.',
          'In the past 18 months, this gated equestrian and residential community recorded 13 sales, averaging $406,000 p/ac reflecting a significant decline in average sales price since our last report.',
          'Currently 23 properties are listed for sale in this section, a 25% reduction since 2019, at average asking prices of $846,000 p/ac, reflecting a 200% bid ask spread.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past 18 months, only 4 major sales occurred averaging $262,000 p/ac most notably impacted by the $12,500,000 sale of the iconic 60 acre Orchard Hill Polo Complex.',
          'Currently, 16 improved properties and 5 unimproved land tracts are listed for sale at average asking prices of $450,953 and $206,000 p/ac respectively. Atlantic Western is currently offering the very best 10 acre improved farm in this Section, opportunistically priced at $3,600,000.',
        ],
      },
      {
        heading: 'Section 27',
        paragraphs: [
          'Section 27 is located between 40th & 50th St. and between 120th Ave. and 130th Ave. S., with trophy equestrian and polo estates including Skara Glen, Equelus, Iconica, Las Monjitas, Santa Clara and Patagones Polo complexes.',
          'In 2019, after being listed for sale with other firms for over 6+ years, within 5 months of engagement, Atlantic Western completed the $11,500,000 sale of the 55 acre San Saba Polo Complex; the only significant sale to occur in this section in the past 18 months.',
          'Currently, 8 properties totaling 145 acres are listed for sale in this Section averaging $570,000 p/ac. This inventory includes Atlantic Western\u2019s new offering of a strategic 20 acre tract on 120th St. for $5,900,000 ($295,000 p/ac); representing the best priced land opportunity in the entire Section.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Located between 40th & 50th St. and between 130th Ave and 140th Ave. S. and bisected by prestigious South Shore Blvd., during the past 18 months, property sale values in this section averaged $241,000 p/ac most influenced by Atlantic Western\u2019s 2020 sale of the iconic 80 acre Windsome Farm.',
          'After being listed on and off the market for over 20 years by other firms, within 9 months of engagement, Atlantic Western completed this $17,450,000 transaction; Wellington\u2019s largest recent farm sale.',
          'Section 28 is also the location of the very successful South Forty Polo Club, the only fractional-equity polo club in the United States. Call Atlantic Western for more details.',
        ],
      },
      {
        heading: 'Section 33',
        paragraphs: [
          'Section 33 is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south and is considered one of the more private non-gated locations in Wellington\u2019s Equestrian Preserve.',
          'In the past 18 months no major sales occurred this area and currently only 5 properties are listed for sale in this section at an average list price of $525,000 p/ac; reflecting an 11% decline in asking price since our last report.',
        ],
      },
      {
        heading: 'Section 34',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this section\u2019s impressive absorption and development over the past 5 years has transformed this once vacant section into one of Wellington\u2019s most important large equestrian and polo communities including Valiente Polo, Santa Rita Polo, La Indiana Polo and SD Farms Polo.',
          'In the past 18 months 7 land transactions occurred at an average of $242,000 p/ac and one improved sale at over $1.1mm p/ac; the highest recorded to date in this section.',
          'Currently 5 tracts are available at an average unimproved ask of $328,000 p/ac and 2 improved farms are priced at over $800,000 p/ac. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'For the past 5 years, Rustic Ranches located off Flying Cow Rd. in western Wellington, has enjoyed robust absorption by offering a Wellington address at comparable Loxahatchee pricing.',
          'In the past 18 months, 13 sales occurred trading at an average price of $198,000 p/ac for improved property and $100,000 p/ac for unimproved land.',
          'At present the inventory listed for sale in this neighborhood has over 19 properties offered for sale, at an average asking price of $126,000 p/ac.',
        ],
      },
      {
        heading: 'Offering Highlights',
        paragraphs: [
          '20-Acre Section 27 Farm: This 20 acre farm offers the unique combination of a strategic location on one of the few paved roads in Wellington\u2019s Equestrian Preserve, with close proximity to the International Polo Club and all of Wellington\u2019s other major Polo & Equestrian venues. One of Wellington\u2019s few remaining available land tracts that offers existing equestrian infrastructure for both immediate use, and potential upside from equestrian/polo re-development, or sub-division. Priced at $5,900,000 it represents the best value opportunity in all of Section 27.',
          '10-Acre Palm Beach Point East Farm: This 10 acre equestrian farm and homestead is located in Palm Beach Point East and offers close riding proximity to the WEF International Horseshow Grounds. The Property includes an existing 4 bedroom single family home, multiple paddocks, improved and irrigated riding ring, extensive landscaping, drainage infrastructure, and is site plan approved and building permit ready for new stable construction. Priced at $3,600,000 it represents the best value opportunity in all of Palm Beach Point East.',
        ],
      },
      {
        heading: 'Surrounding Land Opportunities',
        paragraphs: [
          'Palm Beach County\u2019s AG Reserve: Located along the 441 corridor from Lantana Rd. south to Clint Moore Rd., the AG Reserve contains the largest amount of farm land remaining in central Palm Beach County; much of which is protected by either very low zoning and/or conservation easements that allow for equestrian uses. In 2019 Atlantic Western represented one of Palm Beach County\u2019s most prominent farming families in the largest AG Reserve Conservation Tract sale recently recorded ($16,300,000 on 150 acres). For long term patient capital and/or equestrian uses, this area presents unique investment opportunity and long term potential upside. Call Atlantic Western for details.',
          'Loxahatchee: The Loxahatchee sub-market located just north of Wellington has continued to record robust absorption and price gains attracting equestrians interested in better values with close proximity to Wellington. Recent commercial developments along Southern Blvd. and internal road improvements combine to make Loxahatchee a compelling investment opportunity. Atlantic Western recently sold one of the largest Loxahatchee farms for impressive pricing. Other opportunities remain. Call Atlantic Western for details.',
          'Western Palm Beach County & Everglades Agricultural Area: Located west of the L8 canal and north of Southern Blvd. this area of Palm Beach County is dominated by major sugar cane and agri-business owners. Atlantic Western recently sold 970 acres for one of the highest prices ever recorded in this area. Like the AG Reserve, this area presents unique investment opportunity and long term potential upside. Call Atlantic Western for details.',
          'Martin County / Port Mayaca Polo Club: For the past several years, Atlantic Western has offered acreage for sale within the Port Mayaca Polo Club; a 200+ acre full-service polo club with 8 polo fields, located just an hour\u2019s drive from Wellington. Only 4, 20 acre farm parcels that surround this club remain available, out of the 18 originally offered. To see more, visit the project website at www.portmayacapolofarms.com or call Atlantic Western.',
          'Portales Polo Horse Ranch: Located only minutes from Port Mayaca, Atlantic Western is also currently offering the Portales Polo Horse Ranch. Originally developed by USPA Polo Hall of Fame legend Memo Gracida, this turn-key 162 acre ranch is improved with 2 polo fields, 3 barns, and supporting infrastructure, with furniture, fixtures and equipment all included and has been re-priced to sell far below replacement cost at $1,620,000.',
        ],
      },
    ],
  },
  {
    slug: 'fpl-acquires-1000-acres-solar-farm',
    title: 'FPL Acquires Nearly 1K Acres in Palm Beach County for a Solar Farm',
    category: 'Media',
    date: '2020',
    excerpt:
      'Florida Power & Light acquired close to 1,000 acres in Palm Beach County for a new solar energy facility, a transaction involving Atlantic Western.',
    body: [
      'Florida Power & Light acquired nearly 1,000 acres in Palm Beach County for the development of a new solar energy facility.',
      'The large agricultural land transaction reflects Atlantic Western\u2019s deep experience representing major institutional buyers and sellers of Florida agricultural and development land.',
    ],
  },
  {
    slug: 'land-report-best-brokerages',
    title: 'Land Report Magazine Lists Atlantic Western as One of America\u2019s Best Brokerages',
    category: 'Media',
    date: '2020',
    excerpt:
      'Land Report Magazine named Atlantic Western Realty among America\u2019s Best Brokerages for its work in the land sector.',
    body: [
      'Land Report Magazine recognized Atlantic Western Realty as one of America\u2019s Best Brokerages, an honor reserved for the nation\u2019s leading firms in the land market.',
      'The recognition reflects the firm\u2019s decades of specialized experience in equestrian, agricultural, commercial and development land throughout Florida.',
    ],
  },
  {
    slug: 'windsome-farm-17450000-sale',
    title: 'Atlantic Western Closes $17,450,000 Windsome Farm Sale',
    category: 'Press Release',
    date: '2019',
    excerpt:
      'After the 80-acre property sat unsold with other agencies for more than ten years, Atlantic Western secured an all-cash buyer and closed at $17.45 million.',
    body: [
      'Atlantic Western closed the sale of the 80-acre Windsome Farm for $17,450,000. The trophy equestrian estate had sat unsold with other agencies for more than ten years.',
      'After taking the assignment, Atlantic Western secured an all-cash buyer within months and brought the transaction to a successful close, underscoring the firm\u2019s ability to market Wellington\u2019s largest and most complex equestrian properties.',
    ],
  },
  {
    slug: 'polo-farm-tommy-lee-jones',
    title: 'Atlantic Western Sells Polo Farm for Tommy Lee Jones',
    category: 'Press Release',
    date: '2019',
    excerpt:
      'The firm represented actor and polo enthusiast Tommy Lee Jones in the sale of his San Saba polo farm.',
    body: [
      'Atlantic Western represented actor and polo enthusiast Tommy Lee Jones in the sale of his San Saba polo farm, one of Wellington\u2019s well-known polo properties.',
      'The transaction added to the firm\u2019s long list of engagements involving Wellington\u2019s most iconic polo facilities and their high-profile owners.',
    ],
  },
  {
    slug: 'wellington-land-report-2019',
    title: 'The Wellington Land Report \u2013 2019',
    category: 'Land Report',
    date: '2019',
    pdfUrl: '/reports/2019-Wellington-Land-Report-2019.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 June 2019 \u00b7 Volume XIII',
    excerpt:
      '2019 Equestrian Land Summary: \u201cPast the Top?\u201d With more acreage listed at record-high asking prices but transaction volume down and pricing static, our report examines whether Wellington\u2019s equestrian market has reached a market inflection point.',
    body: [
      'Operating since 1983, Atlantic Western and its principals remain one of Wellington\u2019s and South Florida\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish The Wellington Land Report. In this report, our thirteenth volume, we highlight those transactions and developments that have occurred since our 2017 report, and provide forecasts as to where we see the market trending.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2011\u20132019',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2011\u201313', '$301,000,000', '$323,000', '931 acres'],
        ['2013\u201315', '$412,545,000', '$515,000', '800 acres'],
        ['2015\u201317', '$479,667,000', '$465,000', '1,033 acres'],
        ['2017\u201319', '$352,180,000', '$488,000', '722 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our 2017 report was headlined \u201cDid We Already Pass Go?\u201d, highlighting the sales of more acreage, in fewer transactions, at flattening prices. Since then, these trends have continued suggesting that we may have passed a market top.',
          'In the past two years, 82 Wellington equestrian land tracts comprising 720 acres were executed for $352,180,000 in total sales. These metrics reflect an 18% decline in sales activity, 30% decrease in total acreage sold, and a 27% decrease in total dollar sales; averaging $488,000 p/ac \u2014 roughly the same price p/ac as the previous two-year period.',
        ],
      },
      {
        heading: 'Macro-Trends',
        paragraphs: [
          'Trying to accurately call a market top can be a humbling challenge. Since the 2009\u20132010 recession, Wellington\u2019s unique and resilient equestrian market has continued on a steady incline, fueled by a diminishing supply of vacant land and steady demand. But as observed in our 2017 report, a growing supply of listings at much higher asking prices than actual sales prices can contribute to a deceleration of sales transactions.',
          'As of May 1, 2019, over 137 Wellington Equestrian properties representing more than 1,530 acres are currently listed for sale, exceeding $1 billion in total inventory at an average p/ac asking price of $671,275; all-time highs in Wellington\u2019s history. Since our last report, these data points represent an 18% increase in supply and a 6% increase in average p/ac asking prices.',
          'The Bottom Line: more is for sale at higher asking prices, while actual transaction volume has declined and average pricing has remained static.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South & Mallet Hill',
        paragraphs: [
          'These exclusive equestrian communities remain the premier equestrian areas in Wellington due to their proximity to the showgrounds.',
          'During the current survey period, 50 acres across 8 sales transactions occurred, totaling over $70,700,000 in sales, representing a blended average sale price of $1,700,000 p/ac for improved properties. This represents a 52% decline from 2017 metrics.',
          'At present, 14 properties are listed and available for sale in this section at average listed pricing of $2,400,000 p/ac, which has remained flat since our last report.',
        ],
      },
      {
        heading: 'Southfields',
        paragraphs: [
          'Wellington\u2019s original equestrian enclave boasts the highest concentration of trophy polo & equestrian developments including The International Polo Club (IPC), Grand Champions Polo Club, White Birch Polo, the Global Dressage Facility, Palm Beach Equine Sports Complex, Crab Orchard, Lassergut, and Deeridge Farm.',
          'During the current survey period, only 2 sales transactions occurred in this section at a blended average sale price of approximately $514,000 p/ac for improved property.',
          'At present, 8 properties totaling 100 acres are listed and available for sale in this section at average listed pricing of $1,150,000 p/ac, equating to a 123% bid-ask spread; the highest in our survey.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail remains Wellington\u2019s premier residential and equestrian small-lot alternative, offering homes and stables within close proximity to the showgrounds.',
          'In the past 24 months, Saddle Trail recorded 6 major sales totaling over $32,000,000, averaging $1,173,000 p/ac for improved properties. This represents a 26% increase in p/ac sale price, but a 64% decline in actual sales transactions since our last report.',
          'Currently over 21 improved properties are listed and available for sale in this section at an average list price of $1,789,000 p/ac; reflecting a 78% increase in asking price and a 3-year supply based on recent absorption.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'In the past two years, this gated equestrian and residential community recorded an impressive 18 sales, with total transactional volume of over $94,000,000, with improved properties averaging $805,000 p/ac reflecting a 29% increase in average sales price since our last report.',
          'Currently over 31 properties are listed for sale in this section at average asking prices of $910,000 p/ac; equating to a reasonable 13% bid-ask spread, the healthiest in our current survey.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past two years, 13 sales totaling 234 acres and over $79,000,000 have been executed in these sections, most notably impacted by the sale and recent re-sale of the 60-acre Lechuza Polo Complex.',
          'Improved property sale values averaged $363,500 p/ac and unimproved land sales averaged $213,500 p/ac; reflecting significant declines from our previous report. Currently 16 properties are listed for sale in these sections at an average asking price of $391,522 p/ac.',
        ],
      },
      {
        heading: 'Section 27',
        paragraphs: [
          'Section 27 is located between 40th & 50th St. and between 120th Ave. and 130th Ave. S. This area includes trophy equestrian and polo estates including Equelus, San Saba, Las Monjitas, Pony Express, Santa Clara and Patagones Polo complexes.',
          'In the past 24 months, no major sales occurred in this section while over 10 properties totaling 188 acres are listed for sale including San Saba, Las Monjitas and Skara Glen, at an average asking price of $565,406 p/ac, reflecting the weakest sub-market in our survey for the second time in a row.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Section 28, located between 40th & 50th St. and between 130th Ave. and 140th Ave. S., is bisected by prestigious South Shore Blvd. During the past 2 years, improved property sale values averaged $426,000 p/ac and unimproved acreage averaged $300,000 p/ac including Atlantic Western\u2019s 2019 sale of 20 acres within the Windsome Estates sub-division.',
          'Section 28 is also the location of the very successful South Forty Polo Club, the only fractional-equity polo club in the United States, where tightly held farms rarely become available. As of the writing of this report, Atlantic Western has just listed the largest polo farm in this private club which presents a unique opportunity for a serious polo user. In addition, Windsome Farm, the largest \u201ctrophy\u201d equestrian estate in Wellington is now also offered by Atlantic Western at opportunistic pricing well below replacement cost. Call Atlantic Western for more details.',
        ],
      },
      {
        heading: 'Section 33 / Palm Glade',
        paragraphs: [
          'Section 33, otherwise known as Palm Glade, is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south and is considered one of the more private locations in Wellington\u2019s Equestrian Preserve.',
          'In the past 2 years this area recorded 9 sales on 75 acres at an average of $422,000 p/ac reflecting a slight increase since our last report. Currently only 4 improved properties are listed for sale in this section at an average list price of $590,000 p/ac; a 19% increase in asking price since our last report.',
        ],
      },
      {
        heading: 'Section 34 / Wellington Preserve',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this section\u2019s impressive absorption and development over the past 5 years has transformed this once-vacant section into one of Wellington\u2019s most important large equestrian and polo communities including Valiente Polo, Santa Rita Polo, La Indiana Polo and SD Farms Polo.',
          'Only a few remaining tracts remain available in this area at asking prices of $275,000 p/ac and higher. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'For the past 5 years, Rustic Ranches located off Flying Cow Rd. in western Wellington, has enjoyed robust absorption by offering the best Wellington value at comparable Loxahatchee pricing.',
          'In the past two years, 19 sales occurred at an average price of $186,350 p/ac for improved property and $70,000 p/ac for unimproved land. At present the inventory listed for sale in this neighborhood has over 23 properties offered for sale, at an average asking price of $217,000 p/ac; reflecting a 21% increase since our last report.',
        ],
      },
      {
        heading: 'Market Forecast',
        paragraphs: [
          'Current metrics suggest a market inflection point, with historically more for sale at higher asking prices, and fewer sales occurring at static overall p/ac prices. As outlined herein, some select sub-markets are performing much better than others depending on relative values, and driven by unique locations and attributes.',
          'Similar to other high-end luxury real estate markets where asking prices can occasionally over-shoot actual demand and thereafter revert/adjust to the mean, our forecast is that these conditions will continue to evolve in the near term. As such we are advising motivated sellers to accurately price their offerings in order to make them most competitive in an otherwise crowded field, and we are advising buyers to be selective in identifying the very best values available.',
        ],
      },
      {
        heading: 'Offering Highlight: Windsome Farm',
        paragraphs: [
          'One of the best examples of extraordinary value opportunity currently available is the prestigious Windsome Farm offered by Atlantic Western. Situated on 80 acres, Windsome Farm is Wellington\u2019s largest and most iconic trophy equestrian estate on the market today.',
          'Commanding the entire block between Indian Mound Rd. and 50th St. along prestigious South Shore Blvd., Windsome offers a completely turn-key facility; fully developed, extensively landscaped, irrigated and engineered for storm water management, together with a meticulously maintained 52-stall stable, all at substantially below replacement value and at the lowest p/ac price of any of the largest estates on the market.',
          'Considerable portions of the property offer sufficient dimension to either build a tournament-grade polo field or the ability to sub-divide into multiple 10-acre equestrian estates; subject to regulatory permitting. This presents a buyer the unusual opportunity to acquire one of Wellington\u2019s most important properties at a great value together with upside potential. Call Atlantic Western for details.',
        ],
      },
      {
        heading: 'Surrounding Land Opportunities',
        paragraphs: [
          'Atlantic Western is currently offering a variety of interesting and affordable farm land listings situated along the US 441 corridor just south of Wellington. Such tracts afford very close proximity to Wellington, entitlements that allow for equestrian uses, and potential long-term upside potential at fractions of Wellington land prices.',
          'Port Mayaca Polo Club: Atlantic Western is also currently offering lots for sale within the Port Mayaca Polo Club; a 200+ acre polo club with 8 polo fields, located just an hour\u2019s drive from Wellington. 20-acre improved farm parcels that surround this club are combined with exclusive club-memberships, at prices starting at $25,000 p/ac. In just the past year, 8 of the 18 total lots offered are already sold, reserved or under contract. To see more, visit the project website at www.portmayacapolofarms.com, or call Atlantic Western.',
          'Portales Polo Horse Ranch: Located only minutes from Port Mayaca, Atlantic Western is also currently offering the Portales Polo Horse Ranch. Originally developed by USPA Polo Hall of Fame legend Memo Gracida, this turn-key 162-acre ranch is improved with 2 polo fields, 3 barns, and supporting infrastructure. Priced to sell far below replacement cost at $1,875,000.',
        ],
      },
    ],
  },
  {
    slug: '100-million-business-2017-2018',
    title: 'Atlantic Western Announces $100,000,000 of Business During 2017\u20132018',
    category: 'Press Release',
    date: '2018',
    excerpt:
      'The firm completed $100 million in transactions over the 2017\u20132018 period across its Florida practice.',
    body: [
      'Atlantic Western announced that it completed $100,000,000 of business during the 2017\u20132018 period, spanning equestrian, agricultural, commercial and development land assignments.',
      'The results reflected active demand across the firm\u2019s core markets and its continued leadership in Wellington and throughout South Florida.',
    ],
  },
  {
    slug: '12-million-mixed-use-land-sale',
    title: 'Atlantic Western Closes $12 Million Land Sale for Future Mixed-Use Development',
    category: 'Press Release',
    date: '2018',
    excerpt:
      'The firm closed a $12 million land sale positioned for future mixed-use residential and commercial development.',
    body: [
      'Atlantic Western closed a $12,000,000 land sale of a tract positioned for future mixed-use residential and commercial development.',
      'The transaction reflects the firm\u2019s expertise in identifying, marketing and closing development-land assignments in Florida\u2019s fast-growing corridors.',
    ],
  },
  {
    slug: 'gulfstream-polo-phase-ii-18-million',
    title: 'Atlantic Western Closes $18 Million Land Sale of Gulfstream Polo Phase II',
    category: 'Press Release',
    date: 'May 2018',
    excerpt:
      'The firm closed the $18 million sale of Gulfstream Polo Phase II in Lake Worth for future new-home communities.',
    body: [
      'Atlantic Western closed the $18,000,000 land sale of Gulfstream Polo Phase II in Lake Worth, positioning the property for future new-home communities.',
      'The transaction was part of the firm\u2019s ongoing work converting legacy polo and agricultural land into master-planned residential development.',
    ],
  },
  {
    slug: 'pulte-homes-19-million-development-site',
    title: 'Pulte Homes Buys Palm Beach Development Site for $19M',
    category: 'Media',
    date: 'May 2018',
    excerpt:
      'Pulte Homes purchased a 69-acre Palm Beach County development tract for $19 million in a deal handled by Atlantic Western.',
    body: [
      'Pulte Homes acquired a 69-acre Palm Beach County development site for $19,000,000. Atlantic Western represented the seller in the transaction.',
      'The sale of the Gulfstream Polo development tract to a national homebuilder illustrates the firm\u2019s role connecting major landowners with the country\u2019s largest residential developers.',
    ],
  },
  {
    slug: 'press-release-69-acre-pulte-tract',
    title: 'Atlantic Western Sells 69-Acre Development Tract to Pulte Homes',
    category: 'Press Release',
    date: 'May 2018',
    excerpt:
      'A firm press release detailing the sale of a 69-acre development tract to national homebuilder Pulte Homes.',
    body: [
      'Atlantic Western issued a press release announcing the sale of a 69-acre development tract to Pulte Homes, one of the nation\u2019s largest homebuilders.',
      'The assignment added to the firm\u2019s extensive track record representing sellers of large development-land parcels throughout Palm Beach County.',
    ],
  },
  {
    slug: 'wellington-land-report-2017',
    title: 'The Wellington Land Report \u2013 2017',
    category: 'Land Report',
    date: '2017',
    pdfUrl: '/reports/2017-AWRC-Well-Land-Report.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 June 2017 \u00b7 Volume XII',
    excerpt:
      '2017 Equestrian Land Summary: \u201cDid We Already Pass Go?\u201d Over 100 sales traded 1,033 acres for $480,000,000 \u2014 more acreage in fewer, larger transactions at slightly lower per-acre pricing \u2014 as a growing supply of listings and greater buyer discretion signal a possible market top.',
    body: [
      'Operating since 1983, Atlantic Western and its principals remain one of South Florida\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish the Wellington Land Report. In this report, our twelfth volume, we highlight those transactions and developments that have occurred since our 2015 report, and provide forecasts as to where we see the market trending.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2008\u20132017',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2008\u201309', '$99,120,000', '$420,000', '236 acres'],
        ['2009\u201311', '$179,377,509', '$273,000', '657 acres'],
        ['2011\u201313', '$301,162,350', '$323,000', '931 acres'],
        ['2013\u201315', '$412,545,347', '$515,000', '799 acres'],
        ['2015\u201317', '$479,667,409', '$465,000', '1,033 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Our 2015 report was headlined \u201cReturn to the Top\u201d, reflecting the incredible growth in sales volumes and prices that surpassed previous records. In this 2017 report, we ponder: \u201cDid we already pass Go?\u201d',
          'In the past two years, over 100 Wellington equestrian land sales occurred on an impressive 1,033 acres for $480,000,000 in total sales. While the number of sale transactions fell by 30%, total acres sold increased by 30% with a 16% increase in total dollar sales. This coincided with a 10% overall decline in average price per acre.',
          'In 2015, our forecast that higher price appreciation and investment returns would be more likely realized from repositioning improved properties rather than the historical trend of acquiring and developing raw land, proved correct. In the last two years, over 75% of all sales activity involved improved properties including the notable and historically significant major sales of The International Polo Club, Isla Carroll, Zacara Polo, Crab Orchard, The Wanderers Club, and the Simpatico Polo Assemblage.',
          'The primary takeaway from this data is the \u201cbig boys were at work\u201d with more acreage trading hands in fewer, but incrementally larger acreage transactions, albeit at slightly lesser p/ac pricing.',
        ],
      },
      {
        heading: 'Macro-Trends',
        paragraphs: [
          'It is always far more difficult to try to call a market-cycle high rather than its nadir. Particularly in Wellington\u2019s unique 40-year history, there have been few recognizable market tops, as price appreciation has continued on a fairly steady incline due to the limited supply of land dedicated to equestrian uses. That being said, we currently see a larger supply of listing inventory, slowing transactional volume and increasing buyer discretion.',
          'According to MLS data, 120 major Wellington Equestrian properties, representing just over 1,380 acres, are currently listed for sale. The total asking price or \u201cfloat\u201d of this inventory currently exceeds $870,000,000, reflecting an average asking price of $632,400 per acre; an asking price increase of approximately 8% since our last report.',
          'Current listings suggest a 25% bid-ask spread premium over recent sales, which is considerably higher than the 13% spread reported in 2015. Based on recent average p/ac sale price declines and the larger supply of listings, Atlantic Western is currently advising the most motivated sellers to realistically price their holdings in order to offer competitive value and best attract discretionary buyers.',
        ],
      },
      {
        heading: 'Grand Prix Village, Grand Prix South & Mallet Hill',
        paragraphs: [
          'These exclusive equestrian communities continue to be the premier equestrian areas in Wellington due to their proximity to the showgrounds.',
          'During the current survey period, 57 acres in 13 sales transactions occurred, totaling over $117,000,000 in sales, representing a blended average sale price of $2.6mm p/ac for improved properties. At present over 20 properties are listed and available for sale in this section at consistent listed pricing of $2,000,000\u2013$2,500,000 per acre, reflecting the closest bid-ask spread in our survey.',
        ],
      },
      {
        heading: 'Southfields / Sections 21 & 22',
        paragraphs: [
          'Wellington\u2019s original equestrian enclave boasts the highest concentration of trophy polo & equestrian developments including The International Polo Club (IPC), Grand Champions Polo Club, White Birch Polo, the Global Dressage Facility, Palm Beach Equine Sports Complex, Crab Orchard, Lassergut, and Deeridge Farm.',
          'This area reported the single largest percentage of acreage sold in the past two years, including the historical sale of IPC and Isla Carroll comprising over 248 acres for $72,000,000 to affiliates of WEP, and the sale of Crab Orchard for $20,000,000, equating to $500,000 per acre.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail remains Wellington\u2019s premier residential equestrian small-lot alternative, offering 2\u20133 acre lots with homes and stables all within close proximity to the showgrounds.',
          'In the past 24 months, Saddle Trail recorded 17 sales totaling over $39,800,000, and averaging $930,000 p/ac for improved properties. This represents a 10% increase in per acre average sale prices, but a 46% decline in actual sales transactions since our last report. Currently over 21 improved properties are listed and available for sale in this section at an average list price of $1,000,000 p/ac; reflecting a dramatic increase in available supply.',
        ],
      },
      {
        heading: 'Palm Beach Point & SunGlade Ranches',
        paragraphs: [
          'Since our last report, this area recorded 15 sales, total transactional volume of over $58mm, with improved properties averaging $625,000 p/ac and high points exceeding $1,500,000 p/ac. For the first time in the last 10 years, sales volume in PB Point declined in volume while average prices increased by over 20%.',
          'Currently over 28 properties are listed for sale in this section at average asking prices of $717,640 p/ac; which is almost double the for-sale inventory at 16% higher pricing than previously reported in 2015.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29 & 32',
        paragraphs: [
          'In the past 24 months, 12 sales totaling 106 acres and over $36,000,000 have been executed in these sections. Improved property sale values averaged $504,000 p/ac and unimproved land sales averaged $222,000 p/ac; reflecting modest declines from the previous reported period.',
          'Currently over 17 properties are listed for sale in these sections at average asking prices of $477,000 p/ac; which is more than triple the inventory and at more than 63% higher asking prices than reported in our last survey. The largest component of this inventory is the current listing of La Lechuza Polo for $39,000,000 or $629,000 p/ac.',
        ],
      },
      {
        heading: 'Section 27',
        paragraphs: [
          'Section 27, originally referred to as the \u201cMeadows\u201d, is located between 40th & 50th St. and between 120th Ave and 130th Ave. S. This area includes a mix of equestrian farms and trophy polo properties including the Equelus, San Saba, Las Monjitas, Pony Express, Santa Clara and Patagones Polo complexes.',
          'In the past 24 months, only 2 sales occurred in this section at relative bargain pricing of only $212,000 p/ac. Currently 4 major properties are listed for sale in this section including Pepacton Polo and Skara Glen at an average asking price of $729,000 p/ac, reflecting the largest bid-ask spread in our survey.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Section 28, located along prestigious South Shore Blvd., continues to be one of the most closely held equestrian areas in Wellington. In the past 2 years, notable sales have occurred in this area including the impressive $44,000,000 assemblage of over 90 acres including the former Simpatico Polo farm.',
          'Section 28 is also the location of the very successful South Forty Polo Club; the only fractional-equity polo club in the United States. In the past 2 years, 4 properties have been sold in this club, the most recent by Atlantic Western at record pricing of $460,000 p/ac. Meanwhile, several unusually large trophy properties are currently available in this section including the recently developed 40 acre western sub-division of Winsome Farm, and the 73 acre Jan Pamela Polo Complex offered by Atlantic Western which includes 3 polo fields and equestrian infrastructure.',
        ],
      },
      {
        heading: 'Section 33 / Palm Glade',
        paragraphs: [
          'Section 33, otherwise known as Palm Glade, is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south and is considered one of the more private locations in the Equestrian Preserve.',
          'In the past 2 years this area recorded 7 sales on 48 acres at an average of $352,000 per acre reflecting a slight decline since our last report. Currently 9 improved properties are listed and available for sale in this section at an average list price of $590,000 p/ac; reflecting a 17% decline in average asking price since our last report and a 67% bid-ask spread, one of the widest in our survey.',
        ],
      },
      {
        heading: 'Section 34 / Wellington Preserve',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this section is now one of Wellington\u2019s most important polo concentrations including Atlantic Western\u2019s representation of Valiente Polo in their development of the largest private polo facility in Wellington\u2019s history.',
          'In the past 2 years, the Zacara Polo Complex was sold to affiliates of Grand Champions Polo and the La Indiana Polo Team is under construction for their 50+ acre polo complex. The few remaining tracts listed for sale in this area are now averaging asking prices of $250,000 p/ac and higher.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'Located on Flying Cow Rd. in western Wellington, Rustic Ranches has enjoyed robust absorption in the past several years by offering the best value for equestrian property at comparable Loxahatchee pricing. In the past 2 years, 13 transactions on 76 acres have traded at an average price of $80,000 p/ac, reflecting a substantial increase from previous data.',
          'Easy access to a multi-purpose path allowing equestrian access to the International Horse Show, adjacency to the popular Environmental Preserve, and convenient proximity to new commercial development on Southern Blvd. positions Rustic Ranches to continue to outperform in the near term. Average list prices on improved land have accelerated to over $180,000 p/ac with unimproved asking prices now averaging over $120,000 p/ac.',
        ],
      },
      {
        heading: 'Government, Infrastructure & Development',
        paragraphs: [
          'Affiliates of WEP are seeking approvals to materially redevelop portions of IPC into higher density residential and commercial uses. As of the writing of this report, the applicant has received initial approvals from one of several preliminary governmental advisory committees. We forecast that this plan, if approved and executed, could have a meaningful impact on Wellington equestrian venues and values.',
          'While the potential diminishment and possible elimination of world class polo infrastructure concerns many industry participants, similar to the market\u2019s reaction to Palm Beach Polo\u2019s contraction in the late 1990\u2019s, Atlantic Western predicts that such impact, while reducing near term supply, could also push the value of the fewer remaining polo properties higher in the intermediate term.',
        ],
      },
      {
        heading: 'Municipal Roadway & Traffic Patterns',
        paragraphs: [
          'Because of the delicate sensitivity of roads and traffic vs. equestrian interests, new roadway projects always have a profound impact on Wellington\u2019s Equestrian Preserve. One such project is the extension of Lake Worth Rd. (aka Gracida Way) which will extend from its current terminus at South Shore Blvd. west all the way to South Rd. and form a new southern entrance to the showgrounds.',
          'Currently underway and estimated for final completion in 2017, we forecast this will materially and favorably impact property values that enjoy access to this new corridor; including the Jan Pamela Property, currently listed by Atlantic Western; the largest available tract closest to the showgrounds \u2014 a 73 acre tract with three tournament polo fields, 63 stalls and turn-key polo/equestrian infrastructure, approximately one-half mile from the International Horseshow Grounds and zoned to allow subdivision into seven 10-acre farms.',
        ],
      },
      {
        heading: 'Surrounding Land Update',
        paragraphs: [
          'In May 2016, Atlantic Western completed the sale of the iconic Gulfstream Polo Club to affiliates of Pulte/Divosta Homes; representing one of the larger 2016 land sales in Palm Beach County. Atlantic Western currently is offering the last component of this assemblage; a 37 acre site with pending entitlements that will potentially accommodate mixed use/commercial development.',
          'These sales and the unfortunate elimination of Gulfstream\u2019s polo club infrastructure has and will continue to add market pressure from polo users/buyers seeking alternatives for polo stabling and training facilities. As a result, we forecast displaced polo demand favorably impacting the Wellington market, AG Reserve areas of the 441 corridor, Loxahatchee as well as select areas of Martin County, in the near term.',
          'In anticipation of these trends, Atlantic Western is currently offering a variety of interesting alternative and affordable land listings including numerous properties situated along the US 441 corridor south of Wellington; most notably 145 acres located on the strategic corner of Boynton Beach Blvd. and US 441. This tract is ideal for private equestrian/polo development and is zoned AGR Conservation which permits equestrian uses. Atlantic Western is also currently advising the owners of Port Mayaca Polo Club in southern Martin County where plans are being formed to begin offering exclusive equestrian polo properties for sale in 2018.',
        ],
      },
    ],
  },
  {
    slug: '31-years-new-website-100-million',
    title: 'Atlantic Western Celebrates 31 Years with New Website and $100 Million Milestone',
    category: 'Firm News',
    date: '2016',
    excerpt:
      'The firm marked 31 years in business with the launch of a new website and the announcement of another $100 million in transactions.',
    body: [
      'Atlantic Western celebrated 31 years in business with the launch of a new company website and the announcement of another one hundred million dollars in completed transactions.',
      'The milestone underscored more than three decades of leadership in Florida\u2019s equestrian, agricultural and development land markets.',
    ],
  },
  {
    slug: 'largest-pb-county-land-deal-2016',
    title: 'Atlantic Western Closes One of Palm Beach County\u2019s Largest Land Deals in 2016',
    category: 'Press Release',
    date: 'May 2016',
    excerpt:
      'The firm closed one of the largest land deals in Palm Beach County for 2016.',
    body: [
      'Atlantic Western closed one of Palm Beach County\u2019s largest land transactions of 2016.',
      'The deal reinforced the firm\u2019s position as a leading broker of major agricultural and development land in the region.',
    ],
  },
  {
    slug: 'land-report-interview-brad-scherer-2013',
    title: 'Land Report Magazine Interviews Brad Scherer on the Wellington Market',
    category: 'Media',
    date: 'December 2013',
    excerpt:
      'Eric O\u2019Keefe, publisher and editor of Land Report Magazine, interviewed Brad Scherer on the Wellington land market.',
    body: [
      'Eric O\u2019Keefe, publisher and editor of Land Report Magazine, interviewed Atlantic Western founder Brad Scherer about the Wellington land market.',
      'The conversation drew on Scherer\u2019s decades of experience to explore the dynamics of one of the world\u2019s most unique real estate markets.',
    ],
  },
  {
    slug: '250-million-transactions-2010-2011',
    title: 'Atlantic Western Reports Over $250,000,000 in Transactions for 2010\u20132011',
    category: 'Press Release',
    date: '2011',
    excerpt:
      'The firm reported more than $250 million in transactions over the 2010\u20132011 period.',
    body: [
      'Atlantic Western reported over $250,000,000 in transactions for the 2010\u20132011 period, one of the most productive stretches in the firm\u2019s history.',
      'The volume reflected the firm\u2019s ability to execute across market cycles in the equestrian, agricultural and development land sectors.',
    ],
  },
  {
    slug: 'wellington-land-report-volume-xi-2015',
    title: 'The Wellington Land Report \u2013 2015',
    category: 'Land Report',
    date: '2015',
    pdfUrl: '/reports/wellington-land-report-2015.pdf',
    subtitle:
      'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 August 2015 \u00b7 Volume XI',
    excerpt:
      '2015 Equestrian Land Summary: \u201cReturn to the Top.\u201d Over 138 transactions traded 800 acres for $412,545,000 \u2014 a 45% jump in volume and record $515,000 p/ac pricing \u2014 as raw-land appreciation outpaced improved property 7x and Atlantic Western forecast a shift toward repositioning existing improvements.',
    body: [
      'Since 1983, Atlantic Western remains one of Wellington\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in identifying market trends, opportunities and values, we periodically publish the Wellington Land Report. In this report, our eleventh volume, we examine market trends and developments that have occurred since our 2013 report, and which deserve special mention and reflection.',
    ],
    table: {
      caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2008\u20132015',
      columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
      rows: [
        ['2008\u201309', '$99,120,000', '$420,000', '236 acres'],
        ['2009\u201311', '$179,377,509', '$273,000', '657 acres'],
        ['2011\u201313', '$301,162,350', '$323,000', '931 acres'],
        ['2013\u201315', '$412,545,347', '$515,000', '799 acres'],
      ],
    },
    sections: [
      {
        heading: 'Current Market Summary',
        paragraphs: [
          'Many of the forecasts and trends outlined in our last report have proven out. Wellington\u2019s Equestrian and land market has \u201creturned to the top\u201d with robust price appreciation exceeding previous market cyclical highs. In the past two years, over 138 Wellington equestrian and land transactions occurred on 800 acres for an astounding $412,545,000 in total sales, reflecting a 45% increase in transaction volume, a 37% increase in total dollar sales, and a 60% increase in overall average pricing, to a record $515,000 per acre.',
          'Average prices for unimproved land increased to just over $308,000 per acre, representing a 75% increase over the previous two-year period, while average sales prices for improved properties increased 10% to $637,000 per acre. Atlantic Western sees this trend continuing. At present, more than 1,000 acres of Wellington Equestrian properties are listed for sale at an average asking price of $587,000 per acre, reflecting a very low 13% bid-ask spread premium over recent average sales prices.',
          'These impressive statistics, however, mask the dramatic value premiums of those properties enjoying closer proximity to the most sought-after equestrian amenities, such as the Wellington Equestrian Festival Showgrounds, access to the equestrian trail system, and/or access to the most prominent roadways. While there has always been a significant value disparity between exceptionally located properties offering \u201cski-in/ski-out\u201d attributes versus those that do not, we see this value gap widening and continuing to appreciate at a faster pace than in previously reported periods.',
        ],
      },
      {
        heading: 'Macro-Trends',
        paragraphs: [
          'In 2013, we noted that only 8% of Wellington\u2019s 7,500+ acre South District Equestrian Preservation Area remained unimproved. In the past two years, considerable absorption and development of these few raw tracts has reduced supply even more, with corresponding increases in value. Our 2013 forecast had been most bullish on raw land and development opportunities because of the significant value disparity between available raw land and improved property values. That forecast proved accurate: raw land price appreciation outpaced improved property appreciation by a factor of 7x over the following two years.',
          'However, Atlantic Western now sees this historic trend reaching a tipping point due to the near buildout of the Equestrian Preserve, a diminishing supply of available raw land at much higher prices, and a notable increase in development costs influenced by burdensome municipal regulations. While Wellington\u2019s historic supply of raw land and relatively low development cost traditionally dampened resale price appreciation for improved properties, for the first time in Wellington\u2019s history we predict that future raw-land development and new-project construction will diminish as a percentage of total sales activity.',
          'Over the next two to three years, Atlantic Western forecasts that higher price appreciation and investment returns will be more likely realized from remodeling and repositioning improved properties than from the historical trend of acquiring and developing raw land.',
        ],
      },
      {
        heading: 'Grand Prix Village & Mallet Hill',
        paragraphs: [
          'These exclusive equestrian communities have long been recognized as the premier equestrian areas in Wellington due to their proximity to the Showgrounds. During the current survey period, an impressive 80 acres across 16 sales transactions traded, totaling more than $121 million in sales, representing a blended average sale price of $1.9 million per acre \u2014 a 32% price increase over the prior two years.',
          'A considerable component of this activity was the sellout of Grand Prix South, which recorded median price points of $950,000 per acre for unimproved tracts. At present, 14 improved properties are listed and available for sale at an average list price of $2.178 million per acre, reflecting a bid-ask spread of only 14%.',
        ],
      },
      {
        heading: 'Southfields / Sections 21 & 22',
        paragraphs: [
          'Wellington\u2019s original equestrian enclave boasts the closest-held and highest concentration of polo and equestrian amenities, including The International Polo Club, Grand Champions Polo Club, White Birch Polo Club, the International Dressage Facility, Palm Beach Equine Sports Complex, Crab Orchard Polo, Isla Carroll Polo, Deeridge Farm, together with numerous equestrian and residential components.',
          'In the past two years, 6 transactions occurred in this section averaging $334,000 per acre, most influenced by Grand Champions\u2019 acquisition of 38 acres from Palm Beach Polo affiliates. Currently, 9 improved properties are listed for sale at an average list price of $832,000 per acre, a bid-ask spread of more than 149%, reflecting one of the highest asking-price premiums relative to sales in the survey.',
        ],
      },
      {
        heading: 'Saddle Trail',
        paragraphs: [
          'Saddle Trail remains Wellington\u2019s premier residential equestrian small-lot alternative, offering two- to three-acre lots with homes and stables within close proximity to the Showgrounds. In the past 24 months, Saddle Trail recorded 32 sales totaling more than $85 million, averaging $844,000 per acre for improved properties. This represented a 90% increase in sales volume over the prior two years, but at static pricing.',
          'At the time, only 7 improved properties were listed for sale at an average list price of $950,000 per acre, reflecting a bid-ask spread of only 12%.',
        ],
      },
      {
        heading: 'Palm Beach Point',
        paragraphs: [
          'For the fifth consecutive reporting period, Palm Beach Point remains one of the most actively traded equestrian sub-markets in Wellington. Since the previous report, the area recorded 32 sales with total transactional volume of more than $81 million. Improved property sales averaged $469,000 per acre, with high points exceeding $1 million per acre, reflecting a 36% increase in average pricing.',
          'Currently, 16 improved properties are listed for sale at an average list price of $619,000 per acre, representing a bid-ask spread of more than 31%.',
        ],
      },
      {
        heading: 'Palm Beach Point East / Sections 29\u201330',
        paragraphs: [
          'In the past 24 months, 9 sales totaling 58 acres and more than $27 million were executed in this section. Improved property sales averaged $602,000 per acre, while unimproved land sales averaged $256,000 per acre, reflecting a 153% increase over the previous reporting period.',
          'At the time, 5 properties were listed for sale, including the 95-acre former Palm Beach Equestrian Center and the Saddle Club development, at an average list price of $293,000 per acre. This represented a bid-ask spread of 14% and one of the best per-acre values in South Wellington.',
        ],
      },
      {
        heading: 'Section 27 / \u201cThe Meadows\u201d',
        paragraphs: [
          'Section 27, originally referred to as the \u201cMeadows,\u201d is located between 40th & 50th St. and between 120th Ave. and 130th Ave. S. The area includes a mix of equestrian farms and major polo properties including Equelus, San Saba, Las Monjitas, Pony Express, Santa Clara and Patagones Polo complexes.',
          'In the past 24 months, 5 sales occurred on 30 acres at average pricing of $206,322 per acre, reflecting a decline in both volume and pricing. At the time, 6 improved properties were listed and available for sale at an average list price of $350,000 per acre, for a bid-ask spread of 69%.',
        ],
      },
      {
        heading: 'Section 28',
        paragraphs: [
          'Section 28, located along prestigious South Shore Blvd., is one of the more mature and closely held equestrian areas in the Village. Only four transactions occurred during the prior two years, but several unusually large trophy properties were available, including the recently developed 40-acre western subdivision of Winsome Farm, the 100-acre Simpatico Polo Farm, and the 73-acre Jan Pamela Polo Complex offered by Atlantic Western, which includes three polo fields and equestrian infrastructure.',
          'Section 28 is also home to South Forty Polo Club, the only fractional-equity polo club in the United States, offering tournament-quality infrastructure exclusively to its 11 owners. Atlantic Western recently sold the only available property within the club at near-record pricing of $338,000 per acre.',
        ],
      },
      {
        heading: 'Section 33',
        paragraphs: [
          'Section 33 is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south and is considered one of the more private locations in the Equestrian Preserve. This area recorded 12 sales on 73 acres, with average pricing of $336,000 per acre for unimproved lands (reflecting 145% appreciation in two years) versus $368,000 per acre for improved properties (reflecting a 13% price decline in the same period).',
          'At the time, 5 improved properties were listed for sale at an average list price of $712,000 per acre, for a bid-ask spread of 111%. Atlantic Western is also offering a turn-key farm in this section at what it describes as the best pricing in the sub-market.',
        ],
      },
      {
        heading: 'Section 34 / Wellington Preserve',
        paragraphs: [
          'Otherwise known as Wellington Preserve, this section experienced the majority of Wellington\u2019s land absorption during 2012\u201313 at very favorable pricing, including Atlantic Western\u2019s representation of Valiente Polo affiliates in their acquisition and development of the largest private polo facility in Wellington\u2019s history.',
          'Since then, 9 new sale transactions occurred on 72 acres at an average price of $194,000 per acre, reflecting a 76% increase in appreciation in two years. At the time, more than 160 acres, including the 100-acre Zacara Polo complex, were listed and available in what had emerged as one of Wellington\u2019s more important polo concentrations.',
        ],
      },
      {
        heading: 'Rustic Ranches',
        paragraphs: [
          'Located on Flying Cow Rd. in western Wellington, Rustic Ranches has enjoyed robust equestrian absorption in the prior four years, offering the best value for equestrian property in Wellington at comparable Loxahatchee pricing. In the past two years, more than 13 transactions on 75 acres traded at an average price of $72,000 per acre, reflecting a 44% increase from prior sales data.',
          'The recent construction of a multi-purpose path allowing golf-cart as well as equestrian access to the Horse Show, and adjacency to the popular Environmental Preserve/Park, positions Rustic Ranches to outperform in the near term. Current average list prices have accelerated to more than $140,000 per acre.',
        ],
      },
      {
        heading: 'Municipal Roadway & Traffic Patterns',
        paragraphs: [
          'Several major new roadway projects have recently been completed and/or are planned that Atlantic Western believes will have a profound impact on Wellington\u2019s Equestrian Preserve. One such project is the planned westerly extension of Lake Worth Rd. from its current terminus at South Shore Blvd. to South Rd.',
          'Estimated for construction in 2016\u201317, the extension is expected to greatly improve access for Palm Beach Point East and Grand Prix South while creating a new \u201csouthern\u201d Showgrounds entrance for exhibitors. Atlantic Western forecasts that the project will materially impact property values enjoying access or close proximity to the new corridor, including the 73-acre Jan Pamela Property \u2014 the largest available tract closest to the Showgrounds, with three tournament polo fields, numerous barns and equestrian infrastructure.',
        ],
      },
      {
        heading: 'Government, Infrastructure & Development Report',
        paragraphs: [
          'The Village of Wellington Government continues implementing new ordinances regulating development and equestrian activity, including increased site planning, platting and other development prerequisites; increased drainage and water retention requirements; expanding requirements and ordinances for manure waste; and expansion of building permit obligations.',
          'These trends are contributing to increased land-development costs, which together with shrinking supply, Atlantic Western forecasts will favorably impact pricing for existing improved properties. Because these issues have direct and indirect long-term impacts on the costs of equestrian activity, development and pricing, land owners are encouraged to stay abreast of changes in government planning, public policies and projects.',
        ],
      },
      {
        heading: 'Gulfstream Polo Club Update',
        paragraphs: [
          'For more than 20 years, Atlantic Western\u2019s principals have been primary market makers for properties near Gulfstream Polo Club, located on Lake Worth Rd. east of Wellington. As discussed in the prior report, Atlantic Western principals assisted in the assemblage, rezoning and $13.5 million sale of 65 acres adjacent to Gulfstream Polo to Lennar Homes, which was then under construction on 250 single-family houses known as Gulfstream Preserve.',
          'During 2015, Atlantic Western also procured the purchase contract for the remainder of Gulfstream Polo Club and surrounding parcels, consisting of 200+ acres, to affiliates of Pulte Homes. Pulte is progressing with development entitlements for a planned 900+ unit residential community, anticipated to close in May\u2013June 2016. Atlantic Western forecasts that this historic event will add to further equestrian land appreciation in Wellington.',
        ],
      },
      {
        heading: 'Southern Blvd. / Loxahatchee',
        paragraphs: [
          'As predicted in the 2011 and 2013 reports, general market expansion has favorably impacted land values and proposed developments along western Southern Blvd. Loxahatchee\u2019s recent incorporation with fairly restrictive land-use ordinances, combined with the planned widening of Southern Blvd., is creating attractive investment opportunities for strategically located parcels and those with unique development entitlements.',
          'Current planned projects include a 75-acre Palm Beach State College campus; a 25-acre Publix shopping center at the northwest corner of B Rd. / Binks Forest and Southern Blvd.; a recently listed and sold 19-acre tract immediately west of that parcel planned for a charter school; a 100-acre mixed-use commercial parcel at the northeast corner of B Rd.; and 9 acres of commercial land between D & E Roads with strategic Southern Blvd. frontage.',
        ],
      },
    ],
  },
  {
  slug: 'wellington-land-report-volume-x-2013',
  title: 'The Wellington Land Report \u2013 2013',
  category: 'Land Report',
  date: '2013',
  pdfUrl: '/reports/wellington-land-report-2013.pdf',
  subtitle:
  'Prepared by Atlantic Western Realty Corporation \u00b7 Brad Scherer, President \u00b7 August 2013 \u00b7 Volume X',
  excerpt:
  '2013 Equestrian Land Summary: \u201cRe-Pricing and Recovery.\u201d Following the 2009\u201310 correction, over 95 transactions traded 931 acres for $301,163,000 \u2014 an 18% jump in deals, 43% more acreage, and a 68% surge in dollar volume \u2014 as the best-priced properties led the recovery.',
  body: [
  'Since 1983, Atlantic Western has been one of Wellington\u2019s leading brokers in significant land and equestrian real estate transactions. To assist our clients in understanding and identifying market trends, opportunities and values, we periodically publish the Wellington Land Report. In this report, our tenth volume, we examine those market trends and developments that have occurred since our 2011 report, and which deserve special mention and reflection.',
  ],
  table: {
  caption: 'Wellington Equestrian Market \u2014 Total Gross Sales 2008\u20132013',
  columns: ['Period', 'Total Gross Sales', 'Avg. Sale Price / Acre', 'Total Acreage Sold'],
  rows: [
  ['2008\u201309', '$99,120,000', '$420,000', '236 acres'],
  ['2009\u201311', '$179,377,509', '$273,025', '657 acres'],
  ['2011\u201313', '$301,162,350', '$323,483', '931 acres'],
  ],
  },
  sections: [
  {
  heading: 'Current Market Summary',
  paragraphs: [
  'Following the 2009\u201310 real estate correction, Wellington\u2019s equestrian land market demonstrated a healthy recovery, including impressive increases in transaction volume, acreage sold and per-acre values. In 2011, Atlantic Western predicted the bottom of the market and favorable conditions for buyers, particularly on properties that were correctly re-priced. Those forecasts proved accurate, evidenced by the surge in transactions subsequently executed.',
  'In the past two years, more than 95 Wellington equestrian land transactions occurred, representing 931 acres and $301,163,000 in total sales; reflecting an 18% increase in transactions, a 43% increase in acres sold, and a 68% increase in total dollar sales. This impressive volume coincided with a 33% increase in overall per-acre pricing. Average prices for unimproved land increased to $176,000 per acre, while land with improvements averaged $578,650 per acre, representing increases of 32% and 51%, respectively.',
  'These trends disguised even larger changes in particular sub-markets, as the least expensive acreage was responsible for the majority of absorption and relative price gains, while some of the historically most expensive areas experienced price reductions. The bottom line: properties that were the most aggressively priced and which offered the best value enjoyed the most sales activity.',
  ],
  },
  {
  heading: 'Macro Market Trends',
  paragraphs: [
  'On a macro view, South Florida\u2019s real estate economy was rebounding, led most impressively by improvements in the residential sector. New housing development demand was re-emerging for entitled lands throughout Palm Beach County and on the periphery of Wellington\u2019s Equestrian Preservation Area. The combination of recent sales and a notable resurgence of demand for both equestrian and residential property was substantially reducing the remaining supply of land available for new development. Atlantic Western predicted these trends would lead to substantial near-term price increases off the bottoms created in the prior cycle.',
  'The majority of Wellington\u2019s equestrian market was already built out. Only 8% of Wellington\u2019s 7,500+ acre South District and Equestrian Preservation Area remained unimproved, much of which was controlled by strong ownership and was not for sale.',
  'For most of Wellington\u2019s history, an abundant supply of vacant land, less restrictive regulations and lower development costs provided buyers with competitive alternatives to purchasing existing improved property, while also serving as a price restraint on resales. Atlantic Western forecast that a dwindling supply of vacant land, substantial increases in regulations and development costs, combined with continued buyer demand, would contribute to significant price increases for improved properties over the following two to three years. This emerging trend presented near-term opportunities for serious buyers, particularly on select trophy and strategic properties that could be acquired for less than replacement cost.',
  ],
  },
  {
  heading: 'Grand Prix Village',
  paragraphs: [
  'The exclusive equestrian community adjacent to the Winter Equestrian Festival was recognized as the premier equestrian area in Wellington due to its proximity to the Showgrounds. During the current survey period, an impressive 94 acres across 15 sales transactions traded, totaling more than $97 million in sales, representing a blended average sale price of $1,032,000 per acre. While this activity reflected a 180% increase in sales volume, it was accelerated by an average per-acre price decline of 22%.',
  ],
  },
  {
  heading: 'Palm Beach Point',
  paragraphs: [
  'For the fourth consecutive reporting period, Palm Beach Point remained the most actively traded equestrian sub-market in Wellington. Since the previous report, the area recorded 26 sales and total transactional volume of more than $46 million. Improved property sales averaged $343,000 per acre, with high points exceeding $900,000 per acre, reflecting a 34% increase in average pricing since the prior report.',
  'Palm Beach Point\u2019s most notable trend was the robust absorption of the few remaining unimproved lots for new construction projects, together with the ongoing renovation of older existing estates. Atlantic Western forecast this trend would continue.',
  ],
  },
  {
  heading: 'Saddle Trail',
  paragraphs: [
  'Saddle Trail remained Wellington\u2019s premier residential equestrian small-lot alternative, offering approximately two-acre lots with homes and stables within close proximity to the Showgrounds. In the past 24 months, Saddle Trail recorded more than $44.67 million in sales, averaging $858,000 per acre for improved properties. This represented a 65% increase in average pricing since the prior report.',
  ],
  },
  {
  heading: 'Palm Beach Point East / Sections 29\u201330',
  paragraphs: [
  'In the previous report, this area had one of the widest bid-ask spreads and largest inventories for sale. In the following 24 months, more than $22 million of property sales were executed, including Atlantic Western\u2019s sale of the 49-acre Saddle Club development and the purchase of the 98-acre Palm Beach Equestrian Center by private interests. These two vacant land sales averaged approximately $101,000 per acre, reflecting two of the best-priced land opportunities recently executed.',
  ],
  },
  {
  heading: 'Section 34 / Wellington Preserve',
  paragraphs: [
  'Section 34, otherwise known as Wellington Preserve, is situated on the south side of South Rd., west of Homeland. This section experienced the most equestrian and polo development during the cycle. In the past two years, more than 350 acres \u2014 representing 41% of Wellington\u2019s entire market absorption \u2014 were acquired by various equestrian and polo interests at prices ranging from approximately $100,000 to $120,000 per acre.',
  'Most notably, in May 2011, a 100-acre tract was acquired by the principal of the Zacara Polo Team for development of a private polo facility, which had since been completed. Atlantic Western also represented the principal of the Valiente Polo Team in the acquisition of 148 acres, thereafter providing land planning and project-management services for a five-polo-field complex that was under construction. Five other polo and equestrian developments were also planned by other recent and pending buyers.',
  'These developments pushed asking prices for the few remaining parcels to more than $148,000 per acre, reflecting some of the most impressive land-value gains of the cycle. Several tracts ideal for polo and equestrian development remained available in what had emerged as one of Wellington\u2019s most important polo concentrations.',
  ],
  },
  {
  heading: 'Section 27 / \u201cThe Meadows\u201d',
  paragraphs: [
  'Section 27, originally referred to as the \u201cMeadows,\u201d is located between 40th & 50th St. and between 120th Ave. and 130th Ave. S. The area includes a mix of equestrian farms and major polo properties including the Equelus, San Saba, Las Monjitas, Pony Express, Santa Clara and Patagones Polo complexes.',
  'In the past 24 months, 6 transactions comprising 44 acres were purchased at prices averaging $135,685 per acre, reflecting some of the most affordable values recorded for smaller improved equestrian properties during the cycle.',
  ],
  },
  {
  heading: 'Section 28',
  paragraphs: [
  'Section 28, located along prestigious South Shore Blvd., was one of the more mature and closely held equestrian areas in the Village, evidenced by larger parcel ownership and few undeveloped or available parcels for sale. Only three transactions occurred in this area over the prior year. Several unusual trophy properties remained available, including the 120-acre Winsome Farm, the 100-acre Simpatico Polo Farm, and the Jan Pamela Polo Complex \u2014 offered by Atlantic Western and consisting of approximately 70 acres, three polo fields and complete equestrian infrastructure.',
  'Section 28 is also home to the successful South Forty Polo Club, the only fractional-equity polo club in the United States, offering tournament-quality field and training infrastructure exclusively to its 11 owners. Atlantic Western was offering the only available polo facility at South Forty for sale at favorable pricing.',
  ],
  },
  {
  heading: 'Section 33',
  paragraphs: [
  'Section 33 is bordered by South Rd. on the north and the Loxahatchee Wildlife Refuge on the south. Considered one of the more private locations in the Equestrian Preserve, the area recorded 7 sales on 69 acres with average pricing of $137,000 per acre for unimproved lands and more than $425,000 per acre for improved properties. With average listings exceeding $700,000 per acre, however, the area continued to reflect one of the highest bid-ask spreads in Atlantic Western\u2019s survey.',
  ],
  },
  {
  heading: 'Government, Infrastructure & Development Report',
  paragraphs: [
  'The Village of Wellington Government continued adopting new ordinances regulating development and equestrian activity, including increased site planning, platting and other development prerequisites; increased drainage and water-retention requirements; expanded requirements and ordinances for manure waste; and expansion of building-permit obligations.',
  'These trends were contributing to increased land-development costs which, together with shrinking supply, Atlantic Western forecast would also impact pricing for existing improved properties. Because these issues have direct and indirect long-term impacts on the costs of equestrian activity, development and pricing, landowners were encouraged to stay abreast of and actively participate in government planning, public policies and projects.',
  ],
  },
  {
  heading: 'Gulfstream Polo Club',
  paragraphs: [
  'For more than 20 years, Atlantic Western had been the primary market maker for properties in Gulfstream Polo Club, located on Lake Worth Rd. east of Wellington. As forecast in the prior report, a significant number of foreclosure and distressed opportunities arising from the previous correction presented historic opportunities for investors. Many of the sales Atlantic Western facilitated since 2009 were considered poised for significant rebound in value as market conditions improved.',
  'In June 2013, principals of Atlantic Western assisted in the assemblage, rezoning and $13.5 million sale of 65 acres within Gulfstream Polo to Lennar Homes, which was expected to break ground on a new 250-unit housing project in 2014. Atlantic Western forecast that re-emerging demand for residential development would continue to present select Gulfstream Polo owners with potential redevelopment and sale opportunities in the near term.',
  ],
  },
  {
  heading: 'Municipal Roadway & Traffic Patterns',
  paragraphs: [
  'Several major roadway projects had recently been completed and/or were planned in the near term that Atlantic Western believed would have a profound impact on Wellington\u2019s Equestrian Preserve. These included the recent paving of South Rd. / 50th St. through to SR 7 / US 441; the planned 2014 westerly extension of Lake Worth Rd. from its then-current terminus at South Shore Blvd.; and planned improvements for South Shore Blvd. south of Lake Worth Rd.',
  'Atlantic Western forecast these and other roadway projects would contribute to a major increase in traffic volume, with selective impacts to certain properties and areas.',
  ],
  },
  {
  heading: 'Other Recreational Land / Agri-Business Opportunities',
  paragraphs: [
  'As discussed in the 2011 report, one asset class heavily impacted by the 2009\u20132010 real estate correction was overly leveraged agricultural property in sub-markets neighboring Wellington, including Loxahatchee, The Acreage, Jupiter and Southern Martin County. The emergence of distressed debt and distressed sellers created extraordinary opportunities for investors to acquire major land tracts offering unique locations, recreational attributes, ongoing agricultural operations and, in some cases, future upside when situated in urban growth corridors.',
  'In the prior 12 months, Atlantic Western had marketed and/or sold more than 2,000 acres in Martin County at what it described as extremely advantageous pricing. Select opportunities remained offering both unique locations and compelling future development potential.',
  ],
  },
  {
  heading: 'Payson Park',
  paragraphs: [
  'One such trophy asset was Payson Park, offered for sale by Atlantic Western for the first time in more than 30 years. The strategic 405-acre tract included irreplaceable thoroughbred training facilities, a historically significant and well-branded going concern, and seasonal boarding operations generating meaningful annual revenues from relationships with some of the industry\u2019s most important thoroughbred trainers and horses \u2014 including 2013 Kentucky Derby winner \u201cOrb.\u201d Call Atlantic Western for more details.',
  ],
  },
  ],
  },
  {
    slug: 'morning-line-july-2013',
    title: 'Morning Line \u2013 July 25, 2013',
    category: 'Media',
    date: 'July 25, 2013',
    excerpt:
      'Atlantic Western was featured in the July 25, 2013 edition of Morning Line.',
    body: [
      'Atlantic Western was featured in the July 25, 2013 edition of Morning Line, which covered developments in the Wellington market.',
      'The coverage highlighted the firm\u2019s ongoing role as a leading voice on Wellington equestrian real estate.',
    ],
  },
  {
    slug: 'land-report-interview-brad-scherer-2015',
    title: '2016 Land Report Interviews Brad Scherer of Atlantic Western',
    category: 'Media',
    date: 'October 2015',
    excerpt:
      'Land Report Magazine interviewed Brad Scherer for its 2016 coverage of the Wellington market.',
    body: [
      'Land Report Magazine interviewed Atlantic Western founder Brad Scherer for its 2016 market coverage, published in October 2015.',
      'Scherer offered his outlook on the Wellington equestrian land market and the trends shaping demand.',
    ],
  },
  {
    slug: 'pulte-plans-over-1000-homes-2016',
    title: 'Pulte Plans Over 1,000 Homes',
    category: 'Media',
    date: 'May 2016',
    excerpt:
      'Coverage of Pulte\u2019s plans to develop more than 1,000 homes on Palm Beach County land, a transaction involving Atlantic Western.',
    body: [
      'Trade coverage detailed Pulte Homes\u2019 plans to develop more than 1,000 homes on Palm Beach County land.',
      'Atlantic Western\u2019s role in the underlying land transaction reflects its longstanding relationships with the nation\u2019s leading homebuilders.',
    ],
  },
]

export type TeamMember = {
  name: string
  title: string
  image?: string
  pdf?: string
  bio: string
  fullBio?: string[]
  focus: string[]
  contact?: {
    email?: string
    office?: string
    cell?: string
  }
}

export const team: TeamMember[] = [
  {
    name: 'Brad Scherer',
    title: 'President & Founder',
    image: '/images/team-brad-scherer.jpg',
    bio: 'Mr. Scherer is owner and founder of the Atlantic Western Companies and is a Licensed Florida Real Estate Broker with 36 years of commercial real estate brokerage, management and finance experience. He has been recognized as a qualified expert on commercial real estate matters in a wide range of judicial venues, including Federal Bankruptcy Court, Federal and State civil courts, and for various municipalities.',
    fullBio: [
      'From 1980 – 1993 Mr. Scherer served in a variety of senior bank officer positions primarily focused on non-performing asset management including:',
      'Real Estate Loan Officer for First National Bank in Palm Beach, Florida (now Wells Fargo Bank) and was responsible for the workout of a $65mm troubled construction loan portfolio;',
      'Senior Vice President and Workout Division Head for City Federal Savings Bank and the Resolution Trust Corporation responsible for the workout and disposition of a $200mm troubled debt portfolio;',
      'Senior Vice President and Regional Head of Workouts for Midlantic Bank/PNC Bank; responsible for the fast-track management and liquidation of a $300mm portfolio of non-performing commercial real estate and loan assets in Florida.',
      'Mr. Scherer holds a B.A. in Economics and Finance from the University of Virginia and graduated as a 2nd lieutenant from Culver Military Academy. For more than 40 years, Mr. Scherer played competitive high goal polo, both nationally and internationally, achieving a 5-goal rating outdoors and an 8-goal rating indoors.',
    ],
    focus: ['Equestrian & Polo Properties', 'Land & Development', 'Investment Advisory'],
    contact: {
      email: 'Bscherer@atlantic-western.com',
      office: '561.832.3400 x2',
      cell: '561.308.2746',
    },
  },
  {
    name: 'Preston Lamar Baez',
    title: 'Residential, Equestrian & Ranch Sales',
    image: '/images/team-preston-baez.jpg',
    bio: 'Mr. Baez grew up in Belle Glade, Florida, surrounded by agriculture, which fostered his deep connection to the land. His wife Brittney Baez\u2019s family has a well established Florida ranching legacy in the multi-generational ownership and operation of the legendary McDaniel Ranch. Since 2018 Mr. Baez has assisted in managing one of the family\u2019s cattle ranches, The 36 Bar, located in Yeehaw Junction, Florida.',
    fullBio: [
      'Since 2010, Mr. Baez has worked in Wellington, Florida as a Physiologist and Physical Therapy Trainer at Athletes Advantage. Mr. Baez\u2019s diversified clientele includes equestrian, sports teams and adult fitness population focusing on personalized client care. He applies that same attention to detail and client-centered approach to real estate, helping buyers and sellers make informed decisions based on their unique needs.',
      'Mr. Baez holds an AS degree from South University, a BS from Bridgewater College of Virginia and a Master\u2019s degree from Florida State.',
    ],
    focus: ['Residential Sales', 'Equestrian & Ranch', 'Cattle & Agriculture'],
  },
  {
    name: 'Laura Linfoot',
    title: 'Residential, Equestrian & Ranch Sales',
    image: '/images/team-laura-linfoot.jpg',
    bio: 'Ms. Linfoot is a licensed real estate sales agent with Atlantic Western Realty Corporation, and has over 20 years\u2019 experience in polo and equestrian management and sales.',
    fullBio: [
      'Since 2007, Ms. Linfoot has served as the general manager of Port Mayaca Polo Club, located in Port Mayaca, Florida, managing over 500 acres including providing asset management services on private farm holdings and running the day-to-day operations of the entire 10 field polo club and managing a 1,000+ acre Property Owner\u2019s Association. Ms. Linfoot is experienced in turf, livestock and ranch management, veterinary matters, as well as horse training and breeding. In 2002, she graduated cum laude with honors from Texas A&M University with a bachelor of science degree, and holds sports turf management certification from Ohio State University.',
      'Ms. Linfoot assists Atlantic Western Realty Corp. in residential, equestrian and ranch sales in the Martin, Okeechobee and St. Lucie County areas.',
    ],
    focus: ['Residential Sales', 'Equestrian & Ranch', 'Polo Club Management'],
    contact: {
      email: 'llpinkpony@gmail.com',
      cell: '772-228-0115',
    },
  },
]

export type OfferingListing = {
  image?: string
  pdf?: string
  name: string
  sqft?: string
  acres?: string
  saleOrLease?: string
  address?: string
  description?: string
  leaseRate?: string
  salePrice?: string
  status?: string
  county?: string
  category?: string
  href?: string
  brochure?: string
  website?: string
}

export type Offering = {
  slug: string
  title: string
  href: string
  image: string
  imageAlt: string
  description: string
  intro?: string
  listings?: OfferingListing[]
  counties?: string[]
  filterByCounty?: boolean
}

export const offerings: Offering[] = [
  {
    slug: 'florida-office-industrial',
    title: 'Florida Office & Industrial',
    href: '/florida-office-industrial',
    image: '/images/transaction-bank-of-america-office.png',
    imageAlt: 'Bank of America office building complex in West Palm Beach, Florida',
    description:
      'Class A and value-add office, flex and industrial assets across South and Central Florida.',
    intro:
      'A representative selection of office, flex and industrial assets Atlantic Western has marketed for sale and lease across South and Central Florida — from single-tenant condominiums to multi-building distribution complexes.',
    listings: [
      {
        name: 'Pompano Industrial Complex',
        image: '/images/offerings-Pompano-Industrial-Complex.jpg',
        pdf: '/reports/offerings-Pompano-Industrial-Complex.pdf',
        sqft: '78,764 SF',
        saleOrLease: 'Sale or Lease',
        address: '601 NW 12th Ave, Pompano Beach, FL',
        description:
          'Just west of I-95. Three contiguous industrial buildings ranging from 24,000 SF to 29,000 SF each, totaling 76,764 SF available for single or multiple tenants.',
        leaseRate: '$5.50 PSF NNN',
        salePrice: '$5,500,000 ($69 PSF)',
        status: 'Off Market',
      },
      {
        name: 'Flex & Warehouse Facility',
        image: '/images/offerings-Flex-and-Warehouse-Facility.jpg',
        pdf: '/reports/offerings-Flex-and-Warehouse-Facility.pdf',
        sqft: '87,317 SF',
        saleOrLease: 'For Sale',
        address: 'Palm Beach Gardens, FL',
        description:
          'Situated on 10.3 acres with a 61,317 SF air-conditioned warehouse, a 26,000 SF flex office building, and an outparcel approved for an additional 40,000 SF of office space.',
        salePrice: '$6,700,000',
        status: 'Sold',
      },
      {
        name: 'Bank Foreclosure',
        image: '/images/offerings-Bank-Foreclosure-Fort-Lauderdale-Office.jpg',
        sqft: '3,959 SF',
        saleOrLease: 'For Lease',
        address: '3900 SW 30th Avenue, Fort Lauderdale, FL',
        description: 'Suites 1 & 2 are combined as one suite.',
        leaseRate: '$14 NNN',
        status: 'Sold',
      },
      {
        name: 'Wellington Reserve Office Condominium',
        image: '/images/offerings-Wellington-Reserve-Office-Condominium.jpg',
        pdf: '/reports/offerings-Wellington-Reserve-Office-Condominium.pdf',
        sqft: '15,800 SF',
        saleOrLease: 'For Sale',
        address: '1037 SR 7, Wellington, FL',
        description: 'Available for immediate occupancy. Third floor, Building B.',
        salePrice: '$1,075,000',
        status: 'Sold',
      },
      {
        name: 'Industrial Research, Manufacturing & Distribution Space',
        image: '/images/offerings-Industrial-Research-Manufacturing-and-Distribution-Space.jpg',
        pdf: '/reports/offerings-Industrial-Research-Manufacturing-and-Distribution-Space.pdf',
        sqft: '37,978 – 145,518 SF',
        saleOrLease: 'Sale or Lease',
        address: 'Mangonia Park, FL',
        description:
          'Available for immediate occupancy. Dock-high industrial space with 30% office and 107,500 SF contiguous.',
        status: 'Sold',
      },
      {
        name: 'Light Industrial Flex Condominium Units',
        image: '/images/offerings-Light-Industrial-Flex-Condominium-Units.jpg',
        pdf: '/reports/offerings-Light-Industrial-Flex-Condominium-Units.pdf',
        saleOrLease: 'For Sale',
        address: '545 NW Mercantile Place, Port St. Lucie, FL',
        description: 'Units 118 & 119. Available for immediate occupancy.',
        salePrice: 'Unit 118: $57,600 ($40 PSF) · Unit 119: $80,400 ($40 PSF)',
        status: 'Both Units Sold',
      },
      {
        name: 'Warehouse / Industrial Facility',
        image: '/images/offerings-Warehouse-Industrial-Facility.jpg',
        pdf: '/reports/offerings-Warehouse-Industrial-Facility.pdf',
        sqft: '70,000 SF',
        saleOrLease: 'For Sale',
        address: 'Airport Industrial Park, Ft. Pierce, FL',
        description: 'Available for immediate occupancy.',
        salePrice: '$1,500,000 ($21.43 PSF)',
        status: 'Sold',
      },
      {
        name: 'Town Square',
        image: '/images/offerings-Town-Square.jpg',
        pdf: '/reports/offerings-Town-Square.pdf',
        sqft: '16,000 SF on four floors',
        saleOrLease: 'For Sale',
        address: '55 NE 5th Ave, Delray Beach, FL',
        description: 'Located in the heart of downtown Delray Beach.',
        status: 'Sold',
      },
      {
        name: 'Reflections Office Centre',
        image: '/images/offerings-Reflections-Office-Centre.jpg',
        saleOrLease: 'For Sale',
        address: '450 & 400 S. Australian Ave, West Palm Beach, FL',
        status: 'Sold',
      },
    ],
  },
  {
    slug: 'florida-retail',
    title: 'Florida Retail',
    href: '/florida-retail',
    image: '/images/transaction-universal-plaza-power-center.png',
    imageAlt: 'Universal Plaza power center retail plaza in Lauderhill, Florida',
    description:
      'Anchored and unanchored neighborhood centers, power centers and single-tenant net lease.',
    intro:
      'Anchored and unanchored shopping centers, power centers and commercial condominiums Atlantic Western has represented across South Florida\u2019s most heavily trafficked retail corridors.',
    listings: [
      {
        name: 'Magnolia Court Commercial Condominium',
        image: '/images/offerings-Magnolia-Court-Commercial-Condominium.jpg',
        pdf: '/reports/offerings-Magnolia-Court-Commercial-Condominium.pdf',
        sqft: 'Units from 960 to 4,855 SF',
        saleOrLease: 'For Sale',
        address: 'Dixie Hwy, West Palm Beach, FL',
        description:
          'Excellent visibility on Dixie Hwy close to downtown West Palm Beach, CityPlace and Palm Beach.',
        status: 'Sold',
      },
      {
        name: 'Palm Aire Plaza',
        image: '/images/offerings-Palm-Aire-Plaza.jpg',
        sqft: '130,000 SF',
        saleOrLease: 'For Sale',
        address: 'US 1 & Hillsboro Blvd, Deerfield Beach, FL',
        description: 'New acquisition. Complete renovation and expansion of Publix underway.',
        status: 'Sold',
      },
      {
        name: 'Universal Plaza',
        image: '/images/offerings-Magnolia-Court-Commercial-Condominium-Universal-Plaza.jpg',
        sqft: '230,000 SF',
        saleOrLease: 'For Sale',
        address: 'SWC Commercial Blvd & University Dr, Lauderhill, FL',
        description:
          'New 230,000 SF project under construction, anchored by a 175,000 SF Super Target and Eckerd, with 30,000 SF of new retail space.',
        status: 'Sold',
      },
      {
        name: 'Twin Oak Plaza',
        image: '/images/offerings-Twin-Oak-Plaza.jpg',
        sqft: '114,000 SF',
        saleOrLease: 'For Sale',
        address: '3200 Davie Boulevard, Fort Lauderdale, FL',
        description:
          'Established shopping center anchored by Winn-Dixie, Family Dollar, Denny\u2019s, H&R Block, Sally Beauty and others. 132,000 people within a 3-mile radius, with easy access and ample parking.',
        status: 'Sold',
      },
    ],
  },
  {
    slug: 'florida-commercial-development-land',
    title: 'Commercial & Development Land',
    href: '/florida-commercial-development-land',
    image: '/images/transaction-tuttle-royale.png',
    imageAlt: 'Aerial view of the Tuttle Royale mixed-use development tract in Royal Palm Beach, Florida',
    description:
      'Entitled and raw development tracts positioned for residential, mixed-use and commercial growth.',
    intro:
      'For over 35 years, Atlantic Western has focused on agricultural, commercial and development land throughout South and Central Florida, executing over $700,000,000 in sales and advisory assignments. Beyond brokerage, we provide full land advisory services including valuation, feasibility, due diligence, and development and construction management.',
    counties: [
      'Palm Beach County',
      'Martin & St. Lucie Counties',
      'Broward & Miami-Dade Counties',
    ],
  },
  {
    slug: 'equestrian-polo-agricultural-land',
    title: 'Equestrian, Polo & Agricultural Land',
    href: '/equestrian-polo-agricultural-land',
    image: '/images/equestrian-polo-agricultural-hero.png',
    imageAlt: 'Aerial view of a Wellington-area equestrian and polo estate with paddocks, barns and a lake',
    description:
      'Equine estates, turn-key polo facilities and large agricultural and ranch holdings.',
    intro:
      'For over 35 years, Atlantic Western has been one of Wellington\u2019s primary market makers for high-value equestrian and agricultural land. Browse our current and past offerings across Palm Beach County and Martin/St. Lucie Counties below.',
    filterByCounty: true,
    counties: ['Palm Beach County', 'Martin/St. Lucie Counties'],
    listings: [
      // ---- Palm Beach County ----
      {
        name: 'Palm Beach Equine Sports Complex',
        image: '/images/offerings-Palm-Beach-Equine-Sports-Complex.jpg',
        county: 'Palm Beach County',
        category: 'Equestrian Commercial',
        acres: '42 acres',
        saleOrLease: 'For Sale',
        address: 'Pierson Rd, Wellington, FL',
        description: 'Multi-barn commercial equine center.',
        salePrice: 'Call for Details',
        status: 'Sold',
      },
      {
        name: 'Redbeck Loxahatchee',
        image: '/images/offerings-Rebdeck-Loxahatchee.jpg',
        pdf: '/reports/offerings-Rebdeck-Loxahatchee.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian',
        acres: '5 acres',
        saleOrLease: 'For Sale',
        address: 'D Road Equestrian Way, Loxahatchee, FL',
        description:
          'Turn-key equestrian farm less than six miles from the Wellington Equestrian Festival, offering privacy and state-of-the-art improvements including a 9-stall center-aisle barn, apartments, Wordley Martin riding arena, covered viewing pavilion and irrigated paddocks. Offered turn-key with furniture, fixtures and equipment.',
        salePrice: 'Reduced to $2,150,000',
        status: 'Sold',
      },
      {
        name: 'Everglades Refuge Residence and Farm',
        image: '/images/offerings-Everglades-Refuge-Residence-and-Farm.jpg',
        pdf: '/reports/offerings-Everglades-Refuge-Residence-and-Farm.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian Farm & Homestead',
        acres: '9 acres',
        saleOrLease: 'For Sale',
        address: '13593 60th St S., Wellington, FL',
        description:
          'End-of-road privacy across two adjacent tracts improved with a residence and barn, offered turn-key.',
        salePrice: '$3,700,000',
        status: 'Sold',
      },
      {
        name: 'Hurlingham Estate',
        image: '/images/offerings-Hurlingham-Estate.jpg',
        pdf: '/reports/offerings-Hurlingham-Estate.pdf',
        county: 'Palm Beach County',
        category: 'Residential Estate',
        acres: '1.15 acres',
        saleOrLease: 'For Sale',
        address: '2981 Hurlingham Dr., Wellington, FL',
        description: 'The finest residential estate in Palm Beach Polo & Country Club.',
        salePrice: '$15,000,000',
        status: 'Sold',
      },
      {
        name: 'Windsome Estates Replat Lots 1-4',
        image: '/images/offerings-Windsome-Estates-Replat-Lots-1-4.jpg',
        pdf: '/reports/offerings-Windsome-Estates-Replat-Lots-1-4.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '40 acres',
        saleOrLease: 'For Sale',
        address: '13600-13900 Indian Mound Rd., Wellington, FL',
        description: 'The most land, at the best price, closest to the WEF Horseshow.',
        salePrice: '$14,000,000',
        status: 'Sold',
      },
      {
        name: 'The Meadows Ranch',
        image: '/images/offerings-The-Meadows-Ranch.jpg',
        pdf: '/reports/offerings-The-Meadows-Ranch.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '20 acres',
        saleOrLease: 'For Sale',
        address: '4193 & 4195 120th Ave. S., Wellington, FL',
        description:
          'One of the largest equestrian land tracts closest to the International Polo Club, with upside from equestrian or polo re-development and/or sub-division.',
        salePrice: '$5,900,000 (reduced to $4,900,000)',
        status: 'Sold',
      },
      {
        name: 'Mockingbird Farm \u2013 Palm Beach Point East',
        image: '/images/offerings-Mockingbird-Farm-Palm-Beach-Point-East.jpg',
        pdf: '/reports/offerings-Mockingbird-Farm-Palm-Beach-Point-East.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian/Polo Land',
        acres: '5 acres',
        saleOrLease: 'For Sale',
        address: '14655 Palm Beach Point Blvd., Wellington, FL',
        salePrice: '$1,550,000',
        status: 'Sold',
      },
      {
        name: 'Stables Way Equestrian Farm',
        image: '/images/offerings-Stables-Way-Equestrian-Farm.jpg',
        pdf: '/reports/offerings-Stables-Way-Equestrian-Farm.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian',
        acres: '10 acres',
        saleOrLease: 'For Sale',
        address: '4980 Stables Way, Wellington, FL',
        description:
          'A 10-acre farm with home, complete equestrian infrastructure and site plan approved for a new barn.',
        salePrice: '$3,600,000',
        status: 'Sold',
      },
      {
        name: 'Travieso South 40 Polo Facility',
        image: '/images/offerings-Travieso-South-40-Polo-Facility.jpg',
        county: 'Palm Beach County',
        category: 'Equestrian/Polo Land',
        acres: '7.5 acres',
        saleOrLease: 'For Sale',
        address: '4880 Pelham Cir., South 40 Polo Club, Wellington, FL',
        description: '45-stall barn, 4 apartments and 21 paddocks.',
        salePrice: 'Reduced to $3,400,000',
        status: 'Off Market',
      },
      {
        name: 'Windsome Farm',
        image: '/images/offerings-Windsome-Farm.jpg',
        pdf: '/reports/offerings-Windsome-Farm.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '80 acres',
        saleOrLease: 'For Sale',
        address: '13560 Indian Mound Rd., Wellington, FL',
        description:
          'The largest trophy equestrian estate available in Wellington. Exquisitely developed turn-key estate with a 52-stall stable, Grand Prix and Dressage training rings, multiple residences and support infrastructure.',
        salePrice: '$25,000,000',
        status: 'Sold',
      },
      {
        name: 'San Saba Polo Farm',
        image: '/images/offerings-San-Saba-Polo-Farm.jpg',
        pdf: '/reports/offerings-San-Saba-Polo-Farm.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '55 acres',
        saleOrLease: 'For Sale',
        address: 'Wellington, FL',
        description: '55 acres with 2 polo fields, stabling and facilities.',
        salePrice: '$12,000,000 ($218,000 p/ac)',
        status: 'Sold',
      },
      {
        name: 'West Boynton AG Reserve Tract',
        image: '/images/offerings-West-Boynton-AG-Reserve-Tract.jpg',
        pdf: '/reports/offerings-West-Boynton-AG-Reserve-Tract.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian & Agricultural Land',
        acres: '145 acres',
        saleOrLease: 'For Sale',
        address: 'SEC of Boynton Beach Blvd. & SR 7/US 441, Unincorporated Palm Beach County',
        description: 'Zoned AGR.',
        salePrice: '$21,750,000 (145 ac) \u00b7 126 residential parcels \u2013 $12,600,000',
        status: 'Sold',
      },
      {
        name: 'Jan Pamela Polo Complex',
        image: '/images/offerings-Jan-Pamela-Polo-Complex.jpg',
        pdf: '/reports/offerings-Jan-Pamela-Polo-Complex.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '69 acres',
        saleOrLease: 'For Sale',
        address: 'Wellington, FL',
        description:
          '69 acres with 3 tournament polo fields, stabling and facilities. One mile from the Showgrounds.',
        salePrice: '$29,500,000 ($427,536 p/ac)',
        status: 'Off Market',
      },
      {
        name: 'Lantana Rd AG Development Tract',
        image: '/images/offerings-Lantana-Rd-AG-Development-Tract.jpg',
        pdf: '/reports/offerings-Lantana-Rd-AG-Development-Tract.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian or Agriculture',
        acres: '26 acres',
        saleOrLease: 'For Sale',
        address: 'South Side of West Lantana Rd., Unincorporated Palm Beach County',
        description: 'Zoned AR, with RR-10 FLU designation.',
        salePrice: '$4,000,000',
        status: 'Off Market',
      },
      {
        name: 'Heritage Farms Equestrian/Nursery Tract',
        image: '/images/offerings-Heritage-Farms-Equestrian-Nursery-Tract.jpg',
        pdf: '/reports/offerings-Heritage-Farms-Equestrian-Nursery-Tract.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian & Agricultural Land',
        acres: '5.2 acres',
        saleOrLease: 'For Sale',
        address: '10670 Heritage Farms Rd., Unincorporated Palm Beach County',
        description: 'Zoned AGR.',
        salePrice: '$590,000 (reduced from $650,000)',
        status: 'Sold',
      },
      {
        name: 'Moss Ranch',
        image: '/images/offerings-Moss-Ranch.jpg',
        pdf: '/reports/offerings-Moss-Ranch.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '313 acres',
        saleOrLease: 'For Sale',
        address: 'West Side of the L-8 Canal Road',
        description:
          'Two contiguous parcels totaling 313 acres, with original ranch buildings including 3 older homes, barns, shop and outbuildings.',
        salePrice: '$4,000,000',
        status: 'Sold',
      },
      {
        name: 'Airstream Polo Facility',
        image: '/images/offerings-Airstream-Polo-Facility.jpg',
        pdf: '/reports/offerings-Airstream-Polo-Facility.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian/Polo Land',
        acres: '5.1 acres',
        saleOrLease: 'For Sale',
        address: 'South Forty Polo Club, Wellington, FL',
        description: '2 barns, 24 stalls and grooms\u2019 apartment.',
        salePrice: '$2,500,000',
        status: 'Sold',
      },
      {
        name: 'Horse Farm & Owner\u2019s Residence',
        image: '/images/offerings-Horse-Farm-and-Owners-Residence.jpg',
        pdf: '/reports/offerings-Horse-Farm-and-Owners-Residence.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian, Polo or Agriculture',
        acres: '5 acres',
        saleOrLease: 'For Sale',
        address: 'Scottsglade Ranches, Wellington, FL',
        description:
          'Turn-key equestrian farm in Scottsglade Ranches, one of Wellington\u2019s most private and exclusive equestrian enclaves.',
        salePrice: '$2,000,000',
        status: 'Sold',
      },
      {
        name: 'Longfield Farm',
        image: '/images/offerings-Longfield-Farm.jpg',
        pdf: '/reports/offerings-Longfield-Farm.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian/Polo Land',
        acres: '4.3 acres',
        saleOrLease: 'For Sale',
        address: 'South Forty Polo Club, Wellington, FL',
        description: '26-stall barn, owner\u2019s apartment and 2 grooms\u2019 apartments.',
        salePrice: '$1,850,000 ($430,233 p/ac)',
        status: 'Sold',
      },
      {
        name: 'Wellington Polo Preserve (Sec. 34)',
        image: '/images/offerings-Wellington-Polo-Preserve-aka-Sec-34.jpg',
        pdf: '/reports/offerings-Wellington-Polo-Preserve-aka-Sec-34.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian/Polo Land',
        saleOrLease: 'For Sale',
        address: '2100 Blue Heron Blvd, Riviera Beach, FL',
        description:
          'Several large-acreage tracts in this equestrian subdivision platted for five-acre lots, suitable for polo/equestrian assemblages.',
        salePrice: '$148,000 p/ac',
        status: 'Sold',
      },
      {
        name: 'LA South 40 Polo Facility',
        image: '/images/offerings-LA-South-40-Polo-Facility.jpg',
        pdf: '/reports/offerings-LA-South-40-Polo-Facility.pdf',
        county: 'Palm Beach County',
        category: 'Equestrian/Polo Land',
        acres: '7.1 acres',
        saleOrLease: 'For Sale',
        address: '4988 Pelham Cir., South 40 Polo Club, Wellington, FL',
        description: '27-stall barn, 4 apartments and paddocks.',
        salePrice: '$2,500,000 ($352,112 p/ac)',
        status: 'Sold',
      },
      // ---- Martin/St. Lucie Counties ----
      {
        name: 'Port Mayaca Polo Club \u2013 Lot 6 La Tablita',
        image: '/images/offerings-Port-Mayaca-Polo-Club-Lot-6-La-Tablita.jpg',
        pdf: '/reports/Port-Mayaca-Polo-Project-Brochure.pdf',
        brochure: '/reports/AWRC_La-Tablita-Polo-Complex.pdf',
        website: 'https://www.portmayacapolofarms.com',
        county: 'Martin/St. Lucie Counties',
        category: 'Equestrian Polo',
        acres: '20 acres',
        saleOrLease: 'For Sale',
        address: 'Port Mayaca Polo Club, western Martin County, FL',
        description:
          'One of 17 contiguous 20-acre parcels surrounding the Port Mayaca Polo Club, including exclusive club membership and amenities.',
        salePrice: 'Call for Details',
        status: 'Available',
        href: '/port-mayaca-polo-club-lot-6-la-tablita',
      },
      {
        name: 'Port Mayaca Polo Club \u2013 Lot 23',
        image: '/images/offerings-Port-Mayaca-Polo-Club-Lot-6-La-Tablita.jpg',
        pdf: '/reports/offerings-Port-Mayaca-Polo-Club-Lot-23.pdf',
        county: 'Martin/St. Lucie Counties',
        category: 'Equestrian Polo',
        acres: '20 acres',
        saleOrLease: 'For Sale',
        address: 'Port Mayaca Polo Club, western Martin County, FL',
        description:
          'One of 17 contiguous 20-acre parcels surrounding the Port Mayaca Polo Club, including exclusive club membership and amenities.',
        salePrice: 'Call for Details',
        status: 'Sold',
      },
      {
        name: 'Payson Stud Farm \u2013 Equestrian Farm',
        image: '/images/offerings-Payson-Stud-Farm-Equestrian-Farm.jpg',
        pdf: '/reports/offerings-Payson-Stud-Farm-Equestrian-Farm.pdf',
        county: 'Martin/St. Lucie Counties',
        category: 'Equestrian',
        acres: '258 acres',
        saleOrLease: 'For Sale',
        address: '9702 Kanner Highway, Indiantown, Martin County, FL',
        description:
          '258 acres immediately adjacent to the Payson Park Thoroughbred Training Facility, including barns, residences and turn-key equestrian facilities.',
        salePrice: '$5,100,000',
        status: 'Sold',
      },
      {
        name: 'Postage Stamp Polo Farm \u2013 Port Mayaca Polo',
        image: '/images/offerings-Postage-Stamp-Polo-Farm-Port-Mayaca-Polo.jpg',
        pdf: '/reports/offerings-Postage-Stamp-Polo-Farm-Port-Mayaca-Polo.pdf',
        county: 'Martin/St. Lucie Counties',
        category: 'Equestrian Polo',
        acres: '40 acres',
        saleOrLease: 'For Sale',
        address: 'Port Mayaca Polo Club, western Martin County, FL',
        description:
          '40 acres abutting and included in Port Mayaca Polo Club, with a newly constructed 28-stall barn, grooms\u2019 residence, private polo field, extensive equestrian improvements and exclusive club membership.',
        salePrice: 'Reduced to $4,200,000',
        status: 'Sold',
      },
      {
        name: 'Portales Polo Horse Ranch',
        image: '/images/offerings-Portales-Polo-Horse-Ranch.jpg',
        pdf: '/reports/offerings-Portales-Polo-Horse-Ranch.pdf',
        county: 'Martin/St. Lucie Counties',
        category: 'Equestrian Polo/Ranch',
        acres: '162 acres',
        saleOrLease: 'For Sale',
        address: '30009 SW Martin County Highway (CR 714), Martin County, FL',
        description:
          'Fully improved turn-key horse ranch with 2 polo fields, 3 barns, paddocks and pastures together with multiple fully furnished residences.',
        salePrice: '$1,875,000 (reduced to $1,620,000)',
        status: 'Sold',
      },
    ],
  },
]
