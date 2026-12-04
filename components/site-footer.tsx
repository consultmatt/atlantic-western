import Link from "next/link"
import { site, mainNav } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="font-serif text-lg font-semibold text-foreground">{site.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">{site.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted-foreground hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Contact</p>
            <address className="mt-3 not-italic text-sm text-muted-foreground">
              {site.contact.addressLine1}<br />
              {site.contact.addressLine2}<br />
              <a href={`tel:${site.contact.phoneHref}`} className="hover:text-foreground">
                {site.contact.phone}
              </a><br />
              <a href={`mailto:${site.contact.email}`} className="hover:text-foreground">
                {site.contact.email}
              </a>
            </address>
          </div>
          <div>
            <p className="text-sm font-semibold">&copy; {new Date().getFullYear()}</p>
            <p className="mt-2 text-sm text-muted-foreground">{site.legalName}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
