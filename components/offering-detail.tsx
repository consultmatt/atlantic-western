import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

interface Listing {
  name: string
  address?: string
  description?: string
  salePrice?: string
  leaseRate?: string
  status?: string
  sqft?: string
}

interface Offering {
  slug: string
  title: string
  href: string
  image: string
  imageAlt: string
  description: string
  intro?: string
  listings?: Listing[]
}

export function OfferingDetail({ offering }: { offering: Offering }) {
  return (
    <main>
      <PageHero
        eyebrow="Investment Opportunities"
        title={offering.title}
        description={offering.description}
        image={offering.image}
        imageAlt={offering.imageAlt}
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        {offering.intro && (
          <p className="max-w-4xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {offering.intro}
          </p>
        )}

        {offering.listings && offering.listings.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {offering.listings.map((listing) => (
              <article
                key={listing.name}
                className="flex flex-col rounded-lg border border-border bg-card p-6"
              >
                <h3 className="font-serif text-xl font-semibold">{listing.name}</h3>
                {listing.address && (
                  <p className="mt-1 text-sm text-muted-foreground">{listing.address}</p>
                )}
                {listing.description && (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{listing.description}</p>
                )}
                {listing.salePrice && (
                  <p className="mt-4 text-sm font-semibold text-primary">{listing.salePrice}</p>
                )}
                {listing.status && (
                  <span className="mt-2 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                    {listing.status}
                  </span>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-12 text-muted-foreground">
            Contact us for current availability and confidential offering materials.
          </p>
        )}
      </section>

      <CtaBand
        eyebrow="Interested?"
        title="Request offering materials"
        description="Contact our team for current availability, financials, or to schedule a tour."
      />
    </main>
  )
}
