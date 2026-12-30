import React from "react"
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
  customBand?: React.ReactNode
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
  customBand,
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
        <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-12">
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
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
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
            {secondaryImage && (
              <figure className="overflow-hidden rounded-lg border border-border">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={secondaryImage.src || "/placeholder.svg"}
                    alt={secondaryImage.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                {secondaryImage.caption && (
                  <figcaption className="bg-primary px-4 py-3 text-xs leading-relaxed text-primary-foreground">
                    {secondaryImage.caption}
                  </figcaption>
                )}
              </figure>
            )}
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

      {/* Capabilities */}
      <section className="border-y border-border bg-muted">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              {capabilities.eyebrow}
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              {capabilities.title}
            </h2>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {capabilities.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-md border border-border bg-card px-5 py-4"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="leading-relaxed text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary image + testimonial or custom band */}
      {(secondaryImage || testimonial || customBand) && (
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          {customBand ? (
            customBand
          ) : (
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {secondaryImage && (
                <figure className="overflow-hidden rounded-lg border border-border">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={secondaryImage.src || "/placeholder.svg"}
                      alt={secondaryImage.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {secondaryImage.caption && (
                    <figcaption className="bg-card px-5 py-3 text-sm text-muted-foreground">
                      {secondaryImage.caption}
                    </figcaption>
                  )}
                </figure>
              )}
              {testimonial && (
                <blockquote className={secondaryImage ? "" : "mx-auto max-w-3xl text-center"}>
                  <p className="text-balance font-serif text-2xl font-medium leading-snug text-foreground sm:text-3xl">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-6 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                    {testimonial.attribution}
                  </footer>
                </blockquote>
              )}
            </div>
          )}
        </section>
      )}

      {work && work.transactions.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  {work.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  {work.title}
                </h2>
              </div>
              <Link
                href={work.viewAllHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
              >
                {work.viewAllLabel}
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {work.transactions.map((t) => (
                <Link
                  key={t.slug}
                  href={`/experience/${t.slug}`}
                  className="group overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <Image
                      src={t.image || assetClassImages[t.assetClass] || "/placeholder.svg"}
                      alt={t.title}
                      width={600}
                      height={375}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {assetClassLabels[t.assetClass]}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-foreground group-hover:text-primary">
                      {t.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand eyebrow={cta.eyebrow} title={cta.title} description={cta.description} />
    </main>
  )
}
