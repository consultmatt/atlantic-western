import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Asset Management",
  description: site.services.find(s => s.slug === "asset-management")?.summary || "Asset management services",
}

export default function AssetManagementPage() {
  return (
    <ServiceDetail
      hero={{
        eyebrow: "Services",
        title: "Asset Management",
        description: "Institutional-grade oversight and reporting for commercial and equestrian real estate portfolios.",
        image: "/images/asset-office.png",
        imageAlt: "Office building",
      }}
      intro={{
        eyebrow: "Fiduciary discipline",
        heading: "Protecting and enhancing asset value",
        paragraphs: [
          "Our asset management practice provides institutional-quality reporting, budgeting, and strategic planning for owners and investors.",
          "We combine local market knowledge with rigorous financial oversight to maximize returns while preserving capital.",
        ],
      }}
      highlights={[
        "Monthly and quarterly reporting packages",
        "Budget preparation and variance analysis",
        "Capital expenditure planning",
        "Lease administration and tenant relations",
      ]}
      capabilities={{
        eyebrow: "Capabilities",
        title: "What we deliver",
        items: [
          "Portfolio performance reporting",
          "Property-level budgeting",
          "CapEx project management",
          "Investor communications",
        ],
      }}
      cta={{
        eyebrow: "Next step",
        title: "Discuss your portfolio",
        description: "Contact us to learn how we can support your asset management needs.",
      }}
    />
  )
}
