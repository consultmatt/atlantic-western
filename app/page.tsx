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

const heroSlugs = [
  "cityplace-south-tower",
  "wellington-equestrian-sales",
  "windsome-farms-80-acre",
  "225-acres-development-land-st-lucie",
  "centurion-office-tower-west-palm-beach-florida",
  "villa-gubbio-palm-beach-polo",
]

export default function HomePage() {
  const spotlightSlugs = [
  "windsome-farms-80-acre",
  "palm-beach-equine-sports-complex",
  "wellington-equestrian-sales",
  "la-herradura-polo-complex",
  "cityplace-south-tower",
  "j5-wellington-preserve-150-acres",
  "mecca-farms-agr-160-acre",
  "san-saba-polo-farm",
  "gulfstream-polo-club-phase-2",
]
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
                Contact Us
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

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Our Firm</p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Institutional discipline. Boutique attention.
            </h2>
          </div>
          <div className="space-y-5 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Atlantic Western was founded in 1983 with a simple premise: that sophisticated real estate owners and investors deserve the capabilities of a large firm with the focus and accountability of a boutique.
            </p>
            <p>
              We advise clients on the acquisition, disposition, financing, and management of Florida real estate with a particular focus and expertise in South Florida commercial real estate, land development projects, agricultural and equestrian land uses and investments.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Our Practice</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Expertise across asset classes
            </h2>
          </div>
          <Link href="/services" className="hidden items-center gap-2 text-sm font-semibold text-primary hover:text-accent sm:inline-flex">
            All services <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((cat) => (
            <Link
              key={cat.assetClass}
              href={`/experience?category=${cat.assetClass}`}
              className="group relative overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={cat.image ?? `/images/asset-${cat.assetClass}.png`}
                  alt={assetClassLabels[cat.assetClass]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {assetClassLabels[cat.assetClass]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cat.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-muted">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Selected engagements
              </p>
              <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                Landmark transactions
              </h2>
            </div>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              View all transactions
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {spotlight.map((t) => (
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
                  <h3 className="font-serif text-xl font-semibold leading-snug text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.location}</p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {t.overview}
                  </p>
                  {t.value && (
                    <p className="mt-4 text-sm font-semibold text-accent">{t.value}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>


      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl font-semibold text-foreground">BRADLEY A. SCHERER</h3>
          <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-accent">SELECTED RECEIVERSHIP & EXPERT WITNESS EXPERIENCE</p>
          <p className="mt-4 font-semibold text-foreground">Noteworthy Appointments & Nominations</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 pr-4 font-semibold">Year / Case</th>
                  <th className="py-2 pr-4 font-semibold">County / Court</th>
                  <th className="py-2 pr-4 font-semibold">Matter</th>
                  <th className="py-2 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2013 502009CA028067XXXXMBP</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">T. McCARTHY/E. FINE RESIDENTIAL PUD</td><td className="py-2">RECEIVER/MONITOR</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2012 5020128CA008373XXXXMBAF</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">JANIS BRUSTARES KEYSER INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2011 10-11704 CACE (11)</td><td className="py-2 pr-4">BROWARD COUNTY</td><td className="py-2 pr-4">JEFFREY STREIFELD OFFICE</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2010</td><td className="py-2 pr-4">MARTIN COUNTY</td><td className="py-2 pr-4">MCDONALD HOPKINS LAND</td><td className="py-2">RECEIVERSHIP JONES WALKER</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2010 502008 CA 40056 (AW)</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">MEENU SASSER INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2009</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">STEARNS WEAVER OFFICE</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2009</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">JONES FOSTER INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2008</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">ENTERPRISE BANK APARTMENT</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2008</td><td className="py-2 pr-4">MARTIN COUNTY</td><td className="py-2 pr-4">MCDONALD HOPKINS RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2007-8</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">NASON GILDAN CONDOMINIUM</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2000 CL-004627-AW</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">WALTER COLBATH OFFICE</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1999 97-7244-CA-RWP</td><td className="py-2 pr-4">LEE COUNTY CIRCUIT</td><td className="py-2 pr-4">WILLIAM MCIVER RETAIL</td><td className="py-2">EXPERT WITNESS</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1998 98-868-CA-09</td><td className="py-2 pr-4">ST. LUCIE CIRCUIT</td><td className="py-2 pr-4">SCOTT KENNEY INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1997 CL-96-7830</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">JAMES CARLISLE RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1997 97-321-CA-09</td><td className="py-2 pr-4">ST. LUCIE CIRCUIT</td><td className="py-2 pr-4">SCOTT KENNEY RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1997 97-261-CA-09</td><td className="py-2 pr-4">ST. LUCIE CIRCUIT</td><td className="py-2 pr-4">SCOTT KENNEY RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1994 CL-93-10478-AI</td><td className="py-2 pr-4">PALM BEACH CIRCUIT</td><td className="py-2 pr-4">LUCY BROWN INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1991-5</td><td className="py-2 pr-4">FEDERAL BANKRUPTCY</td><td className="py-2 pr-4">TAMPA/ORLANDO/FT. LAUD (NUMEROUS)</td><td className="py-2">EXPERT WITNESS / VALUATION</td></tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>For more information or to contract Atlantic Western Companies as a Court Appointed Receiver in Florida please contact us by phone or through our website.</p>
            <p>For specific examples of Atlantic Western’s Commercial Receivership experience please refer to the Experience Section of this website.</p>
          </div>
        </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            { icon: Landmark, title: "Investment Banking Rigor", body: "Debt and equity origination, recapitalizations and valuation advisory backed by decades of experience." },
            { icon: Building2, title: "Full-Service Brokerage", body: "Acquisition and disposition across office, retail, industrial, land and equestrian assets." },
            { icon: Award, title: "Court-Appointed Trust", body: "Receivership and workout services trusted by lenders and the judiciary on distressed assets." },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-border bg-card p-8">
              <item.icon className="size-8 text-accent" aria-hidden="true" />
              <h3 className="mt-5 font-serif text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </main>
  )
}
