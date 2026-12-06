import Link from "next/link"
import Image from "next/image"
import { ArrowRight, MapPin } from "lucide-react"
import type { Offering } from "@/lib/site"
import { site } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { OfferingListings } from "@/components/offering-listings"

function statusTone(status?: string) {
  if (!status) return "bg-secondary text-secondary-foreground"
  const s = status.toLowerCase()
  if (s.includes("sold")) return "bg-primary text-primary-foreground"
  if (s.includes("off market")) return "bg-muted text-muted-foreground"
  return "bg-accent text-accent-foreground"
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null
  return (
    <div className="flex flex-col gap-0.5 border-t border-border py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm font-medium text-foreground sm:text-right">{value}</dd>
    </div>
  )
}

export function OfferingDetail({ offering }: { offering: Offering }) {
  const { title, image, imageAlt, description, intro, listings, counties, filterByCounty } =
    offering

  return (
    <main>
      <PageHero
        eyebrow="Investment Opportunities"
        title={title}
        description={description}
        image={image}
        imageAlt={imageAlt}
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        {intro && (
          <p className="max-w-4xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {intro}
          </p>
        )}

        {filterByCounty && listings && counties && (
          <OfferingListings listings={listings} counties={counties} />
        )}

        {!filterByCounty && listings && listings.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {listings.map((listing) => (
              <article
                key={listing.name + (listing.address ?? "")}
                className="flex flex-col rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                {listing.image && (
                  listing.pdf ? (
                    <a href={listing.pdf} target="_blank" rel="noopener noreferrer" className="relative -mx-6 -mt-6 mb-4 block h-48 overflow-hidden">
                      <Image
                        src={listing.image}
                        alt={listing.name}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </a>
                  ) : (
                    <div className="relative -mx-6 -mt-6 mb-4 h-48 overflow-hidden">
                      <Image
                        src={listing.image}
                        alt={listing.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )
                )}
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-pretty font-serif text-lg font-semibold leading-snug text-foreground">
                    {listing.name}
                  </h2>
                  {listing.status && (
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider ${statusTone(
                        listing.status,
                      )}`}
                    >
                      {listing.status}
                    </span>
                  )}
                </div>

                {listing.address && (
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {listing.address}
                  </p>
                )}

                {listing.description && (
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {listing.description}
                  </p>
                )}

                <dl className="mt-5">
                  <DetailRow label="Size" value={listing.sqft} />
                  <DetailRow label="Availability" value={listing.saleOrLease} />
                  <DetailRow label="Lease Rate" value={listing.leaseRate} />
                  <DetailRow label="Sale Price" value={listing.salePrice} />
                </dl>
              </article>
            ))}
          </div>
        )}

        {!filterByCounty && counties && counties.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {counties.map((county) => (
              <div
                key={county}
                className="flex flex-col justify-between gap-6 rounded-lg border border-border border-t-2 border-t-accent bg-card p-8"
              >
                <div>
                  <span className="flex size-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-foreground">
                    {county}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Current and representative land offerings across {county}.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
                >
                  Request offerings
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="mt-14 rounded-lg border border-dashed border-border bg-muted p-8 text-center">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Many of our assignments are handled off-market and confidentially.{" "}
            <Link href="/contact" className="font-semibold text-primary hover:text-accent">
              Contact our team
            </Link>{" "}
            at {site.contact.phone}{" "}
            to discuss current availability or a property you'd like to sell.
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
