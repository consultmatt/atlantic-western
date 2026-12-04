import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Award, Building2, Landmark, Trophy } from "lucide-react"
import { site } from "@/lib/site"
import { transactions, assetClassLabels, assetClassImages, type AssetClass } from "@/lib/transactions"
import { CtaBand } from "@/components/cta-band"
import { HeroCarousel, type HeroSlide } from "@/components/hero-carousel"

const stats = [
  { value: "$3B+", label: "In transactions advised" },
  { value: "40+", label: "Years of Florida expertise" },
  { value: "$800M+", label: "Land assignments completed" },
  { value: "#1", label: "Wellington land brokerage" },
]

const featuredCategories: { assetClass: AssetClass; blurb: string; image?: string }[] = [
  { assetClass: "equestrian", blurb: "Equine estates & polo facilities in Wellington and beyond." },
  { assetClass: "land", blurb: "Entitlement, repositioning and disposition of development land." },
  {
    assetClass: "retail",
    blurb: "Anchored centers, net lease and value-add repositioning.",
    image: "/images/transaction-hillsboro-square-retail-center.png",
  },
  {
    assetClass: "office",
    blurb: "Class A and value-add office across South Florida.",
    image: "/images/transaction-reflections-office-towers.png",
  },
]

// Transactions to feature in the rotating hero, in display order.
const heroSlugs = [
  "windsome-farms-80-acre",
  "travieso-polo-farm-south-forty",
  "villa-gubbio-palm-beach-polo",
]

export default function HomePage() {
  const spotlightSlugs = ["windsome-farms-80-acre", "lennar-corporate-center", "palm-beach-equine-sports-complex"]
  const spotlight = spotlightSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  const heroSlides: HeroSlide[] = heroSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))
    .map((t) => ({
      slug: t.slug,
      title: t.title,
      location: t.location,
      value: t.value,
      image: t.image || assetClassImages[t.assetClass] || "/placeholder.svg",
    }))

  return (
    <main>
      {/* Hero */}
      <section className="relative isolate min-h-[36rem] overflow-hidden">
        <HeroCarousel slides={heroSlides} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        <div className="relative z-20 mx-auto max-w-7xl px-6 py-32 lg:px-8 lg:py-44">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Est. {site.established} &middot; Wellington, Florida
            </p>
            <h1 className="mt-5 text-balance font-serif text-4xl font-semibold leading-[1.1] text-primary-foreground sm:text-5xl lg:text-6xl">
              Large-firm expertise. Boutique focus.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
              Atlantic Western is a boutique real estate advisory firm delivering
              institutional-grade brokerage, investment banking and real asset management
              services across commercial, land and equestrian real estate throughout Florida.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Start a Conversation
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/30 bg-primary-foreground/5 px-7 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/15"
              >
                View Our Track Record
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-10 text-center">
              <p className="font-serif text-3xl font-semibold text-primary sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
