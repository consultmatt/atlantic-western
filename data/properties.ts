// Centralized property / transaction data. All entries are sample content.

export const categories = [
  "Office",
  "Retail",
  "Industrial",
  "Land & Development",
] as const;

export type Category = (typeof categories)[number];
export type Status = "Active Offering" | "Completed Transaction";

export interface Property {
  id: number;
  slug: string;
  title: string;
  category: Category;
  location: string;
  /** Display string so values like "Confidential" are possible. */
  price: string;
  /** Display string including units, e.g. "186,000 SF" or "84.6 Acres". */
  size: string;
  status: Status;
  /** Controls which properties appear in the home page "Featured" section. */
  featured: boolean;
  summary: string;
  fullDescription: string[];
  highlights: string[];
  images: { src: string; alt: string }[];
}

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

export const properties: Property[] = [
  {
    id: 1,
    slug: "meridian-tower-denver",
    title: "Meridian Tower",
    category: "Office",
    location: "Denver, Colorado",
    price: "$48,500,000",
    size: "186,000 SF",
    status: "Active Offering",
    featured: true,
    summary:
      "A 22-story Class A office tower in the heart of Denver's Central Business District, 91% leased to a diversified roster of professional-services tenants.",
    fullDescription: [
      "Meridian Tower is a 22-story, 186,000-square-foot Class A office tower positioned on a prominent corner in Denver's Central Business District. Completed in 2009 and comprehensively repositioned in 2022, the property offers efficient 8,500-square-foot floor plates, floor-to-ceiling glass and unobstructed views of the Front Range.",
      "The building is 91% leased to 27 tenants with a weighted average lease term of 6.1 years. The rent roll is anchored by regional law, accounting and wealth-management firms, providing durable in-place cash flow with mark-to-market upside on near-term rollover.",
      "The offering presents investors with an opportunity to acquire a best-in-class asset at a meaningful discount to replacement cost in one of the nation's most educated and fastest-growing metropolitan areas.",
    ],
    highlights: [
      "91% leased to 27 tenants with a 6.1-year WALT",
      "$14M capital program completed in 2022, including new lobby and amenity floor",
      "LEED Gold and Energy Star certified",
      "Attached 410-stall structured parking garage (2.2 / 1,000 SF)",
      "Two blocks from the 16th Street Mall and Union Station transit hub",
    ],
    images: [
      { src: img("1486406146926-c627a92ad1ab"), alt: "Glass office tower against a blue sky" },
      { src: img("1497366216548-37526070297c"), alt: "Modern open office interior" },
      { src: img("1431540015161-0bf868a2d407"), alt: "Conference room with city views" },
    ],
  },
  {
    id: 2,
    slug: "400-harbor-point-boston",
    title: "400 Harbor Point",
    category: "Office",
    location: "Boston, Massachusetts",
    price: "$62,750,000",
    size: "142,500 SF",
    status: "Completed Transaction",
    featured: false,
    summary:
      "Represented the seller in the disposition of a fully leased, waterfront creative-office building in Boston's Seaport District.",
    fullDescription: [
      "400 Harbor Point is a six-story, 142,500-square-foot creative-office building in Boston's Seaport District. The adaptive-reuse property combines original brick-and-timber character with modern building systems and a rooftop terrace overlooking the harbor.",
      "Ashford Partners was retained by a private equity sponsor to market the asset following a successful lease-up. The firm ran a targeted, two-round marketing process that generated 14 offers from domestic and offshore investors.",
      "The property traded to a core-plus institutional buyer at a price well above the initial guidance, closing 45 days after the award.",
    ],
    highlights: [
      "100% leased at closing to technology and life-science tenants",
      "14 offers received through a two-round marketing process",
      "Closed 45 days from award with no re-trade",
      "Sale price exceeded initial guidance by 8%",
    ],
    images: [
      { src: img("1554469384-e58fac16e23a"), alt: "Curved glass office facade" },
      { src: img("1497366811353-6870744d04b2"), alt: "Bright open office floor" },
      { src: img("1497215728101-856f4ea42174"), alt: "Office workspace beside floor-to-ceiling windows" },
    ],
  },
  {
    id: 3,
    slug: "northgate-commons-scottsdale",
    title: "Northgate Commons",
    category: "Retail",
    location: "Scottsdale, Arizona",
    price: "$21,900,000",
    size: "96,400 SF",
    status: "Active Offering",
    featured: true,
    summary:
      "A grocery-anchored neighborhood center in affluent North Scottsdale, 96% leased with a long-term national grocer anchor.",
    fullDescription: [
      "Northgate Commons is a 96,400-square-foot, grocery-anchored neighborhood shopping center situated at a signalized intersection in North Scottsdale. The center is anchored by a top-performing national grocer on a lease extending through 2036.",
      "Complementing the anchor is a curated mix of necessity-based and service tenants, including a pharmacy, fitness concept, quick-service restaurants and medical users, driving consistent daily traffic.",
      "With household incomes exceeding $165,000 within a three-mile radius and limited competing retail supply, the property offers investors stable, defensive income in one of the Phoenix metro's most desirable submarkets.",
    ],
    highlights: [
      "96% leased; grocery anchor reports sales above national average",
      "Anchor lease term through 2036 with rent escalations",
      "Average household income of $165,000+ within three miles",
      "Over 48,000 vehicles per day at the adjacent intersection",
      "Two pad sites with drive-thru capability",
    ],
    images: [
      { src: img("1604719312566-8912e9227c6a"), alt: "Grocery store aisle" },
      { src: img("1528698827591-e19ccd7bc23d"), alt: "Retail storefront" },
      { src: img("1441986300917-64674bd600d8"), alt: "Boutique retail interior" },
    ],
  },
  {
    id: 4,
    slug: "main-and-fifth-retail-austin",
    title: "Main & Fifth Retail Portfolio",
    category: "Retail",
    location: "Austin, Texas",
    price: "$14,200,000",
    size: "38,750 SF",
    status: "Completed Transaction",
    featured: false,
    summary:
      "Advised on the sale of a three-building urban street-retail portfolio in downtown Austin's Second Street District.",
    fullDescription: [
      "The Main & Fifth Retail Portfolio comprised three ground-floor street-retail buildings totaling 38,750 square feet in downtown Austin's walkable Second Street District.",
      "Ashford Partners advised a family office on the disposition, positioning the portfolio to both private investors and regional retail REITs. The firm's underwriting highlighted below-market in-place rents and strong tenant sales across the restaurant and apparel lineup.",
      "The portfolio was acquired by a regional retail operator seeking a long-term hold in the urban core.",
    ],
    highlights: [
      "Three buildings sold as a single portfolio",
      "In-place rents approximately 15% below market",
      "Tenant mix of local and national restaurant and apparel brands",
      "Closed in 60 days with an all-cash buyer",
    ],
    images: [
      { src: img("1567401893414-76b7b1e5a7a5"), alt: "Clothing displayed in a retail shop" },
      { src: img("1555529669-e69e7aa0ba9a"), alt: "Shopper browsing clothing racks" },
      { src: img("1528698827591-e19ccd7bc23d"), alt: "Street-level storefront" },
    ],
  },
  {
    id: 5,
    slug: "interstate-logistics-center-fort-worth",
    title: "Interstate Logistics Center",
    category: "Industrial",
    location: "Fort Worth, Texas",
    price: "$58,400,000",
    size: "412,000 SF",
    status: "Active Offering",
    featured: true,
    summary:
      "A newly delivered, 36-foot clear-height distribution facility along the I-35W corridor, fully leased to an investment-grade tenant.",
    fullDescription: [
      "Interstate Logistics Center is a 412,000-square-foot, cross-dock distribution facility delivered in 2024 within the AllianceTexas submarket of Dallas–Fort Worth. The building features 36-foot clear heights, 84 dock-high doors and 180 trailer stalls.",
      "The facility is 100% leased to an investment-grade third-party logistics provider on a 10-year lease with 3.5% annual escalations, providing investors with long-duration, bond-like cash flow.",
      "Dallas–Fort Worth remains the nation's leading industrial market by net absorption, and the property's immediate access to I-35W and the BNSF intermodal hub positions it for durable tenant demand.",
    ],
    highlights: [
      "100% leased to an investment-grade tenant through 2034",
      "3.5% annual rent escalations",
      "36' clear height, 84 dock-high doors, 180 trailer stalls",
      "ESFR sprinkler system and 4,000-amp power",
      "Minutes from I-35W and the BNSF intermodal facility",
    ],
    images: [
      { src: img("1586528116311-ad8dd3c8310d"), alt: "Modern distribution warehouse interior" },
      { src: img("1553413077-190dd305871c"), alt: "Warehouse racking aisle" },
      { src: img("1565793298595-6a879b1d9492"), alt: "Aerial view of trucks at a logistics facility" },
    ],
  },
  {
    id: 6,
    slug: "riverside-industrial-park-charlotte",
    title: "Riverside Industrial Park",
    category: "Industrial",
    location: "Charlotte, North Carolina",
    price: "$33,600,000",
    size: "268,000 SF",
    status: "Completed Transaction",
    featured: false,
    summary:
      "Represented the seller of a four-building, multi-tenant light-industrial park in Charlotte's west submarket.",
    fullDescription: [
      "Riverside Industrial Park is a four-building, 268,000-square-foot multi-tenant light-industrial and flex park located minutes from Charlotte Douglas International Airport and the I-85 / I-485 interchange.",
      "Ashford Partners represented a regional developer in the sale of the stabilized park. The firm's marketing emphasized the park's small-bay format, a segment with historically low vacancy and strong rent growth across the Carolinas.",
      "The park was acquired by a national industrial REIT expanding its small-bay platform in the Southeast.",
    ],
    highlights: [
      "Four buildings totaling 268,000 SF; 94% leased at sale",
      "Diverse tenant base of 31 businesses",
      "Small-bay format with suites from 4,000 SF",
      "Buyer was a national industrial REIT",
    ],
    images: [
      { src: img("1587293852726-70cdb56c2866"), alt: "Warehouse with stacked pallets" },
      { src: img("1581091226825-a6a2a5aee158"), alt: "Light manufacturing workspace" },
      { src: img("1565793298595-6a879b1d9492"), alt: "Aerial view of an industrial site" },
    ],
  },
  {
    id: 7,
    slug: "cedar-ridge-land-franklin",
    title: "Cedar Ridge",
    category: "Land & Development",
    location: "Franklin, Tennessee",
    price: "$12,700,000",
    size: "84.6 Acres",
    status: "Active Offering",
    featured: false,
    summary:
      "An 84.6-acre master-planned development site south of Nashville, zoned for mixed residential and neighborhood commercial use.",
    fullDescription: [
      "Cedar Ridge is an 84.6-acre development site in Franklin, Tennessee, one of the fastest-growing and highest-income communities in the Nashville metropolitan area. The property is zoned for a mix of single-family, townhome and neighborhood commercial uses.",
      "A concept plan supports up to 310 residential units and approximately 45,000 square feet of commercial space. Water and sewer capacity are available at the property line, and preliminary engineering has been completed.",
      "The site is offered with entitlements in place, allowing a buyer to move quickly toward site development in a supply-constrained submarket.",
    ],
    highlights: [
      "84.6 acres zoned for mixed residential and commercial",
      "Concept plan supports up to 310 units plus 45,000 SF of retail",
      "Utilities available at the property line",
      "Located in the top-rated Williamson County school district",
      "Preliminary engineering and environmental reports complete",
    ],
    images: [
      { src: img("1500382017468-9049fed747ef"), alt: "Open field at sunset" },
      { src: img("1503387762-592deb58ef4e"), alt: "Architect reviewing development plans" },
      { src: img("1541888946425-d81bb19240f5"), alt: "Aerial view of a site under construction" },
    ],
  },
  {
    id: 8,
    slug: "lakeshore-mixed-use-site-tampa",
    title: "Lakeshore Mixed-Use Site",
    category: "Land & Development",
    location: "Tampa, Florida",
    price: "Confidential",
    size: "6.2 Acres",
    status: "Completed Transaction",
    featured: false,
    summary:
      "Advised on the sale of an entitled urban infill site approved for a 420-unit mixed-use development near downtown Tampa.",
    fullDescription: [
      "The Lakeshore Mixed-Use Site is a 6.2-acre urban infill parcel located just north of downtown Tampa. The site carries approvals for a 420-unit multifamily development with 30,000 square feet of ground-floor retail.",
      "Ashford Partners advised the landowner on entitlement strategy and subsequently on the disposition, targeting national multifamily developers with an active Florida pipeline.",
      "The site was sold to a national developer, which commenced construction within nine months of closing. Terms of the transaction were not disclosed.",
    ],
    highlights: [
      "Approved for 420 multifamily units and 30,000 SF of retail",
      "Firm advised on both entitlements and disposition",
      "Buyer broke ground within nine months of closing",
      "Terms confidential at the request of the parties",
    ],
    images: [
      { src: img("1541888946425-d81bb19240f5"), alt: "Aerial view of a construction site" },
      { src: img("1503387762-592deb58ef4e"), alt: "Development plans on a desk" },
      { src: img("1519501025264-65ba15a82390"), alt: "Downtown city street" },
    ],
  },
];

export const getPropertyBySlug = (slug: string) =>
  properties.find((p) => p.slug === slug);

export const getFeaturedProperties = () =>
  properties.filter((p) => p.featured).slice(0, 3);

export const getActiveOfferings = () =>
  properties.filter((p) => p.status === "Active Offering");

export const getRelatedProperties = (property: Property, count = 3) =>
  properties
    .filter((p) => p.slug !== property.slug && p.category === property.category)
    .concat(
      properties.filter(
        (p) => p.slug !== property.slug && p.category !== property.category,
      ),
    )
    .slice(0, count);
