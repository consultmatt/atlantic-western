import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Commercial Receiverships",
  description:
    "Four decades of workout advisory, litigation and commercial receivership experience. Brad Scherer is a recognized Florida court-appointed receiver and expert witness in Federal and State Court.",
}

const receivershipSlugs = [
  "cityplace-south-tower",
  "square-one-industrial-complex-west-palm-beach-florida",
  "brandywine-office-complex-west-palm-beach-florida",
  "port-st-lucie-shopping-center-st-lucie-florida",
  "forest-hill-plaza-west-palm-beach-florida",
  "jefferson-plaza-ft-pierce-florida",
  "coca-cola-warehouse-leesburg-florida",
  "rampmaster-warehouse-vero-beach-florida",
]

export default function ReceivershipsPage() {
  const work = receivershipSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Commercial Receiverships",
        title: "The court-appointed receiver lenders and judges rely on",
        description:
          "When assets are at risk, we protect the collateral, stabilize operations and recover value — with the creditor's perspective and the operator's hands.",
        image: "/images/service-receiverships.jpg",
        imageAlt: "Large industrial warehouse with loading docks in Palm Beach County",
      }}
      intro={{
        eyebrow: "40 years of experience",
        heading: "Workout advisory, litigation and commercial receivership",
        paragraphs: [
          "Atlantic Western's principals have a 40-year track record of delivering specialized workout and commercial receivership services to banks, regulatory agencies, Wall Street-based institutional funds and financial firms; on assets throughout the United States with a primary emphasis in South Florida.",
          "Our backgrounds as bankers and work-out specialists give us the combination of a creditor's perspective together with extensive operating experience — allowing us to provide the most cost-effective solutions on all types of real estate including retail, office, industrial, land as well as multi-family and residential development projects.",
          "In 2012, Brad Scherer of Atlantic Western was the court appointed receiver for Sabadell Bank on an 87,000 sf warehouse property in Palm Beach County. After addressing many property issues, resolving the foreclosure and securing title in less than 12 months, Atlantic Western successfully brokered the asset sale for the bank.",
          "Brad Scherer, President of Atlantic Western, is an admitted and recognized expert in commercial real estate matters in both Federal Court as well as State Court, and an experienced Florida Court Appointed Receiver. To date, he has been nominated/appointed as a receiver in over 20 different cases and matters in State Court jurisdictions including Broward, Palm Beach, Martin & St. Lucie Counties in Florida.",
        ],
      }}
      highlights={[
        "Recognized expert in Federal and State Court proceedings",
        "Appointed or nominated as receiver in 20+ Florida cases",
        "Banker and workout backgrounds — a creditor's point of view",
        "Proven record executing precise court orders and mandates",
      ]}
      capabilities={{
        eyebrow: "The benefits of a court-appointed receiver",
        title: "What Atlantic Western provides when appointed",
        items: [
          "Protecting collateral from waste or destruction and preserving core value",
          "Coordinating forensic, audit and traditional accounting with CPA firms",
          "Managing cash flow to pay critical expenses within approved budgets",
          "Comprehensive analysis of operations, management and areas of exposure",
          "Vendor, sub-contractor and employee engagement and supervision",
          "Identifying and addressing code enforcement and permitting issues",
          "Preventative and critical maintenance, repairs and construction services",
          "Development entitlement preservation and commercial tenant build-outs",
          "Securing deposits, aggressive rent collection and tenant relations",
          "New tenant leasing, value enhancement and detailed monthly reporting",
        ],
      }}
      secondaryImage={{
        src: "/images/service-receiverships-condo.jpg",
        alt: "Luxury high-rise condominium tower at dusk in Palm Beach County",
        caption:
          "Engaged by Scotia Bank on a $119mm foreclosure of a 420-unit condominium — Atlantic Western secured title, served on the Condo Board, repositioned the asset and assisted the lender's bulk-sale recovery.",
      }}
      work={{
        eyebrow: "Representative work",
        title: "Selected receivership & workout engagements",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Facing a distressed asset or litigation?",
        title: "Engage a proven Florida court-appointed receiver",
        description:
          "Atlantic Western brings the legal knowledge, operating experience and creditor perspective to protect collateral, stabilize assets and recover value.",
      }}
    />
  )
}
