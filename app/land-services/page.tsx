import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = { title: "Land Services" }

export default function LandServicesPage() {
  return (
    <ServiceDetail
      hero={{ eyebrow: "Services", title: "Land Services", description: "Acquisition, disposition, and entitlement of development land throughout Florida.", image: "/images/asset-land.png", imageAlt: "Land" }}
      intro={{ eyebrow: "Land", heading: "From raw land to entitled sites", paragraphs: ["We advise on the acquisition, entitlement, and disposition of development land."] }}
      highlights={["Site selection and acquisition", "Entitlement strategy", "Disposition of development land", "Agricultural and equestrian land"]}
      capabilities={{ eyebrow: "Capabilities", title: "Land services", items: ["Acquisition advisory", "Entitlement support", "Disposition strategy", "Market analysis"] }}
      cta={{ eyebrow: "Next step", title: "Discuss a land assignment", description: "Contact us to get started." }}
    />
  )
}
