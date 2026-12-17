import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Commercial and Land Brokerage Services",
  description:
    "Atlantic Western specializes in enhancing land values through innovative management, entitlement, development, financing and brokerage — turning underutilized land into maximum value.",
}

const landSlugs = [
  "heavy-industrial-n-rock-road",
  "225-acres-development-land-st-lucie",
  "7-38-acres-development-land-tamarac",
  "st-george-island-residential-lots",
  "church-loans-commercial-land",
  "lara-547-acres-industrial-land",
  "wellington-polo-complex",
  "pines-golf-center-loxahatchee",
  "trucane-1200-acre-farm",
  "trucane-2200-acre-farm",
  "turnpike-frontage-tracts",
  "wellington-golf-country-club",
  "572-acres-agricultural-land-indiantown",
  "mecca-farms-agr-160-acre",
  "camaro-farms-agricultural-land",
]

export default function LandServicesPage() {
  const work = landSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Commercial and Land Brokerage Services",
        title: "Turning underutilized land into its highest value",
        description:
          "Vacant land is, by definition, a sub-performing asset. We unlock its potential through entitlement, development, financing and brokerage.",
        image: "/images/transaction-marion-county-100-acres.png",
        imageAlt: "Aerial view of 100+ acres of land owned by affiliates of Florida Power & Light in NW Marion County, Florida",
      }}
      intro={{
        eyebrow: "Unique land expertise",
        heading: "Enhancing land value from the ground up",
        paragraphs: [
          "Vacant land by its definition is a sub-performing asset class. Atlantic Western specializes in enhancing land values through innovative management, entitlement, development, financing and brokerage — services designed to generate maximum value from underutilized land assets.",
          "Unlike many brokers, we truly add value to the transaction. We take the time to understand the objectives of both buyer and seller, allowing negotiations to proceed efficiently toward the ultimate goal: a successful closing.",
        ],
      }}
      highlights={[
        "A signature discipline with $800M+ in land assignments to date",
        "Entitlement, planning and design procurement expertise",
        "Development supervision and operations management",
        "Value-add brokerage focused on the successful closing",
      ]}
      capabilities={{
        eyebrow: "Our strengths",
        title: "Commercial and land brokerage services",
        items: [
          "Brokerage — Marketing, Structuring & Executing Land Sales",
          "Land Planning, Design & Entitlement Procurement",
          "Development Supervision",
          "Operations Management",
        ],
      }}
      testimonial={{
        quote:
          "Unlike many brokers, Atlantic Western truly adds value to the transaction. They take the time to get to know and understand the objectives of both the buyer and the seller, which allows negotiations to proceed more efficiently. Atlantic Western's facilitation of the sales process provides for focus of the ultimate goal — a successful closing.",
        attribution: "Trammell Crow Residential",
      }}
      work={{
        eyebrow: "Representative work",
        title: "Land & development assignments",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Holding raw or entitled land?",
        title: "Unlock the full value of your land",
        description:
          "From entitlement and development to financing and brokerage, Atlantic Western transforms underutilized land into its highest and best use.",
      }}
    />
  )
}
