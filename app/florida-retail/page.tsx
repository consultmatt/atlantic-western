import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = { title: "Florida Retail" }

export default function RetailPage() {
  return (
    <main>
      <PageHero
        eyebrow="Offerings"
        title="Florida Retail"
        description="Retail and net lease opportunities across Florida."
        image="/images/asset-retail.png"
        imageAlt="Retail center"
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <p className="text-muted-foreground">Listings will appear here.</p>
      </section>
      <CtaBand />
    </main>
  )
}
