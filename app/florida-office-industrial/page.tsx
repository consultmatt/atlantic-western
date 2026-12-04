import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { offerings } from "@/lib/site"
import { OfferingDetail } from "@/components/offering-detail"

const offering = offerings.find((o) => o.slug === "florida-office-industrial")

export const metadata: Metadata = {
  title: "Florida Office & Industrial",
  description: "Representative Florida office, flex and industrial offerings marketed for sale and lease by Atlantic Western.",
}

export default function FloridaOfficeIndustrialPage() {
  if (!offering) notFound()
  return <OfferingDetail offering={offering} />
}
