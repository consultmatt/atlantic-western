import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Property Management",
  description:
    "Hands-on, detail-driven property management for retail, commercial, industrial, residential and land assets — with consistent reporting and relentless value enhancement.",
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

export default function PropertyManagementPage() {
  const work = managementSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Property Management",
        title: "Hands-on management that turns operations into performance",
        description:
          "We treat every property as if it were our own — driving occupancy, controlling cost and reporting with clarity at every step.",
        image: "/images/transaction-hillsboro-square-retail-center.png",
        imageAlt: "Hillsboro Square - Palm Aire Plaza, a neighborhood retail center fronting Federal Highway in Deerfield Beach, Florida",
      }}
      intro={{
        eyebrow: "Enhanced performance",
        heading: "Detailed, hands-on management with consistent reporting",
        paragraphs: [
          "When the Atlantic Western team takes on a property management assignment, we take it personally. Whether it's retail, commercial, industrial, residential or land, we apply our extensive expertise and dedicate our efforts to the value enhancement of the property.",
          "Our approach combines rigorous financial discipline with attentive, on-the-ground operations — protecting the physical asset while maximizing net operating income for our clients.",
        ],
      }}
      highlights={[
        "Retail, commercial, industrial, residential and land experience",
        "Aggressive rent collection and disciplined expenditure control",
        "Transparent monthly financial reporting and variance analysis",
        "Construction, engineering and environmental oversight in-house",
      ]}
      capabilities={{
        eyebrow: "Areas of concentration",
        title: "Our property management services",
        items: [
          "Comprehensive Due Diligence Services",
          "Feasibility & Alternative Use Studies",
          "Personnel & Operations Management",
          "Engineering & Environmental Inspection and Resolution",
          "Real Estate Tax Appeals",
          "Physical Plant Maintenance & Security",
          "Construction Management",
          "Aggressive Rent Collection & Expenditure Accounting",
          "Monthly Financial Reports & Variance Analysis",
          "Insurance Review & Coordination",
          "Evictions & Collection Proceedings",
        ],
      }}
      testimonial={{
        quote:
          "Atlantic Western has done a fantastic job for us. We have been working with them since Atlantic Western was founded and recommend them highly. We look forward to continuing our relationship and doing more business with the Atlantic Western team.",
        attribution: "Emmes Asset Management Corp.",
      }}
      work={{
        eyebrow: "Representative work",
        title: "Properties we have stabilized and managed",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Need a management team that shows up?",
        title: "Let us take your property personally",
        description:
          "From due diligence and construction management to rent collection and reporting, Atlantic Western delivers the hands-on management that protects and grows your asset.",
      }}
    />
  )
}
