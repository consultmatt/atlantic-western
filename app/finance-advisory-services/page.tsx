import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Finance & Advisory",
  description:
    "For over 35 years Atlantic Western has provided real estate finance and advisory services to institutional and private clients — debt and equity origination, workouts, valuation and disposition strategy.",
}

const advisorySlugs = [
  "sheraton-harbor-place-ft-myers-fl",
  "the-bridge-hotel-boca-raton-florida",
  "church-loans-commercial-land",
  "cityplace-south-tower",
  "bank-of-america-ground-lease-belmont-shore",
  "bank-of-america-office-building",
  "commercial-property-sale-mixed-use-office-retail",
  "transfer-of-development-rights-tdr-west-palm-beach-florida",
  "port-mayaca-plantation-phase-2",
  "camaro-farms-agricultural-land",
  "grand-cru-apartment-portfolio-florida",
  "carol-city-apartments-dade-county-florida",
  "magnolia-court-commercial-condos",
  "reflections-office-towers",
  "hillsboro-square-retail-center",
  "universal-plaza-power-center",
  "square-one-industrial-complex-west-palm-beach-florida",
  "brandywine-office-complex-west-palm-beach-florida",
]

export default function FinanceAdvisoryPage() {
  const work = advisorySlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Finance & Advisory",
        title: "Careful analysis. Maximized returns.",
        description:
          "Investment-banking discipline applied to real estate — originating capital, underwriting risk and advising owners through every phase of the investment lifecycle.",
        image: "/images/transaction-st-marys-medical-office.png",
        imageAlt: "St. Mary's Medical Office Building, a multi-tenant medical office property in Royal Palm Beach, Florida",
      }}
      intro={{
        eyebrow: "A proven track record",
        heading: "Advisory that materially improves financial performance",
        paragraphs: [
          "Atlantic Western has a unique and proven track record providing real estate advisory services to institutional and private clients — materially improving the financial performance of acquisitions, ongoing operations and sales across commercial, industrial, residential and land assets.",
          "For over 35 years we have advised financial institutions and private capital in South Florida, helping our clients navigate complex and dynamic market conditions with rigorous analysis and disciplined execution.",
          "Our experience includes originating, underwriting and closing the $55,000,000 equity and debt refinancing of a 700,000 sf Class A office portfolio for Apollo Real Estate Advisors — and subsequently advising Apollo on the sale of its partnership interests.",
        ],
      }}
      highlights={[
        "35+ years advising institutional and private capital",
        "Debt and equity origination, underwriting and closing",
        "Bank workouts and creditor advisory services",
        "Valuation, feasibility and sensitivity analysis",
      ]}
      capabilities={{
        eyebrow: "What we offer",
        title: "Our finance & advisory services",
        items: [
          "Advisory for Equity & Debt Financing or Refinancing",
          "Bank Workouts & Creditor Advisory Services",
          "Pre-Purchase Due Diligence",
          "Pro-Forma, Feasibility & Sensitivity Analysis",
          "Buy-Sell Strategy by Property Type",
          "Asset Valuations & Strategic Market Analysis",
          "Sub-Performing Asset & REO Management",
          "Disposition Plan Creation & Implementation",
          "Project Branding, Market Targeting & Sales Programs",
        ],
      }}
      testimonial={{
        quote:
          "When making large real estate investments, it is vital to have experience in asset analysis and management. We feel it is critical to use experts such as Atlantic Western on our investment team to achieve a maximum return on each asset. Brad and the team at Atlantic Western regularly go above and beyond our performance expectations.",
        attribution: "Apollo Real Estate Advisors",
      }}
      work={{
        eyebrow: "Representative work",
        title: "Finance & advisory engagements",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Financing, valuing or repositioning an asset?",
        title: "Add investment-banking rigor to your real estate",
        description:
          "Atlantic Western delivers the analysis, capital relationships and advisory experience to maximize your investment returns and management decisions.",
      }}
    />
  )
}
