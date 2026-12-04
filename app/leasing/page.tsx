import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = { title: "Leasing" }

export default function LeasingPage() {
  return (
    <ServiceDetail
      hero={{ eyebrow: "Services", title: "Leasing", description: "Office, industrial, and retail leasing representation across South Florida.", image: "/images/asset-office.png", imageAlt: "Office" }}
      intro={{ eyebrow: "Representation", heading: "Tenant and landlord representation", paragraphs: ["We represent both landlords and tenants in office, industrial, and retail transactions."] }}
      highlights={["Market knowledge across South Florida", "Landlord and tenant representation", "Lease negotiation expertise"]}
      capabilities={{ eyebrow: "Capabilities", title: "Leasing services", items: ["Site selection", "Lease negotiation", "Market analysis", "Tenant representation"] }}
      cta={{ eyebrow: "Next step", title: "Discuss your leasing needs", description: "Contact us to get started." }}
    />
  )
}
