import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { offerings } from "@/lib/site"
import { OfferingDetail } from "@/components/offering-detail"

const offering = offerings.find((o) => o.slug === "florida-commercial-development-land")

export const metadata: Metadata = {
  title: "Commercial & Development Land",
  description: "Development land and commercial sites throughout Florida.",
}

export default function DevelopmentLandPage() {
  if (!offering) notFound()
  return <OfferingDetail offering={offering} />
}
