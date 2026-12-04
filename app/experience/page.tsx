import type { Metadata } from "next"
import { Suspense } from "react"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { ExperienceExplorer } from "@/components/experience-explorer"

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Explore Atlantic Western's track record across equestrian, land, retail, office, industrial, multifamily and hospitality real estate throughout Florida.",
}

export default function ExperiencePage() {
  return (
    <main>
      <PageHero
        eyebrow="Track Record"
        title="A legacy of landmark transactions"
        description="Four decades of brokerage, advisory, financing and workout assignments across every major asset class. Filter by category to explore representative engagements."
        image="/images/asset-land.png"
        imageAlt="Aerial view of Florida development land"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <Suspense fallback={<div className="text-muted-foreground">Loading transactions…</div>}>
          <ExperienceExplorer />
        </Suspense>
      </section>

      <CtaBand
        eyebrow="Want results like these?"
        title="Put our track record to work for you"
        description="Contact Atlantic Western to discuss how our experience translates into a successful outcome for your asset."
      />
    </main>
  )
}
