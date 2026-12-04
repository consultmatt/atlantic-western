import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { site } from "@/lib/site"

export function CtaBand({
  eyebrow = "Let's talk",
  title = "Have an asset or opportunity to discuss?",
  description = "Every engagement begins with a confidential conversation. Reach out and one of our principals will respond personally.",
}: {
  eyebrow?: string
  title?: string
  description?: string
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/75">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Contact Us
              <ArrowRight className="size-4" />
            </Link>
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary-foreground/25 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <Phone className="size-4" />
              {site.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
