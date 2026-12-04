import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = { title: "Property Management" }

export default function PropertyManagementPage() {
  return (
    <ServiceDetail
      hero={{ eyebrow: "Services", title: "Property Management", description: "Hands-on management, construction oversight and lease administration.", image: "/images/asset-office.png", imageAlt: "Office" }}
      intro={{ eyebrow: "Operations", heading: "Stabilizing and repositioning assets", paragraphs: ["We provide hands-on property management for commercial and equestrian assets."] }}
      highlights={["Lease administration", "Construction oversight", "Tenant relations", "Financial reporting"]}
      capabilities={{ eyebrow: "Capabilities", title: "Management services", items: ["Day-to-day operations", "CapEx project management", "Lease administration", "Reporting"] }}
      cta={{ eyebrow: "Next step", title: "Discuss property management", description: "Contact us to learn more." }}
    />
  )
}
