import Link from "next/link"
import { site, mainNav, servicesNav } from "@/lib/site"
import { Wordmark } from "./wordmark"

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <Wordmark inverted className="h-10" />
            <p className="mt-4 text-sm text-primary-foreground/70">{site.tagline}</p>
            <p className="mt-2 text-sm text-primary-foreground/60">Est. {site.established}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider">Navigation</p>
            <ul className="mt-4 space-y-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider">Services</p>
            <ul className="mt-4 space-y-2">
              {servicesNav.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider">Contact</p>
            <address className="mt-4 not-italic text-sm text-primary-foreground/70">
              {site.contact.addressLine1}<br />
              {site.contact.addressLine2}<br />
              <a href={`tel:${site.contact.phoneHref}`} className="hover:text-primary-foreground">
                {site.contact.phone}
              </a><br />
              <a href={`mailto:${site.contact.email}`} className="hover:text-primary-foreground">
                {site.contact.email}
              </a>
            </address>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/50">
          &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
