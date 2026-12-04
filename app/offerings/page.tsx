import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { offerings } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Offerings",
  description:
    "Current and representative real estate offerings from Atlantic Western — office, industrial, retail, development land and Wellington equestrian properties.",
}

export default function OfferingsPage() {
  const orderedOfferings = [...offerings].sort((a, b) => {
    if (a.slug === "equestrian-polo-agricultural-land") return -1
    if (b.slug === "equestrian-polo-agricultural-land") return 1
    return 0
  })

  return (
    <main>
      <PageHero
        eyebrow="Investment Opportunities"
        title="Current & representative offerings"
        description="Atlantic Western advises on a select portfolio of commercial, land and equestrian assets across Florida. Contact us for current availability and confidential offering materials."
        image="/images/asset-retail.png"
        imageAlt="Florida neighborhood retail center"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          {orderedOfferings.map((offering) => (
            <Link
              key={offering.title}
              href={offering.href}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={offering.image || "/placeholder.svg"}
                  alt={offering.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground">{offering.title}</h2>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  {offering.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                  View offerings
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-lg border border-dashed border-border bg-muted p-8 text-center">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Looking for something specific? Many of our assignments are handled off-market and
            confidentially.{" "}
            <Link href="/contact" className="font-semibold text-primary hover:text-accent">
              Contact our team
            </Link>{" "}
            to discuss acquisition criteria or a property you'd like to sell.
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Buyer or seller?"
        title="Access opportunities before they hit the market"
        description="Tell us your acquisition criteria and we'll keep you informed of matching offerings across our Florida pipeline."
      />
    </main>
  )
}
