import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = { title: "Florida Office & Industrial" }

export default function OfficeIndustrialPage() {
  return (
    <main>
      <PageHero
        eyebrow="Offerings"
        title="Florida Office & Industrial"
        description="Office and industrial opportunities across South Florida."
        image="/images/asset-office.png"
        imageAlt="Office building"
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <p className="text-muted-foreground">Listings will appear here.</p>
      </section>
      <CtaBand />
    </main>
  )
}
