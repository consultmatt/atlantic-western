import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { offerings } from "@/lib/site"
import { OfferingDetail } from "@/components/offering-detail"

const offering = offerings.find((o) => o.slug === "equestrian-polo-agricultural-land")

export const metadata: Metadata = {
  title: "Equestrian, Polo & Agricultural Land",
  description: "Equestrian, polo, and agricultural land opportunities in Wellington and South Florida.",
}

export default function EquestrianOfferingsPage() {
  if (!offering) notFound()
  return <OfferingDetail offering={offering} />
}
