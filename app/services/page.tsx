import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Atlantic Western delivers asset management, brokerage, receiverships, leasing, finance and land services — plus Wellington's premier equestrian and polo advisory.",
}

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Capabilities"
        title="A full spectrum of real estate advisory services"
        description="From investment banking and brokerage to receiverships and equestrian advisory, we bring institutional discipline and boutique attention to every engagement."
        image="/images/asset-office.png"
        imageAlt="Class A office building in South Florida"
      />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const href = "href" in service && service.href ? service.href : "/contact"
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="flex scroll-mt-28 flex-col rounded-lg border border-border bg-card p-8 transition-shadow hover:shadow-lg"
              >
                <h2 className="font-serif text-xl font-semibold leading-snug text-foreground">
                  {service.title}
                </h2>
                <p className="mt-4 flex-1 text-pretty leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <Link
                  href={href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
                >
                  {"href" in service && service.href ? "Learn more" : "Discuss an engagement"}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            )
          })}
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title="Tell us about your asset or objective"
        description="Whether you're buying, selling, financing or working through a distressed situation, we'll point you to the right approach — confidentially."
      />
    </main>
  )
}
