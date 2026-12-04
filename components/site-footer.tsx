import Link from "next/link"
import { Mail, Phone, MapPin, Printer } from "lucide-react"
import { Wordmark } from "@/components/wordmark"
import { site, mainNav } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Wordmark className="h-16" />
            <p className="mt-5 max-w-sm text-pretty leading-relaxed text-secondary-foreground/70">
              {site.tagline} A boutique advisory firm delivering large-firm expertise across
              commercial, land and equestrian real estate in Wellington and throughout South Florida
              since {site.established}.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/60">
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-secondary-foreground/80 transition-colors hover:text-secondary-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/60">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-secondary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {site.contact.addressLine1}
                  <br />
                  {site.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="transition-colors hover:text-secondary-foreground"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Printer className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.contact.fax}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-secondary-foreground"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-secondary-foreground/10 pt-8 text-xs text-secondary-foreground/50 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Boutique real estate advisory &middot; Wellington & South Florida</p>
        </div>
      </div>
    </footer>
  )
}
