import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { site } from "@/lib/site"
import { assetClassLabels, assetClassImages, type Transaction } from "@/lib/transactions"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"

export interface ServiceDetailProps {
  hero: {
    eyebrow: string
    title: string
    description: string
    image: string
    imageAlt: string
  }
  intro: {
    eyebrow: string
    heading: string
    paragraphs: string[]
  }
  highlights: string[]
  capabilities: {
    eyebrow: string
    title: string
    items: string[]
  }
  secondaryImage?: {
    src: string
    alt: string
    caption?: string
  }
  testimonial?: {
    quote: string
    attribution: string
  }
  work?: {
    eyebrow: string
    title: string
    viewAllHref: string
    viewAllLabel: string
    transactions: Transaction[]
  }
  cta: {
    eyebrow: string
    title: string
    description: string
  }
}

export function ServiceDetail({
  hero,
  intro,
  highlights,
  capabilities,
  secondaryImage,
  testimonial,
  work,
  cta,
}: ServiceDetailProps) {
  return (
    <main>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={hero.image}
        imageAlt={hero.imageAlt}
      />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {intro.eyebrow}
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              {intro.heading}
            </h2>
            <div className="mt-6 space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {intro.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:pt-14">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Contact Us
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {site.contact.phone}
            </a>
          </div>
        </div>

        {/* Highlights */}
        <div className={`mt-14 grid gap-4 sm:grid-cols-2 ${highlights.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {highlights.map((adv) => (
            <div
              key={adv}
              className="flex items-start gap-4 rounded-lg border border-border border-t-2 border-t-accent bg-card p-6 lg:p-7"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <CheckCircle2 className="size-5" aria-hidden="true" />
              </span>
              <p className="text-pretty leading-relaxed text-foreground">{adv}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities and rest of component continue as in original */}
    </main>
  )
}
