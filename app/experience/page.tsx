import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ExperienceExplorer } from "@/components/experience-explorer"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Experience",
  description: "Selected transactions and assignments across equestrian, land, commercial and industrial real estate throughout Florida.",
}

export default function ExperiencePage() {
  return (
    <main>
      <PageHero
        eyebrow="Track Record"
        title="Experience that speaks for itself"
        description="A selection of assignments spanning more than four decades and billions in transaction value across Florida."
        image="/images/asset-equestrian.png"
        imageAlt="Equestrian estate"
      />
      <ExperienceExplorer />
      <CtaBand
        eyebrow="Your asset"
        title="Let's discuss how our experience translates to your outcome"
      />
    </main>
  )
}
