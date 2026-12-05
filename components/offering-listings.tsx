"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { MapPin, ArrowRight } from "lucide-react"
import type { OfferingListing } from "@/lib/site"

function statusTone(status?: string) {
  if (!status) return "bg-secondary text-secondary-foreground"
  const s = status.toLowerCase()
  if (s.includes("sold")) return "bg-primary text-primary-foreground"
  if (s.includes("off")) return "bg-muted text-muted-foreground"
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

function normalizeStatus(status?: string): "Available" | "Off Market" | "Sold" | "Other" {
  if (!status) return "Other"
  const s = status.toLowerCase()
  if (s.includes("sold")) return "Sold"
  if (s.includes("off")) return "Off Market"
  if (s.includes("available")) return "Available"
  return "Other"
}

function getFallbackImage(listing: OfferingListing): string {
  const cat = (listing.category || "").toLowerCase()
  if (cat.includes("equestrian") || cat.includes("polo") || cat.includes("horse")) {
    return "/images/asset-equestrian.png"
  }
  if (cat.includes("agricultural") || cat.includes("farm") || cat.includes("ranch") || cat.includes("nursery")) {
    return "/images/asset-agricultural.png"
  }
  if (cat.includes("retail")) return "/images/asset-retail.png"
  if (cat.includes("office")) return "/images/asset-office.png"
  if (cat.includes("industrial") || cat.includes("warehouse") || cat.includes("flex")) {
    return "/images/asset-industrial.png"
  }
  if (cat.includes("land") || cat.includes("development")) return "/images/asset-land.png"
  return "/images/asset-land.png"
}

const STATUS_OPTIONS = ["All", "Available", "Off Market", "Sold"] as const
type StatusOption = (typeof STATUS_OPTIONS)[number]

function FilterButton({
  active,
  onClick,
  children,
  count,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
  count: number
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-accent hover:text-accent"
      }`}
    >
      {children}
      <span
        className={`rounded-full px-1.5 text-xs tabular-nums ${
          active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
        }`}
      >
        {count}
      </span>
    </button>
  )
}

export function OfferingListings({
  listings,
  counties,
}: {
  listings: OfferingListing[]
  counties: string[]
}) {
  const [county, setCounty] = useState<string>(counties[0] ?? "All")
  const [status, setStatus] = useState<StatusOption>("All")

  const byCounty = useMemo(
    () => listings.filter((l) => l.county === county),
    [listings, county],
  )

  const statusCounts = useMemo(() => {
    const counts: Record<StatusOption, number> = {
      All: byCounty.length,
      Available: 0,
      "Off Market": 0,
      Sold: 0,
    }
    for (const l of byCounty) {
      const n = normalizeStatus(l.status)
      if (n !== "Other") counts[n] += 1
    }
    return counts
  }, [byCounty])

  const visible = useMemo(() => {
    if (status === "All") return byCounty
    return byCounty.filter((l) => normalizeStatus(l.status) === status)
  }, [byCounty, status])

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2">
        {counties.map((c) => {
          const count = listings.filter((l) => l.county === c).length
          return (
            <FilterButton
              key={c}
              active={county === c}
              onClick={() => setCounty(c)}
              count={count}
            >
              {c}
            </FilterButton>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((s) => (
          <FilterButton
            key={s}
            active={status === s}
            onClick={() => setStatus(s)}
            count={statusCounts[s]}
          >
            {s}
          </FilterButton>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Showing {visible.length} {visible.length === 1 ? "property" : "properties"} in {county}.
      </p>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((listing) => {
            const imageSrc = listing.image || getFallbackImage(listing)
            const inner = (
              <>
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={imageSrc}
                    alt={listing.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {listing.status && (
                    <span
                      className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider ${statusTone(
                        listing.status,
                      )}`}
                    >
                      {listing.status}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-pretty font-serif text-lg font-semibold leading-snug text-foreground">
                    {listing.name}
                  </h2>

                  {listing.category && (
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-accent">
                      {listing.category}
                    </p>
                  )}

                  {listing.address && (
                    <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {listing.address}
                    </p>
                  )}

                  {listing.description && (
                    <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {listing.description}
                    </p>
                  )}

                  <dl className="mt-auto pt-5">
                    <DetailRow label="Acres" value={listing.acres} />
                    <DetailRow label="Size" value={listing.sqft} />
                    <DetailRow label="Availability" value={listing.saleOrLease} />
                    <DetailRow label="Lease Rate" value={listing.leaseRate} />
                    <DetailRow label="Sale Price" value={listing.salePrice} />
                  </dl>

                  {listing.href && (
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                      View listing & photos
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </div>
              </>
            )

            const key = listing.name + (listing.address ?? "")

            if (listing.href) {
              return (
                <Link
                  key={key}
                  href={listing.href}
                  className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:border-accent hover:shadow-lg"
                >
                  {inner}
                </Link>
              )
            }

            return (
              <article
                key={key}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
              >
                {inner}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-border bg-muted p-10 text-center">
          <p className="text-muted-foreground">
            No {status !== "All" ? status.toLowerCase() : ""} properties currently listed in{" "}
            {county}.
          </p>
        </div>
      )}
    </div>
  )
}
