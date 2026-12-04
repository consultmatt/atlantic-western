import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { offerings } from "@/lib/site"
import { OfferingDetail } from "@/components/offering-detail"

const offering = offerings.find((o) => o.slug === "florida-retail")

export const metadata: Metadata = {
  title: "Florida Retail",
  description: "Retail and net lease opportunities across Florida.",
}

export default function FloridaRetailPage() {
  if (!offering) notFound()
  return <OfferingDetail offering={offering} />
}
