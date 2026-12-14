import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Asset Management",
  description:
    "Atlantic Western builds and executes comprehensive asset management plans for financial institutions, government agencies, funds and private owners across the United States.",
}

const managementSlugs = [
  "cityplace-south-tower",
  "hillsboro-square-retail-center",
  "universal-plaza-power-center",
  "worth-plaza-retail-center",
  "twin-oak-plaza",
  "coral-palm-plaza-coral-springs-florida",
  "brandywine-office-complex-west-palm-beach-florida",
  "plantation-village-shopping-center-plantation-florida",
  "lantana-center-lantana-florida",
  "carol-city-apartments-dade-county-florida",
  "port-st-lucie-shopping-center-st-lucie-florida",
  "forest-hill-plaza-west-palm-beach-florida",
  "jefferson-plaza-ft-pierce-florida",
  "lago-plaza-hialeah-florida",
  "worthington-office-park-west-palm-beach-florida",
  "corporate-courts-office-complex-miami-lakes-florida",
  "grand-cru-apartment-portfolio-florida",
  "square-one-industrial-complex-west-palm-beach-florida",
  "tequesta-plaza-tequesta-florida",
  "wellington-marketplace-center-wellington-florida",
  "stuart-marketplace-stuart-florida",
  "rutgers-plaza-jacksonville-florida",
  "loggers-run-boca-raton-florida",
  "sample-square-deerfield-beach-florida",
  "plaza-de-diego-rio-piedras-puerto-rico",
  "gold-coast-properties-margate-florida",
  "reflections-in-the-park-boca-raton-florida",
  "hillsboro-financial-center-deerfield-beach-florida",
  "nursery-acreage-wellington-florida",
]

export default function AssetManagementPage() {
  const work = managementSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Asset Management",
        title: "Protecting and compounding value across every asset class",
        description:
          "Institutional-grade strategy meets hands-on execution — turning underperforming real estate into optimized, disposition-ready assets.",
        image: "/images/transaction-lennar-corporate-center.png",
        imageAlt: "Aerial view of the Lennar Corporate Center, a four-building office park in Miami, Florida",
      }}
      intro={{
        eyebrow: "A depth of experience",
        heading: "A strategic approach to providing solutions",
        paragraphs: [
          "Atlantic Western's particular expertise is the formation and implementation of comprehensive asset management plans, developed over many years working directly with financial institutions, government agencies, Wall Street-based bulk portfolio owners and individual owners of real estate assets throughout the United States.",
          "We begin each assignment by carefully determining how best to deploy our skills, services and expertise to generate expedient, cost-effective solutions — aligning every decision with our client's investment objectives.",
        ],
      }}
      highlights={[
        "Decades advising banks, agencies, funds and private owners nationwide",
        "A creditor's perspective combined with deep operating experience",
        "Plans built for both value enhancement and capital recovery",
        "Senior principals engaged directly on every mandate",
      ]}
      capabilities={{
        eyebrow: "What we deliver",
        title: "Asset management services",
        items: [
          "Asset Stabilization & Acquisition",
          "Increased Cash Flow & Value Enhancement",
          "Receiver Services",
          "Litigation Management",
          "Disposition & Capital Recovery",
          "Debt & Equity Restructurings",
        ],
      }}
      testimonial={{
        quote:
          "The Atlantic Western team played a significant role in maximizing the returns of this multi-million dollar real estate loan and OREO portfolio. At PNC we firmly believe in the value of outsourcing key real estate investment matters to experts who understand the various geographic and special dynamic needs of each real estate asset.",
        attribution: "PNC Bank",
      }}
      work={{
        eyebrow: "Representative work",
        title: "Assets we have managed and repositioned",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Have a portfolio or asset to optimize?",
        title: "Put an institutional asset management team to work",
        description:
          "From stabilization and value enhancement to disposition and capital recovery, Atlantic Western designs and executes the plan that maximizes your return.",
      }}
    />
  )
}
