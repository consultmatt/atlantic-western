import Link from "next/link"
import { site } from "@/lib/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="font-serif text-xl font-semibold text-primary">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/services" className="hover:text-primary">Services</Link>
          <Link href="/experience" className="hover:text-primary">Experience</Link>
          <Link href="/offerings" className="hover:text-primary">Offerings</Link>
          <Link href="/team" className="hover:text-primary">Team</Link>
          <Link href="/contact" className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  )
}
