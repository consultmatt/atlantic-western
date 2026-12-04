import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = { title: "Equestrian, Polo & Agricultural Land" }

export default function EquestrianOfferingsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Offerings"
        title="Equestrian, Polo & Agricultural Land"
        description="Current opportunities in Wellington and throughout South Florida."
        image="/images/asset-equestrian.png"
        imageAlt="Equestrian estate"
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <p className="text-muted-foreground">Listings will appear here.</p>
      </section>
      <CtaBand eyebrow="Off-market" title="Many opportunities are available off-market" />
    </main>
  )
}
