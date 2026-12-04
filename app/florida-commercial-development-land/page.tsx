import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = { title: "Commercial & Development Land" }

export default function DevelopmentLandPage() {
  return (
    <main>
      <PageHero
        eyebrow="Offerings"
        title="Commercial & Development Land"
        description="Development land and commercial sites throughout Florida."
        image="/images/asset-land.png"
        imageAlt="Development land"
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <p className="text-muted-foreground">Listings will appear here.</p>
      </section>
      <CtaBand />
    </main>
  )
}
