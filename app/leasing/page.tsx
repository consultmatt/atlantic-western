import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Leasing",
  description:
    "Strategic leasing programs that drive occupancy and net operating income across office, retail and industrial assets throughout South Florida.",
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

export default function LeasingPage() {
  const work = managementSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Leasing",
        title: "Leasing programs engineered to lift occupancy and income",
        description:
          "We position space, target the right tenants and structure deals that maximize long-term value across office, retail and industrial assets.",
        image: "/images/transaction-wachovia-bank-office-building.png",
        imageAlt: "The Wachovia Bank Building, a historic Class B office building on Banyan Street in downtown West Palm Beach, Florida",
      }}
      intro={{
        eyebrow: "Occupancy and income",
        heading: "Strategic leasing that drives net operating income",
        paragraphs: [
          "Atlantic Western designs and executes leasing programs that stabilize and reposition commercial real estate. We combine deep market knowledge with an owner's mindset — pricing space correctly, marketing it aggressively and negotiating terms that protect long-term value.",
          "From single vacancies to full building repositioning, our team manages the entire leasing lifecycle: market analysis, tenant targeting, deal structuring, build-out coordination and lease administration.",
        ],
      }}
      highlights={[
        "Office, retail and industrial leasing expertise",
        "Market analysis and precise, competitive space pricing",
        "Tenant targeting, marketing and deal negotiation",
        "Build-out coordination and lease administration",
      ]}
      capabilities={{
        eyebrow: "What we handle",
        title: "Our leasing services",
        items: [
          "Market & Competitive Analysis",
          "Tenant Targeting & Marketing Campaigns",
          "Lease Structuring & Negotiation",
          "Renewals, Expansions & Retention",
          "Tenant Improvement & Build-Out Coordination",
          "Lease Administration & Reporting",
        ],
      }}
      work={{
        eyebrow: "Representative work",
        title: "Commercial assets across our platform",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Space to fill or a building to reposition?",
        title: "Build a leasing program that performs",
        description:
          "Atlantic Western drives occupancy and net operating income with disciplined, owner-minded leasing across office, retail and industrial assets.",
      }}
    />
  )
}
