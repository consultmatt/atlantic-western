import Link from "next/link"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
            <a href={`tel:${site.contact.phoneHref}`} className="text-muted-foreground hover:text-foreground">
              {site.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
