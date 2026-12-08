import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { site } from "@/lib/site"
import { transactions, assetClassLabels, assetClassImages } from "@/lib/transactions"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Wellington Equestrian & Polo Properties",
  description:
    "Led by Brad Scherer, Atlantic Western is the longest continuous equestrian and polo brokerage in Wellington — specializing in equine estates, polo facilities and agricultural land across South Florida.",
}

const specialties = [
  {
    title: "Equine Estates",
    body: "Private equestrian estates with custom barns, riding rings, paddocks and luxury residences throughout Wellington's Equestrian Preserve.",
  },
  {
    title: "Polo Facilities",
    body: "Turn-key polo farms and championship fields — including the sale of land that became the International Polo Club and Palm Beach Polo.",
  },
  {
    title: "Commercial Boarding & Training",
    body: "Large-scale commercial barns, training centers and show facilities serving Wellington's world-class competition circuit.",
  },
  {
    title: "Agricultural & Ranch Land",
    body: "Working farms, nurseries and large agricultural tracts across Palm Beach, Martin, Okeechobee and surrounding counties.",
  },
]

const advantages = [
  "The longest continuous equestrian & polo brokerage in Wellington",
  "Deep relationships across owners, trainers and the global equestrian community",
  "Sold the land underlying both the International Polo Club and Palm Beach Polo",
  "Discreet, private-treaty representation for trophy assets",
]

const landmarkSlugs = [
  "wellington-equestrian-sales",
  "palm-beach-equine-sports-complex",
  "wellington-10-acre-homestead",
  "villa-gubbio-palm-beach-polo",
  "travieso-polo-farm-south-forty",
  "payson-stud-258-acre",
  "windsome-estates-replat-40-acre-uspa-sale",
  "international-polo-club-valuation",
  "port-mayaca-plantation-phase-2",
  "sale-of-100-acres-martin-county",
  "windsome-farms-80-acre",
  "san-saba-polo-farm",
  "payson-park-thoroughbred-facility",
  "572-acres-agricultural-land-indiantown",
  "escape-ranch-14000-acres",
  "king-ranch-agricultural-land",
  "la-herradura-polo-complex",
  "catamount-polo-farm",
  "camaro-farms-agricultural-land",
  "wellington-nursery",
  "agricultural-land-vero-beach-florida",
  "mecca-farms-agr-160-acre",
  "pines-golf-center-loxahatchee",
  "trucane-1200-acre-farm",
  "trucane-2200-acre-farm",
  "wellington-golf-country-club",
]

const FEATURE_THRESHOLD = 5_000_000

function parseValue(value?: string): number {
  if (!value) return 0
  const n = Number(value.replace(/[^0-9.]/g, ""))
  return Number.isFinite(n) ? n : 0
}

function parseYear(t: (typeof transactions)[number]): number {
  const raw = (t as { sortYear?: string }).sortYear ?? t.year
  const n = Number(String(raw ?? "").replace(/[^0-9]/g, ""))
  return Number.isFinite(n) ? n : 0
}

export default function EquestrianPoloPage() {
  const equestrianDeals = transactions
    .filter((t) => t.assetClass === "equestrian")
    .sort((a, b) => {
      const aLandmark = landmarkSlugs.indexOf(a.slug)
      const bLandmark = landmarkSlugs.indexOf(b.slug)
      if (aLandmark !== -1 && bLandmark !== -1) return aLandmark - bLandmark
      if (aLandmark !== -1) return -1
      if (bLandmark !== -1) return 1
      return parseYear(b) - parseYear(a)
    })
    .slice(0, 26)

  return (
    <main>
      <PageHero
        eyebrow="Equestrian & Polo"
        title="Wellington's premier equestrian and polo brokerage"
        description="Led by Brad Scherer, Atlantic Western is the longest continuous equestrian and polo brokerage in Wellington — specializing in equine estates, polo facilities and agricultural land across South Florida."
        image="/images/asset-equestrian.png"
        imageAlt="Equestrian estate in Wellington"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Specialization
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              A singular focus on the equestrian community
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              For more than four decades, Atlantic Western has been the trusted advisor to owners, trainers, and investors in Wellington's equestrian market. Our principals have sold the land underlying both the International Polo Club and Palm Beach Polo, and continue to represent the community's most significant estates and facilities.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {specialties.map((s) => (
              <div key={s.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((adv) => (
            <div key={adv} className="flex items-start gap-3 rounded-lg border border-border bg-card p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
              <p className="text-sm leading-relaxed text-foreground">{adv}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Representative work
              </p>
              <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                Landmark equestrian transactions
              </h2>
            </div>
            <Link
              href="/experience?category=equestrian"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              View all equestrian deals
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {equestrianDeals.map((t) => (
              <Link
                key={t.slug}
                href={`/experience/${t.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={t.image || assetClassImages[t.assetClass] || "/placeholder.svg"}
                    alt={t.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
                    {assetClassLabels[t.assetClass]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.location}</p>
                  {t.value && <p className="mt-4 text-sm font-semibold text-accent">{t.value}</p>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Buying or selling a horse property?"
        title="Speak with Wellington's equestrian specialist"
        description="From equine estates to championship polo facilities, Brad Scherer and the Atlantic Western team can guide your next transaction with discretion and unrivaled market knowledge."
      />
    </main>
  )
}
