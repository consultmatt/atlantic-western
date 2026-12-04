import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = { title: "Finance & Advisory" }

export default function FinancePage() {
  return (
    <ServiceDetail
      hero={{ eyebrow: "Services", title: "Finance & Advisory", description: "Debt, equity, and capital advisory for commercial and equestrian real estate.", image: "/images/asset-land.png", imageAlt: "Land" }}
      intro={{ eyebrow: "Capital", heading: "Structuring the right capital solution", paragraphs: ["We advise on debt, equity, joint ventures, and recapitalizations."] }}
      highlights={["Debt placement", "Equity capital advisory", "Joint venture structuring", "Recapitalization strategies"]}
      capabilities={{ eyebrow: "Capabilities", title: "Advisory services", items: ["Debt advisory", "Equity placement", "JV structuring", "Financial modeling"] }}
      cta={{ eyebrow: "Engagement", title: "Discuss your capital needs", description: "Contact us confidentially." }}
    />
  )
}
