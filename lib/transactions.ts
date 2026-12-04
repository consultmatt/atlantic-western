export type AssetClass =
  | 'equestrian'
  | 'land'
  | 'agricultural'
  | 'retail'
  | 'office'
  | 'industrial'
  | 'multifamily'
  | 'hospitality'

export type ServiceType =
  | 'brokerage'
  | 'acquisition'
  | 'receivership'
  | 'workout'
  | 'management'
  | 'leasing'
  | 'finance'

export type ClientType = 'private' | 'institutional' | 'funds' | 'government'

export interface Transaction {
  slug: string
  title: string
  location: string
  address?: string
  assetClass: AssetClass
  service: ServiceType
  clientType: ClientType
  client: string
  value?: string
  year?: string
  /** Used only for ordering when `year` is absent or should not be displayed. */
  sortYear?: string
  overview: string
  outcome?: string
  image?: string
}

export const assetClassLabels: Record<AssetClass, string> = {
  equestrian: 'Equestrian & Polo',
  land: 'Land & Development',
  agricultural: 'Agricultural & Ranch',
  retail: 'Retail',
  office: 'Office',
  industrial: 'Industrial',
  multifamily: 'Multifamily & Residential',
  hospitality: 'Hotel & Hospitality',
}

export const serviceLabels: Record<ServiceType, string> = {
  brokerage: 'Sale & Brokerage',
  acquisition: 'Acquisition Advisory',
  receivership: 'Receivership',
  workout: 'Loan Workout & Advisory',
  management: 'Asset & Property Management',
  leasing: 'Leasing',
  finance: 'Finance & Equity',
}

export const clientTypeLabels: Record<ClientType, string> = {
  private: 'Private Clients',
  institutional: 'Banks & Lenders',
  funds: 'Funds & REITs',
  government: 'Government & Court',
}

export const assetClassImages: Record<AssetClass, string> = {
  equestrian: '/images/asset-equestrian.png',
  land: '/images/asset-land.png',
  agricultural: '/images/asset-agricultural.png',
  retail: '/images/asset-retail.png',
  office: '/images/asset-office.png',
  industrial: '/images/asset-industrial.png',
  multifamily: '/images/asset-multifamily.png',
  hospitality: '/images/asset-hospitality.png',
}

export const transactions: Transaction[] = [
  {
    slug: 'commercial-property-sale-mixed-use-office-retail',
    title: 'Commercial Property Sale',
    location: 'Southern California',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Clients',
    year: '2026',
    overview:
      '13,200 SF mixed-use office and retail building.',
    outcome:
      'Atlantic Western advised the owner on the sale of a 13,200 SF mixed-use office and retail building, coordinating the transaction from marketing through closing.',
    image: '/images/transaction-mixed-use-office-retail.png',
  },
  {
    slug: 'palm-beach-residence',
    title: '5,000 SF Palm Beach Residence',
    location: 'Palm Beach, Florida',
    assetClass: 'multifamily',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Clients',
    value: '$9,250,000',
    year: '2026',
    overview:
      'A 5,000 sf residence in Palm Beach handled through a successor-trustee engagement.',
    outcome:
      'Atlantic Western acted as successor trustee and negotiated the $9,250,000 sale to third-party buyers.',
    image: '/images/transaction-palm-beach-residence.png',
  },
  {
    slug: 'bank-of-america-ground-lease-belmont-shore',
    title: '10-Year Ground Lease \u2014 Bank of America',
    location: '5101 East 2nd St., Belmont Shore, California',
    address: '5101 East 2nd St., Belmont Shore, CA',
    assetClass: 'retail',
    service: 'leasing',
    clientType: 'private',
    client: 'Private Clients',
    value: '$5,460,000',
    year: '2026',
    overview:
      'A Bank of America branch on a prominent corner in Belmont Shore, California, held on a long-term ground lease. Atlantic Western was engaged by the owner to advise on the renewal of the existing ground lease with the national banking tenant.',
    outcome:
      'Atlantic Western provided lease advisory services to the owner in connection with the negotiation of a 10-year extension of the existing ground lease with Bank of America, equating to $5,460,000 in lease value, excluding renewal options.',
    image: '/images/transaction-bank-of-america-ground-lease.png',
  },
  {
    slug: 'commercial-property-sale-window-restaurant',
    title: 'Commercial Property Sale',
    location: 'Southern California',
    assetClass: 'retail',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Clients',
    value: '$1,875,000',
    year: '2026',
    overview:
      'Parking lot and fast-food restaurant leased by Win-Dow Restaurant.',
    outcome:
      'Atlantic Western provided sale advisory services to the owner in connection with the negotiation of the sale of the property to the existing ground lessee for $1,875,000.',
    image: '/images/transaction-window-restaurant.png',
  },
  {
    slug: 'palm-beach-equine-sports-complex',
    title: 'Palm Beach Equine Sports Complex',
    location: 'Southfields, Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Palm Beach Equine Sports Complex, LLC',
    value: '$25,000,000',
    year: '2025',
    overview:
      'One of Wellington\u2019s oldest and most iconic equine commercial boarding facilities, this 42-acre property sits in the heart of the prestigious Equestrian Preserve. It features more than 340 stalls, comprehensive training facilities, and related commercial uses including veterinary and feed-store operations — with only three owners since its development in the mid-1970s.',
    outcome:
      'Atlantic Western negotiated the $25,000,000 private-treaty sale to private investors and arranged the buyer\u2019s acquisition financing through Farm Credit.',
    image: '/images/transaction-palm-beach-equine-sports-complex.png',
  },
  {
    slug: 'gracie-street-interiors',
    title: 'Lease to Gracie Street Interiors',
    location: 'West Palm Beach, Florida',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'private',
    client: 'Gracie Street Interior Design, Inc.',
    year: '2025',
    overview:
      'Advisory to the principal and owner of Gracie Street Interiors on the sale of their downtown West Palm Beach commercial building, followed by tenant representation for their relocation.',
    outcome:
      'Atlantic Western provided advisory services to the principal and owner of Gracie Street Interiors to assist in the sale of their downtown West Palm Beach commercial building and thereafter acted as their tenant representative in negotiating a new five-year lease with Wellington Land Development for their relocation to 2,750 sf in the Wellington Park of Commerce.',
    image: '/images/transaction-gracie-street-interiors.png',
  },
  {
    slug: 'international-polo-club-valuation',
    title: 'Valuation & Advisory for International Polo Club',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'finance',
    clientType: 'funds',
    client: 'United States Polo Association',
    value: '$110,000,000',
    year: '2022',
    overview:
      'The 160-acre International Polo Club (IPC) complex in Wellington is the iconic hub of high goal polo in America and home of the United States Polo Association\u2019s (USPA) US Open Championship and the Gauntlet of Polo, consisting of 6 championship polo fields, stadium and equestrian infrastructure \u2014 the land under which was originally sold by Atlantic Western to IPC\u2019s original developer in 1997.',
    outcome:
      'In 2022, the USPA engaged Atlantic Western to provide valuation and advisory services in connection with the USPA\u2019s record breaking $110,000,000 purchase of IPC from private interests.',
    image: '/images/transaction-international-polo-club.png',
  },
  {
    slug: 'tuttle-royale-valuation',
    title: 'Multi-Use Project Valuation \u2014 Tuttle Royale',
    location: 'Royal Palm Beach, Florida',
    address: 'Southern Blvd., Royal Palm Beach, FL',
    assetClass: 'land',
    service: 'finance',
    clientType: 'private',
    client: 'Southern States Land & Timber Interests',
    year: '2022',
    overview:
      'A 74-acre mixed-use development tract known as Tuttle Royale comprising a 29-acre parcel proposed for the development of 411 multi-family units; a 10-acre parcel for the proposed development of an 87,000 sf Charter School; and a 34-acre parcel for the proposed development of 96 townhomes, located on Southern Blvd. in Royal Palm Beach, Florida.',
    outcome:
      'Southern States Land & Timber enjoy various sub-surface mineral rights and surface rights of exploration throughout the State of Florida. In connection with the financing and proposed development of the Tuttle Royale Project, Atlantic Western provided advisory services to Southern States and its agents to value the proposed tracts and assist in the release pricing of its mineral exploration rights.',
    image: '/images/transaction-tuttle-royale.png',
  },
  {
    slug: 'windsome-estates-replat-40-acre-uspa-sale',
    title: 'USPA Representation in the purchase and sale of the 40 acre Windsome subdivision',
    location: 'Wellington, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    value: '$12,400,000',
    year: '2022',
    overview:
      'Windsome Estates Replat \u2014 40 acres, Wellington, Florida.',
    outcome:
      'After being on the market for sale by the original developer for over 10 years, in 2019 Atlantic Western, on behalf of a private investment group, assembled and acquired various portions of this four-lot equestrian sub-division. Thereafter, in 2022, and within 60 days of being exclusively re-listed with Atlantic Western for sale, Atlantic Western re-sold the entire project to the United States Polo Association (USPA) for $12,400,000 in connection with the USPA\u2019s plans to develop surrounding acreage for a regional polo center.',
    image: '/images/transaction-windsome-estates-replat.jpg',
  },
  {
    slug: 'san-saba-polo-farm',
    title: 'Sale of San Saba Polo Farm \u2014 55-Acre Polo & Equestrian Complex',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Tommy Lee Jones',
    value: '$11,500,000',
    year: '2019',
    overview:
      'San Saba Polo Farm, Wellington, Florida \u2014 55 acres with 2 polo fields, 48 stables, housing and related infrastructure.',
    outcome:
      'After being listed for sale with other agencies for over 8 years, within 6 months of engagement Atlantic Western successfully negotiated and executed this exclusive property\u2019s all-cash sale for $11,500,000, equating to 96% of list price. This event marks Atlantic Western\u2019s fourth consecutive sale of this property in the past 30 years.',
    image: '/images/transaction-san-saba-polo-farm.png',
  },
  {
    slug: 'villa-gubbio-palm-beach-polo',
    title: 'Sale of Residence \u2014 Palm Beach Polo & Country Club',
    location: 'Palm Beach Polo & Country Club, Wellington, Florida',
    address: '2981 Hurlingham Dr., Palm Beach Polo & Country Club, Wellington, Florida',
    assetClass: 'multifamily',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private',
    value: '$13,000,000',
    year: '2024',
    overview:
      'Originally known as Villa Gubbio and constructed in 2000 by the well-known luxury builder Laszlo Wagner, this two-story, Tuscan-designed 10,500 sf residence located in the exclusive Bridle Path sub-division of Palm Beach Polo & Country Club has long been considered one of the finest luxury homes in Wellington.',
    outcome:
      'Within less than 90 days of being engaged by the owner to exclusively list the property, Atlantic Western contracted and executed the all-cash sale of this property for $13,000,000, representing the highest price ever paid for a residence in Palm Beach Polo, and during one of the most profound market slow-downs in recent South Florida history.',
    image: '/images/transaction-villa-gubbio.png',
  },
  {
    slug: 'travieso-polo-farm-south-forty',
    title: 'Sale of Travieso Polo Farm \u2014 South Forty Polo Club',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Remuda Atl\u00e1ntico, LLC',
    value: '$3,400,000',
    year: '2024',
    overview:
      'In 2024, Atlantic Western negotiated the $3,400,000 private treaty sale of this turn-key polo facility, within South Forty Polo Club \u2014 the only fractional equity polo club in the United States.',
    outcome:
      'For over 25 years, Atlantic Western has been the primary \u201cmarket-maker\u201d of polo farm sales within the South Forty Polo Club, where private farms are tightly controlled and seldom sold. To date, this represents our 13th sale of a private farm within this exclusive club.',
    image: '/images/transaction-travieso-polo-farm.png',
  },
  {
    slug: 'longfield-polo-farm-south-forty',
    title: 'Sale of Longfield Polo Farm \u2014 South Forty Polo Club',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Longfield Farm Florida & Clearwater Polo',
    value: '$3,700,000',
    year: '2023',
    overview:
      'A 7.5-acre turn-key polo facility within South Forty Polo Club, the only fractional-equity polo club in the United States. Atlantic Western negotiated the $3,700,000 private treaty sale of this property \u2014 the highest price paid to date for a property within South Forty Polo Club.',
    outcome:
      'For over 25 years, Atlantic Western has been the primary \u201cmarket-maker\u201d of polo farm sales within the South Forty Polo Club, where private farms are tightly controlled and seldom sold. To date, this represents our 12th sale of a private farm within this exclusive club.',
    image: '/images/transaction-longfield-polo-farm.png',
  },
  {
    slug: 'payson-stud-258-acre',
    title: 'Sale of Payson Stud 258-Acre Horse Farm',
    location: 'Martin County, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Payson Park Thoroughbred Training Center, Inc.',
    value: '$5,100,000',
    year: '2023',
    overview:
      'Following Atlantic Western\u2019s advisory role in assisting the owner during 2015-2018 in its sale of the Payson Park Training Center, in 2023, the owner\u2019s representatives elected to market and sell the remaining 258 acres.',
    outcome:
      'Atlantic Western was engaged as the Seller\u2019s exclusive agent and completed the $5,100,000 full-price, all-cash sale of this property within 90 days of engagement.',
    image: '/images/transaction-payson-stud-farm.png',
  },
  {
    slug: 'port-mayaca-40-acre-polo-farm',
    title: 'Sale of 40-Acre Polo Farm \u2014 Port Mayaca Polo Club',
    location: 'Martin County, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'PSF POLO LLC',
    value: '$3,000,000',
    year: '2023',
    overview:
      'Following Atlantic Western\u2019s 2020 sale of 40 acres within Port Mayaca Polo Club, PSF Polo developed a state of the art polo facility including a 28-stall barn, clubhouse, tournament field and equestrian infrastructure.',
    outcome:
      'Atlantic Western was engaged as the Seller\u2019s exclusive agent and completed the $3,000,000 all cash sale of this property in the same season.',
    image: '/images/transaction-port-mayaca-polo-farm.png',
  },
  {
    slug: 'windsome-estates-replat-uspa',
    title: 'Sale of 40 Acres Windsome Estates Replat',
    location: 'Wellington, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'United States Polo Association',
    value: '$12,400,000',
    year: '2023',
    overview:
      'Windsome Estates Replat \u2014 40 acres, Wellington, Florida.',
    outcome:
      'After arranging the purchase of this tract to the USPA in 2022, thereafter, and within 120 days of being exclusively re-listed with Atlantic Western for sale, Atlantic Western re-sold the entire parcel to private interests.',
    image: '/images/transaction-windsome-estates-replat.jpg',
  },
  {
    slug: 'heavy-industrial-n-rock-road',
    title: 'Sale of Heavy Industrial Development Land \u2014 N. Rock Road',
    location: 'St. Lucie County, Florida',
    address: 'N. Rock Road, Russakis Business Park, St. Lucie County, FL',
    assetClass: 'industrial',
    service: 'brokerage',
    clientType: 'private',
    client: 'Affiliates of H & J Contracting, Inc.',
    value: '$1,500,000',
    year: '2023',
    overview:
      '10 acres zoned heavy industrial on N. Rock Road, in St. Lucie County\u2019s Russakis Business Park.',
    outcome:
      'Atlantic Western exclusively represented affiliates of H & J Contracting in their offering of this heavy industrial parcel. Within 60 days of engagement, Atlantic Western sold this tract for the full asking price of $1,500,000, reflecting one of the highest per-acre industrial sales in St. Lucie County during 2022.',
    image: '/images/transaction-heavy-industrial-n-rock-road.png',
  },
  {
    slug: 'portales-polo-horse-ranch',
    title: 'Sale of Portales \u2014 162-Acre Polo Horse Farm & Ranch',
    location: 'Martin County, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    value: '$1,550,000',
    year: '2021',
    overview:
      'Originally developed by the legendary 10-goal polo star Memo Gracida, the 162-acre Portales Polo Horse Ranch includes 3 barns, two regulation polo fields, 21 paddocks, together with an 85+-acre improved pasture and support infrastructure.',
    outcome:
      'After being previously offered by various other brokers, Atlantic Western was engaged as the Seller\u2019s exclusive agent and thereafter, during the height of the Covid-19 pandemic, Atlantic Western completed the $1,550,000 sale of this property.',
    image: '/images/transaction-portales-ranch.png',
  },
  {
    slug: 'moss-ranch-969-acre',
    title: 'Sale of 969+ Acres to FPL',
    location: 'Palm Beach County, Florida',
    assetClass: 'agricultural',
    service: 'brokerage',
    clientType: 'funds',
    client: 'International Farming Corp. Affiliates',
    value: '$17,930,000',
    year: '2020',
    overview:
      '969+ acres of agricultural ranch land in Palm Beach County sold in two tranches to affiliates of Florida Power & Light.',
    outcome:
      'In 2016, Atlantic Western was exclusively engaged by affiliates of International Farming Corporation, one of the United States\u2019 largest owners of farm land, to assist in the marketing and sale of a 300+ acre ranch parcel. In 2017, Atlantic Western completed the sale of this tract for $4,000,000, representing 100% of the asking price, to affiliates of Florida Power & Light, together with the negotiation of an option to purchase an additional 900+ acres. The second tranche of this sale was completed in July 2020 for $17,930,000, equating to approximately $18,500 per acre.',
    image: '/images/transaction-moss-ranch-fpl.png',
  },
  {
    slug: 'ashbourne-30-acre-equestrian',
    title: 'Sale of 30-Acre Equestrian Complex',
    location: 'Loxahatchee, Florida',
    assetClass: 'equestrian',
    service: 'acquisition',
    clientType: 'private',
    client: 'Ashbourne Farms & BlueGrass South Properties',
    value: '$5,200,000',
    year: '2020',
    overview:
      'This 30-acre farm is one of the largest improved equestrian facilities in Loxahatchee, including a stable, polo field, improved Grand Prix riding ring, various residences and maintenance facilities.',
    outcome:
      'Atlantic Western was engaged as the Buyer\u2019s representative to evaluate and acquire the Property in the 2nd quarter of 2020 during the height of the Covid-19 pandemic. Atlantic Western completed buy-side thorough due diligence and inspections, and completed the $5,200,000 acquisition within 30 days of engagement and was retained by the Buyer post closing to advise and supervise development improvements.',
    image: '/images/transaction-30-acre-equestrian.png',
  },
  {
    slug: 'windsome-farms-80-acre',
    title: 'Sale of Windsome Farms \u2014 80-Acre Equestrian Complex',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Windsome Farms Limited',
    value: '$17,450,000',
    year: '2020',
    overview:
      'Windsome Farms was Wellington\u2019s largest and most iconic equestrian facility available for sale. Exquisitely developed and maintained, this unique 80-acre property includes a 52-stall European-designed stable, a 5-acre Bermuda-grass Grand Prix field, sand jumping ring, training and championship dressage rings, together with paddocks, support and maintenance facilities, apartments, and residences.',
    outcome:
      'After being listed for sale with various other agencies for over 10 years, within 5 months of being engaged as the seller\u2019s exclusive representative, Atlantic Western engaged Helgstrand Dressage, the largest European-based dressage trainer in Wellington, resulting in the property\u2019s all-cash sale for $17,450,000. In separate transactions, also for this Seller, Atlantic Western successfully sold 20 acres of adjacent equestrian land in 2019 for $6,000,000.',
  },
  {
    slug: 'loxahatchee-5-acre-equestrian',
    title: 'Sale of 5-Acre Equestrian Property',
    location: 'Loxahatchee, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Clients',
    value: '$2,050,000',
    year: '2025',
    overview:
      'A five-acre equestrian property in Loxahatchee — sold by Atlantic Western twice within a three-year period.',
    outcome:
      'Atlantic Western provided exclusive marketing and listing services for the successful re-sale of this five-acre equestrian property in Loxahatchee, Florida \u2014 closing the $2,050,000 sale in the same year as engagement and for 95% of list price, reflecting the second time Atlantic Western has sold this property in the past three years.',
    image: '/images/transaction-loxahatchee-equestrian-estate.png',
  },
  {
    slug: 'wellington-10-acre-homestead',
    title: 'Sale of 10-Acre Equestrian Homestead',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Client',
    value: '$3,000,000',
    year: '2025',
    overview:
      'Owned by the same family for over 24 years, this 10-acre homestead included a residence and stabling with end-of-road privacy that challenged exposure.',
    outcome:
      'Selected by the family that pioneered the original development of this farm, Atlantic Western successfully completed the all-cash $3,000,000 sale within six months together with negotiating and resolving historical mineral-right encumbrances that clouded title.',
    image: '/images/transaction-wellington-10-acre-homestead.png',
  },
  {
    slug: 'gulfstream-polo-club-assemblage',
    title: 'Gulfstream Polo Club Land Assemblage',
    location: 'Palm Beach County, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Gulfstream Polo Club Owners',
    value: '$18,726,000',
    year: '2018',
    overview:
      'More than 380 acres including the Gulfstream Polo Club, assembled and entitled for residential development over a 14-year period.',
    outcome:
      'Atlantic Western guided rezoning and sales to Standard Pacific, Lennar and Pulte Homes, completing the 69-acre Phase 2 sale to Pulte for approximately $18,726,000 in 2018.',
    image: '/images/transaction-gulfstream-polo-assemblage.jpg',
  },
  {
    slug: 'land-sale-300-acres-fpl',
    title: 'Land Sale of 300+ Acres to FPL',
    location: 'Palm Beach County, Florida',
    assetClass: 'agricultural',
    service: 'brokerage',
    clientType: 'funds',
    client: 'International Farming Corp. Affiliates',
    value: '$4,000,000',
    year: '2017',
    overview:
      '300+ acres, Palm Beach County, Florida.',
    outcome:
      'In 2016, Atlantic Western was exclusively engaged by affiliates of International Farming Corporation, one of the United States\u2019 largest owners of farm land, to assist in the marketing and sale of this 300+ acre ranch parcel. In 2017, Atlantic Western completed the sale of this tract for $4,000,000, representing 100% of the asking price, to affiliates of Florida Power & Light, together with the negotiation of an option to purchase an additional 900+ acres.',
    image: '/images/transaction-moss-ranch-fpl.png',
  },
  {
    slug: 'bank-of-america-office-building',
    title: 'Sale of Bank of America Office Building',
    location: 'West Palm Beach, Florida',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'funds',
    client: 'Gramercy Property Trust',
    value: '$900,000',
    year: '2016',
    overview:
      '12,315 SF office building complex, West Palm Beach, Florida.',
    outcome:
      'After several failed attempts to sell this asset, Gramercy engaged Atlantic Western to assist in the marketing and brokerage of this office building, which was challenged by a complicated lease with Bank of America and sub-lease with Guardia. Atlantic Western, working with Ten-X, completed an auction and the $900,000 sale within 60 days of assignment.',
    image: '/images/transaction-bank-of-america-office.png',
  },
  {
    slug: 'pines-golf-center-loxahatchee',
    title: 'Sale of Pines Golf Center',
    location: 'West Palm Beach, Florida',
    address: 'SR 80, Southern Boulevard, West Palm Beach, FL',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Loxahatchee Pines Golf Center',
    value: '$2,100,000',
    year: '1999, 2004 & 2015',
    overview:
      '20-acre par-3 executive golf course and proshop on Southern Boulevard, West Palm Beach, Florida.',
    outcome:
      'Atlantic Western advised on this par-3 executive golf course and proshop operation three separate times, resulting in several successful transactions. Engaged as the exclusive listing agent, Atlantic Western marketed and sold the property for $1,100,000 within six months of engagement, and the property was later resold in 2015 for $2,100,000.',
    image: '/images/transaction-pines-golf-center.png',
  },
  {
    slug: '225-acres-development-land-st-lucie',
    title: 'Sale of 225 Acres Development Land',
    location: 'Saint Lucie County, Florida',
    address: 'I-95 & Midway Road, Saint Lucie County, FL',
    assetClass: 'land',
    service: 'management',
    clientType: 'institutional',
    client: 'FL Indrio LLC (an affiliate of Lehman Brothers)',
    value: '$1,795,000',
    year: '2014',
    overview:
      '225 acres of development land at I-95 and Midway Road in Saint Lucie County, Florida.',
    outcome:
      'Exclusively engaged in 2014 by Lehman Brothers affiliates, Atlantic Western provided asset management and disposition services including property due diligence, the negotiation and completion of an agricultural lease, billboard licenses, and the disposition of the tract for $1,795,000 within 180 days of assignment.',
    image: '/images/transaction-225-acres-development-land.png',
  },
  {
    slug: '7-38-acres-development-land-tamarac',
    title: 'Sale of 7.38 Acres Development Land',
    location: 'Tamarac, Broward County, Florida',
    address: '5931 W Commercial Blvd, Tamarac, Broward County, FL',
    assetClass: 'land',
    service: 'management',
    clientType: 'institutional',
    client: 'FL 5931 W Commercial Blvd. LLC (an affiliate of Lehman Brothers)',
    value: '$900,000',
    year: '2013',
    overview:
      '7.38 acres of commercial development land on West Commercial Boulevard in Tamarac, Broward County, Florida.',
    outcome:
      'Exclusively engaged in 2013 by Lehman Brothers affiliates, Atlantic Western provided asset management and disposition services including property due diligence, entitlement repositioning and negotiation of easements with adjoining owners, and the disposition of the tract for $900,000 within 180 days of assignment.',
    image: '/images/transaction-738-acres-development-land.png',
  },
  {
    slug: 'payson-park-thoroughbred-facility',
    title: 'Payson Park \u2014 405-Acre Thoroughbred Training Facility',
    location: 'Indiantown, Florida',
    address: 'Kanner Highway (SR-76), Indiantown, FL',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    year: '2012',
    overview:
      'Payson Park \u2014 a 405-acre legendary Thoroughbred training facility in Indiantown, Florida, offered for sale for the first time in over 30 years.',
    outcome:
      'Exclusively engaged by the private owners of this legendary training facility, Atlantic Western executed a marketing, publicity and brokerage campaign to offer this unique and historically significant property for sale for the first time in over 30 years.',
    image: '/images/transaction-payson-park-facility.png',
  },
  {
    slug: 'st-george-island-residential-lots',
    title: 'Advisory Services for Residential Lots on St. George Island',
    location: 'St. George Island, Florida',
    address: 'St. George Island, Florida',
    assetClass: 'land',
    service: 'acquisition',
    clientType: 'private',
    client: 'Private Interests',
    year: '2012',
    overview:
      '50 residential lots across 28 acres on St. George Island, a popular Florida Panhandle destination.',
    outcome:
      'Engaged in 2012, Atlantic Western provided advisory services to a private ownership syndicate of development tracts in the popular destination of St. George Island, including the formation of a complete due diligence report, market study, valuation and strategic disposition plan.',
    image: '/images/transaction-st-george-island-lots.png',
  },
  {
    slug: '572-acres-agricultural-land-indiantown',
    title: 'Sale of 572 Acres of Agricultural Land',
    location: 'Indiantown, Florida',
    address: 'Formerly the Quillen Acreage, Indiantown, FL',
    assetClass: 'agricultural',
    service: 'management',
    clientType: 'institutional',
    client: 'FL Indiantown LLC (an affiliate of Lehman Brothers)',
    value: '$3,660,800',
    year: '2012',
    overview:
      '572 acres of agricultural and development land, formerly known as the Quillen Acreage, in Indiantown, Florida.',
    outcome:
      'Exclusively engaged in late 2012 by Lehman Brothers affiliates, Atlantic Western facilitated the disposition of this agricultural/development tract for $3,660,800 within 90 days of assignment.',
    image: '/images/transaction-572-acres-agricultural-land.png',
  },
  {
    slug: 'self-storage-development-land',
    title: 'Sale of 2 Acres for Self-Storage Development',
    location: 'AG Reserve, Palm Beach County, Florida',
    address: 'NW Corner of Acme Dairy Rd. & Boynton Beach Blvd., AG Reserve, Palm Beach County, FL',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Mecca Farm Affiliates & Hughes Construction Affiliates',
    value: '$2,400,000',
    year: '2022',
    overview:
      '6.8 acres at the Northwest Corner of Acme Dairy Rd. and Boynton Beach Blvd. in Palm Beach County\u2019s AG Reserve, Palm Beach County, Florida.',
    outcome:
      'Over a three-year period, Atlantic Western represented affiliates of Mecca Farms in their complicated entitlement and rezoning of this mixed-use parcel, providing advisory and brokerage services and the pre-development sale of a two-acre parcel approved for self-storage to affiliates of Hughes Construction in 2022 for $2,400,000.',
    image: '/images/transaction-self-storage-mecca.png',
  },
  {
    slug: 'port-mayaca-plantation-phase-2',
    title: 'Sellout of 360 Acres in Martin County, FL',
    location: 'Martin County, Florida',
    assetClass: 'equestrian',
    service: 'management',
    clientType: 'private',
    client: 'Port Mayaca Development Company and related interests',
    value: '$9,500,000',
    year: '2021',
    overview:
      'Phase 2 Port Mayaca Plantation \u2014 565+ acres, Martin County, Florida.',
    outcome:
      'Over a six-year period from 2015 through 2021, Atlantic Western exclusively represented the owners of this 25-lot agricultural sub-division comprising over 565 acres including the Port Mayaca Polo Club, and provided comprehensive advisory services on property and POA management, assisted in the formation of a club membership structure for future lot owners in connection with the strategic positioning for the club and creation of a retail lot sale program which resulted in the successful 100% sellout of the project\u2019s lots, totaling over $9,500,000 in sales, at an average 96% of list price. Starting at inception with the club in its infancy, as of assignment completion in 2021, Port Mayaca Polo Club is now widely considered to be the most successful and popular multi-owner polo club in South Florida.',
    image: '/images/transaction-port-mayaca-plantation.png',
  },
  {
    slug: 'sale-of-100-acres-martin-county',
    title: 'Sale of 100 Acres in Marion County, Florida',
    location: 'Marion County, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    year: '2021',
    overview:
      '100+ acres owned by affiliates of Florida Power & Light (FPL), located in NW Marion County, Florida.',
    outcome:
      'In 2021, Atlantic Western was engaged by private interests to assist in their acquisition of excess land owned by FPL located in Marion County, north of Ft. McCoy, Florida, which resulted in the closing and purchase for the client.',
    image: '/images/transaction-marion-county-100-acres.png',
  },
  {
    slug: 'sale-of-1-5-acre-outparcel-palm-beach',
    title: 'Sale of 1.5 Acres Outparcel in Palm Beach County',
    location: 'AG Reserve, Palm Beach County, Florida',
    address: 'NW Corner of Acme Dairy Rd. & Boynton Beach Blvd., AG Reserve, Palm Beach County, FL',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Mecca Farm Affiliates',
    value: '$1,400,000',
    year: '2021',
    overview:
      '6.8 acres at the Northwest Corner of Acme Dairy Rd. and Boynton Beach Blvd. in Palm Beach County\u2019s AG Reserve, Palm Beach County, Florida.',
    outcome:
      'Over a two-year period, Atlantic Western represented affiliates of Mecca Farms in their complicated entitlement of this mixed-use parcel, providing advisory and brokerage services and the pre-development sale of a 1.5-acre outparcel to ABC Liquor Stores in 2021 for $1,400,000.',
    image: '/images/transaction-self-storage-mecca.png',
  },
  {
    slug: 'mecca-farms-agr-160-acre',
    title: 'Sale of Mecca Farms \u2014 160+ Acre AGR Farmland',
    location: 'Palm Beach County, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Mecca Farm Affiliates & Private Investors',
    value: '$16,300,000',
    year: '2019',
    overview:
      '160+ acres \u2014 AGR Farm Land, Palm Beach County, Florida.',
    outcome:
      'Over a three-year period, Atlantic Western represented affiliates of Mecca Farms in a 145-acre farm tract zoned AGR (Ag Reserve), providing advisory and brokerage services in its as-is sale, together with adjoining unrelated lands, to private investors in 2019 for $16,300,000.',
    image: '/images/transaction-mecca-agr-farmland.jpg',
  },
  {
    slug: 'mattamy-37-acre-mixed-use',
    title: 'Sale of 37-Acre Mixed-Use Tract in Palm Beach County',
    location: 'Palm Beach County, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Investors',
    value: '$12,025,000',
    year: '2018',
    overview:
      '37+ acres, Palm Beach County, Florida.',
    outcome:
      'Over a three-year period, Atlantic Western represented the private owners of this 37-acre tract providing advisory and brokerage services which successfully achieved mixed-use approvals for 185 residential units and 396,000 sf of commercial, and the as-is sale to affiliates of Mattamy Homes in 2018 for $12,025,000.',
    image: '/images/transaction-mattamy-37-acre.png',
  },
  {
    slug: 'turnpike-frontage-tracts',
    title: 'Sale of 37.5 Acres of Turnpike Frontage Tracts',
    location: 'Lake Worth, Florida',
    address: 'Lake Worth, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    value: '$13,600,000',
    year: '2007',
    overview:
      'Three agricultural tracts totaling 37.5 acres situated along the Florida Turnpike in Lake Worth, Florida.',
    outcome:
      'Atlantic Western was exclusively engaged in 2007 to assist certain owners in the sale and condemnation of these tracts by the FDOT, resulting in completed transactions totaling over $13,600,000.',
    image: '/images/transaction-turnpike-frontage-tracts.png',
  },
  {
    slug: 'king-ranch-agricultural-land',
    title: 'Purchase of Agricultural Land for King Ranch',
    location: 'Martin County, Florida',
    address: 'St. Lucie River & Kanner Highway, Martin County, Florida',
    assetClass: 'agricultural',
    service: 'brokerage',
    clientType: 'institutional',
    client: 'Caulkins Land Holding Corp., Denver, CO',
    value: '$1,550,000',
    year: '2007',
    overview:
      'Three tracts totaling 34.8 acres, partially approved for the development of 11 single-family waterfront tracts, situated along the St. Lucie River and Kanner Highway in Martin County, Florida.',
    outcome:
      'Atlantic Western was exclusively engaged in 2007 to market and sell these tracts. Within six months of engagement, this assignment was completed, resulting in the as-is, all-cash sale to affiliates of the King Ranch for $1,550,000, or approximately $44,500 per acre.',
    image: '/images/transaction-king-ranch-agricultural-land.png',
  },
  {
    slug: 'la-herradura-polo-complex',
    title: 'Buyside Representative of Jan Pamela Polo & Equestrian Complex',
    location: 'Wellington, Florida',
    address: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'acquisition',
    clientType: 'private',
    client: 'Jan Pamela Polo, Jackson Hole, WY',
    value: '$21,600,000',
    year: '2007',
    overview:
      '70-acre polo and equestrian complex in Wellington, Florida.',
    outcome:
      'Exclusively engaged as the buyer\u2019s representative and advisor, Atlantic Western provided strategic valuation, brokerage, advisory and due-diligence services in negotiating and completing the $21,600,000 cash acquisition of this strategic land assemblage.',
    image: '/images/transaction-la-herradura-polo-complex.png',
  },
  {
    slug: 'the-strand-development-tract',
    title: 'Sale of Development Land',
    location: 'Delray Beach, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Ironwood Properties, Delray Beach, FL',
    value: '$10,000,000',
    year: '2006',
    // Order directly after the 2007 La Herradura deal while still displaying 2006.
    sortYear: '2007',
    overview:
      'The Strand Development Tract | 3.14 acres approved for the mixed use development of 134 residential units & 29,000 sf of commercial space.',
    outcome:
      'In 2006, Atlantic Western was exclusively engaged by Ironwood to market and sell this fully approved development tract. Within nine months of assignment, the entire property was successfully sold for $10,000,000 all cash, representing $73 psf.',
    image: '/images/transaction-the-strand-development-tract.png',
  },
  {
    slug: 'catamount-polo-farm',
    title: 'Sale of Catamount Polo Farm',
    location: 'Wellington, Florida',
    assetClass: 'equestrian',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests, Wellington, FL',
    value: '$6,500,000',
    year: '2005',
    // Order directly after The Strand deal while still displaying 2005.
    sortYear: '2007',
    overview:
      'Catamount Polo Farm | 20 acres with private polo field, stable and owner\u2019s residence, Wellington, FL.',
    outcome:
      'Exclusively engaged by the owner in 2005 to market and sell this trophy equestrian asset, Atlantic Western completed the assignment within 9 months of engagement, achieving $6,500,000 all cash \u2014 representing one of the highest per-acre sales ever recorded at the time in the asset\u2019s particular sub-market.',
    image: '/images/transaction-catamount-polo-farm.png',
  },
  {
    slug: 'commercial-outparcels-publix',
    title: 'Sale-Leaseback of Commercial Outparcels',
    location: 'Suburban Palm Beach County, Florida',
    assetClass: 'retail',
    service: 'brokerage',
    clientType: 'private',
    client: 'BMC Corporation',
    year: '2005',
    // Order directly after the Catamount deal while still displaying 2005.
    sortYear: '2007',
    overview:
      'Commercial Outparcels | Suburban Palm Beach County, Florida.',
    outcome:
      'Atlantic Western was exclusively engaged by the client to sell and/or long term ground lease a portfolio of commercial outparcels on the perimeter of a Publix shopping center. The assignment was completed in 2005 with two transactions: one for $27 psf all cash for future development; and the second to Washington Mutual Bank under a long term ground lease.',
    image: '/images/transaction-commercial-outparcels-publix.png',
  },
  {
    slug: 'reflections-office-towers',
    title: 'Sale of Office Building',
    location: 'West Palm Beach, Florida',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'institutional',
    client:
      'First Bank, N.A., West Palm Beach, FL & American Financial Realty Trust, Philadelphia, PA',
    value: '$9,800,000',
    year: '2005',
    // Order directly after the Publix outparcels deal while still displaying 2005.
    sortYear: '2007',
    overview:
      'Reflections Office Towers | Australian Avenue, West Palm Beach, FL | 107,000 SF \u2013 Class A Office.',
    outcome:
      'Originally engaged by First Bank, Atlantic Western provided strategic valuation and advisory services in preparing a business and disposition plan for this multi-tenant Class A office complex, which were utilized in First Bank\u2019s merger with Republic Security Bank and Wachovia, and ultimately the property\u2019s acquisition by American Financial Realty Trust (AFRT). AFRT subsequently re-engaged Atlantic Western in 2005 to provide exclusive leasing and re-sale brokerage services, which resulted in the successful leasing of over 22,000 sf of vacancy and the re-sale of the north tower for $9,800,000.',
    image: '/images/transaction-reflections-office-towers.png',
  },
  {
    slug: 'wellington-golf-country-club',
    title: 'Sale of Wellington Golf & Country Club',
    location: 'Wellington, Florida',
    assetClass: 'hospitality',
    service: 'brokerage',
    clientType: 'private',
    client: 'Wellington Golf Group, LLC, Wellington, Florida',
    year: '2004',
    // Order directly after the Sale of Office Building deal.
    sortYear: '2007',
    overview:
      '180 acre, 36 hole golf course with Country Club including a 38,000 sf clubhouse, tennis center, banquet facilities and supporting maintenance infrastructure located in Wellington, Florida.',
    outcome:
      'Engaged by the owner of this facility in late 2004, Atlantic Western Realty conducted a limited and confidential offering to private investors, which procured the all cash sale of the property for $9,000,000 in 2005.',
    image: '/images/transaction-wellington-golf-country-club.png',
  },
  {
    slug: 'lara-547-acres-industrial-land',
    title: 'Sale of 547 Acres',
    location: 'Palm Beach County, Florida',
    assetClass: 'industrial',
    service: 'brokerage',
    clientType: 'private',
    client: 'Lara Enterprises, Coral Springs, Florida',
    value: '$5,500,000',
    year: '2004',
    // Order directly after the Sale of Wellington Golf & Country Club deal.
    sortYear: '2007',
    overview: '547 acres of undeveloped industrial land in Palm Beach County, Florida.',
    outcome:
      'Atlantic Western was engaged by the owner as the exclusive broker for the sale of this tract of undeveloped land, which was successfully completed for $5,500,000 cash in 2004.',
    image: '/images/transaction-lara-547-acres-industrial-land.png',
  },
  {
    slug: 'magnolia-court-commercial-condos',
    title: '10,000 SF Commercial Condominiums',
    location: 'West Palm Beach, Florida',
    assetClass: 'retail',
    service: 'brokerage',
    clientType: 'private',
    client: 'Ironwood Properties',
    year: '2004',
    // Order directly after the Sale of 547 Acres deal.
    sortYear: '2007',
    overview:
      'The Annex at Magnolia Court, a collection of boutique ground-floor commercial condominiums within a mixed-use development in downtown West Palm Beach.',
    outcome:
      'In 2004 the Developer engaged Atlantic Western Realty Corp. to market and pre-sell ground floor commercial condominiums ahead of construction in connection with the mixed use residential and commercial development known as Magnolia Court, in downtown West Palm Beach. Atlantic Western completed the re-sale effort ahead of schedule which resulted in the sell out of the entire project for shell values in excess of $225 psf.',
    image: '/images/transaction-magnolia-court-commercial-condos.png',
  },
  {
    slug: 'hillsboro-square-retail-center',
    title: 'Management & Sale of 127,000 SF Retail Center',
    location: 'Deerfield Beach, Florida',
    assetClass: 'retail',
    service: 'brokerage',
    clientType: 'private',
    client: 'Woolbright Development Corp.',
    year: '2004',
    // Order directly after the 10,000 SF Commercial Condominiums deal.
    sortYear: '2007',
    overview:
      'Hillsboro Square \u2013 Palm Aire Plaza, a neighborhood retail center fronting Federal Highway in Deerfield Beach.',
    outcome:
      'Atlantic Western was engaged in 2004 as the exclusive agent by the owner to execute a sales program for the nursery acreage. The property was sold for $5,625,000 or $95,000 per acre, within 6 months of engagement, for equestrian development purposes.',
    image: '/images/transaction-hillsboro-square-retail-center.png',
  },
  {
    slug: 'wachovia-bank-office-building',
    title: 'Lease & Sale of 58,000 SF Office',
    location: 'West Palm Beach, Florida',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'funds',
    client: 'American Financial Realty Trust, Philadelphia, PA',
    value: '$7,000,000',
    year: '2004',
    overview:
      'The Wachovia Bank Building, a historic Class B office building on Banyan Street in the heart of downtown West Palm Beach.',
    outcome:
      'In 2004, Atlantic Western was exclusively engaged to lease this historic downtown office building. Within 12 months of engagement, such assignment was completed and building leasing increased to 100%. In 2007 Atlantic Western successfully sold the asset for $7,000,000.',
    image: '/images/transaction-wachovia-bank-office-building.png',
  },
  {
    slug: 'delray-boutique-office-building',
    title: 'Sale of 16,000 SF Office Building',
    location: 'Delray Beach, Florida',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'private',
    client: 'Ironwood Properties, Delray Beach, Florida',
    value: '$3,500,000',
    year: '2004',
    overview:
      'A boutique office building situated in the heart of downtown Delray Beach.',
    outcome:
      'Atlantic Western was engaged as the exclusive agent for the owner to execute a RFP/sealed bid sales program for this Medical Office Building which was 100% vacant as of closing. Atlantic Western completed the bid and sales program in 90 days providing a cash sale of $3,500,000 or $116.00 psf.',
    image: '/images/transaction-delray-boutique-office-building.png',
  },
  {
    slug: 'lennar-corporate-center',
    title: '300,000 SF Complex Purchase & Finance',
    location: 'Miami, Florida',
    assetClass: 'office',
    service: 'finance',
    clientType: 'private',
    client: 'BC Properties, Miami, Florida',
    value: '$35,500,000',
    year: '2004',
    overview:
      'Lennar Corporate Center, a four-building office park positioned along SR 836 in Miami.',
    outcome:
      "Atlantic Western was engaged to provide advisory services for this investor's acquisition of this 300,000 sf, four building complex. Atlantic Western represented the buyer in the acquisition negotiations and due diligence for the $35,500,000 purchase of the property as well as arranged $24,800,000 of institutional debt for its acquisition, which assignment was completed within 60 days.",
    image: '/images/transaction-lennar-corporate-center.png',
  },
  {
    slug: 'wellington-nursery',
    title: 'Sale of Nursery',
    location: 'Wellington, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Silverlake Enterprises, Loxahatchee, Florida',
    value: '$5,625,000',
    year: '2004',
    overview:
      'A 59 acre nursery on open acreage in Wellington, sold for equestrian development purposes.',
    outcome:
      'Atlantic Western was engaged in 2004 as the exclusive agent by the owner to execute a sales program for the nursery acreage. The property was sold for $5,625,000 or $95,000 per acre, within 6 months of engagement, for equestrian development purposes.',
    image: '/images/transaction-wellington-nursery.png',
  },
  {
    slug: 'st-marys-medical-office',
    title: 'Sale of 30,000 SF Medical Office',
    location: 'Royal Palm Beach, Florida',
    assetClass: 'office',
    service: 'brokerage',
    clientType: 'private',
    client: 'Intracoastal Health Systems',
    value: '$3,500,000',
    year: '2003',
    overview:
      "St. Mary's Medical Office Building, a multi-tenant medical office property in Royal Palm Beach.",
    outcome:
      'Atlantic Western was engaged as the exclusive agent for the owner to execute a RFP/sealed bid sales program for this Medical Office Building which was 100% vacant as of closing. Atlantic Western completed the bid and sales program in 90 days providing a cash sale of $3,500,000 or $116.00 psf.',
    image: '/images/transaction-st-marys-medical-office.png',
  },
  {
    slug: 'universal-plaza-power-center',
    title: 'Management & Sale of 225,000 SF Retail Plaza',
    location: 'Lauderhill, Florida',
    assetClass: 'retail',
    service: 'brokerage',
    clientType: 'private',
    client: 'Woolbright Development Corp.',
    year: '2003',
    overview:
      'Universal Plaza, a power center fronting University Drive in Lauderhill.',
    outcome:
      'Atlantic Western assisted a private client in its as-is sale of this 112 acre tract, which was completed on an all cash basis for $14,400,000 within 10 months of engagement. Subsequently, as exclusive agents, engaged by the buyer, Atlantic Western created and executed a marketing and sales program for the development, sub-division and resale of this property.',
    image: '/images/transaction-universal-plaza-power-center.png',
  },
  {
    slug: 'worth-plaza-retail-center',
    title: 'Management, Leasing, & Construction of 89,000 SF Retail Center',
    location: 'Lake Worth, Florida',
    assetClass: 'retail',
    service: 'management',
    clientType: 'private',
    client: 'High Rock Lake Company',
    year: '2003',
    overview:
      'Worth Plaza, an un-anchored neighborhood center fronting Lake Worth Road in suburban Lake Worth.',
    outcome:
      'Atlantic Western was engaged to provide comprehensive property management, leasing and construction management services in connection with the physical and economic rehabilitation of this un-anchored center.',
    image: '/images/transaction-worth-plaza-retail-center.png',
  },
  {
    slug: 'wellington-development-land-112',
    title: 'Sale of Development Land',
    location: 'Wellington, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    value: '$14,400,000',
    year: '2003',
    overview:
      '112 acres of undeveloped equestrian development land in Wellington.',
    outcome:
      'Atlantic Western assisted a private client in its as-is sale of this 112 acre tract, which was completed on an all cash basis for $14,400,000 within 10 months of engagement. Subsequently, as exclusive agents, engaged by the buyer, Atlantic Western created and executed a marketing and sales program for the development, sub-division and resale of this property.',
    image: '/images/transaction-wellington-development-land-112.png',
  },
  {
    slug: 'wellington-polo-complex',
    title: 'Sale of Polo Complex',
    location: 'Wellington, Florida',
    assetClass: 'land',
    service: 'brokerage',
    clientType: 'private',
    client: 'Private Interests',
    value: '$3,000,000',
    year: '2002',
    overview:
      'A 40 acre full-service polo and equestrian complex in Wellington.',
    outcome:
      'Atlantic Western assisted a private client in its initial purchase of this 40 acre tract, which was developed into a full service polo and equestrian complex. Subsequently, as exclusive agents, Atlantic Western was engaged by the client to create and execute a marketing and sales program for the property which was successfully completed within one year for $3,000,000.',
    image: '/images/transaction-wellington-polo-complex.png',
  },
  {
    slug: 'twin-oak-plaza',
    title: 'Management, Leasing & Sale of 114,886 SF Retail Plaza',
    location: 'Ft. Lauderdale, Florida',
    assetClass: 'retail',
    service: 'management',
    clientType: 'institutional',
    client: 'Emmes Asset Management, New York, NY',
    value: '$7,200,000',
    year: '2002',
    overview:
      'Twin Oak Plaza, a Winn-Dixie anchored center fronting Davie Boulevard in Ft. Lauderdale.',
    outcome:
      'Atlantic Western was engaged by Emmes to assist in their purchase of this center and to provide exclusive management and leasing services in the physical rehabilitation and re-leasing of this asset. Over a 3 year period, this center was re-anchored and occupancy increased to 98%. In 2002, Atlantic Western was exclusively engaged by the client to execute an institutional sales program which was successfully completed within six months, generating a $7,200,000 cash sale to a private investment group.',
    image: '/images/transaction-twin-oak-plaza.png',
  },
]

export function getTransaction(slug: string) {
  return transactions.find((t) => t.slug === slug)
}

export function getAssetClasses() {
  return Array.from(new Set(transactions.map((t) => t.assetClass)))
}

export function getRelatedTransactions(slug: string, limit = 3) {
  const current = getTransaction(slug)
  if (!current) return []
  const sameClass = transactions.filter(
    (t) => t.slug !== slug && t.assetClass === current.assetClass,
  )
  const others = transactions.filter(
    (t) => t.slug !== slug && t.assetClass !== current.assetClass,
  )
  return [...sameClass, ...others].slice(0, limit)
}
