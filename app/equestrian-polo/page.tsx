import type { Metadata } from "next"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = { title: "Equestrian & Polo" }

export default function EquestrianPoloPage() {
  return (
    <ServiceDetail
      hero={{ eyebrow: "Services", title: "Equestrian & Polo Properties", description: "The longest continuous equestrian and polo brokerage in Wellington.", image: "/images/asset-equestrian.png", imageAlt: "Equestrian" }}
      intro={{ eyebrow: "Specialization", heading: "Wellington's premier equestrian advisory", paragraphs: ["We specialize in equine estates, polo facilities, and agricultural land throughout Wellington and South Florida."] }}
      highlights={["Equine estates", "Polo facilities", "Agricultural land", "Confidential representation"]}
      capabilities={{ eyebrow: "Capabilities", title: "Equestrian services", items: ["Buyer and seller representation", "Market analysis", "Confidential marketing", "Transaction management"] }}
      cta={{ eyebrow: "Next step", title: "Discuss an equestrian assignment", description: "Contact us confidentially." }}
    />
  )
}
