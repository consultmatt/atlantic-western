import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { OfferingListings } from "@/components/offering-listings"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Offerings",
  description: "Current and recent commercial real estate offerings from Atlantic Western.",
}

export default function OfferingsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Current Opportunities"
        title="Properties available for acquisition"
        description="A selection of on-market and off-market opportunities across equestrian, land, and commercial real estate."
        image="/images/asset-land.png"
        imageAlt="Development land"
      />
      <OfferingListings />
      <CtaBand
        eyebrow="Off-market"
        title="Many of our best opportunities never reach the market"
        description="Contact us to discuss acquisition criteria or a property you'd like to sell."
      />
    </main>
  )
}
