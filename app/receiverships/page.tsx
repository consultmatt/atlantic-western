import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Receiverships",
  description: "Court-appointed commercial receivership services throughout Florida.",
}

export default function ReceivershipsPage() {
  return (
    <ServiceDetail
      hero={{
        eyebrow: "Services",
        title: "Receiverships",
        description: "Experienced court-appointed receivers for commercial and equestrian properties.",
        image: "/images/asset-multifamily.png",
        imageAlt: "Commercial property",
      }}
      intro={{
        eyebrow: "Court-appointed expertise",
        heading: "Stabilizing and maximizing value in distressed situations",
        paragraphs: [
          "We serve as court-appointed receivers for commercial real estate, bringing operational expertise and fiduciary discipline to complex situations.",
          "Our team has managed properties ranging from office and retail to equestrian facilities and development land.",
        ],
      }}
      highlights={[
        "Rapid stabilization of distressed assets",
        "Transparent reporting to the court and parties",
        "Experienced in equestrian and commercial properties",
        "Coordination with lenders, borrowers, and counsel",
      ]}
      capabilities={{
        eyebrow: "Capabilities",
        title: "Receivership services",
        items: [
          "Property stabilization and operations",
          "Financial reporting and accounting",
          "Asset disposition strategies",
          "Court reporting and compliance",
        ],
      }}
      cta={{
        eyebrow: "Engagement",
        title: "Discuss a potential receivership",
        description: "Contact us confidentially to discuss how we can assist.",
      }}
    />
  )
}
